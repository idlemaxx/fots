import fs from "node:fs";
import path from "node:path";
import type { Device, PortFile, Reach } from "@/types/device";
import { PORTS } from "@/hooks/site";

const ticks = (text: string) => Array.from(text.matchAll(/`([^`]+)`/g)).map((found) => found[1]);

const ORDER = ["base", "small", "part"];

const parse = (name: string, text: string): Device => {
  const [head, ...rest] = text.split(/^## /m);
  const section = (title: string) => rest.find((part) => part.startsWith(title)) ?? "";
  const bullets = (block: string) =>
    block
      .split("\n")
      .filter((line) => line.startsWith("- "))
      .map((line) => line.slice(2).trim());
  const top = bullets(head);
  const inside = bullets(section("What is in it"));
  const where = bullets(section("Where its files are"));
  const missing = bullets(section("What is missing"));
  const value = (rows: string[], label: string) => rows.find((row) => row.startsWith(label))?.slice(label.length).trim() ?? "";
  const level = value(top, "level:");
  const over = top.find((row) => row.startsWith("bridged over") || row.startsWith("carried over"));
  let reach: Reach | null = null;
  if (over) {
    const [before, after] = over.split("by any machine with that link:");
    reach = {
      how: over.startsWith("bridged") ? "bridged" : "carried",
      link: ticks(before)[0] ?? "",
      note: before.match(/\(([^)]+)\)/)?.[1] ?? "",
      by: ticks(after ?? ""),
    };
  }
  const tests = inside.find((row) => /^\d+ tests in/.test(row));
  const files: PortFile[] = where
    .map((row) => {
      const cut = row.indexOf(":");
      return { label: row.slice(0, cut).trim(), paths: ticks(row.slice(cut + 1)).filter((each) => each.includes("/")) };
    })
    .filter((row) => row.paths.length > 0);
  const id = ticks(value(top, "device:"))[0] ?? name;
  const drawings = (files.find((row) => row.label === "drawings")?.paths ?? [])
    .map((each) => {
      const file = path.basename(each);
      const tail = file.replace(/\.svg$/, "").slice(id.length).replace(/^-/, "");
      return { view: tail || "top", src: `/devices/${file}` };
    })
    .sort((a, b) => (a.view === "top" ? -1 : b.view === "top" ? 1 : a.view.localeCompare(b.view)));
  return {
    name,
    drawings,
    device: ticks(value(top, "device:"))[0] ?? name,
    kind: ticks(value(top, "kind:"))[0] ?? "",
    level: level.split(" ")[0] ?? "",
    levelNote: level.match(/\(([^)]+)\)/)?.[1] ?? "",
    game: value(top, "game plug-in:"),
    carries: ticks(value(top, "links it can carry others over:")),
    mayCarry: inside.filter((row) => row.startsWith("may carry:")).map((row) => ticks(row)[0]),
    reach,
    needs: ticks(value(top, "the machine that carries it needs:")),
    tests: tests ? Number(tests.split(" ")[0]) : 0,
    files,
    missing,
  };
};

export const readPorts = (): Device[] => {
  const root = path.resolve(process.cwd(), "..", PORTS);
  return fs
    .readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_") && entry.name !== "soft")
    .filter((entry) => fs.existsSync(path.join(root, entry.name, "README.md")))
    .map((entry) => parse(entry.name, fs.readFileSync(path.join(root, entry.name, "README.md"), "utf8")))
    .sort((a, b) => ORDER.indexOf(a.level) - ORDER.indexOf(b.level) || a.name.localeCompare(b.name));
};
