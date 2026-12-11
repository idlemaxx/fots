import type { Device, Preset } from "@/types/device";
import { BRANCH, CLONE, FIRST_READS, PORTS, REPO } from "@/hooks/site";

export const absent = (device: Device, chosen: string[]) =>
  device.reach !== null && !device.reach.by.some((name) => chosen.includes(name));

export const foldersFor = (devices: Device[]) => {
  const found = new Set<string>(["core"]);
  devices.forEach((device) =>
    device.files.forEach((file) =>
      file.paths.forEach((each) => {
        if (each.startsWith("core/")) return;
        found.add(each.endsWith("/") ? each.replace(/\/$/, "") : each.split("/")[0]);
      })
    )
  );
  return Array.from(found);
};

export const commandsFor = (devices: Device[]) => [
  `git clone --filter=blob:none --sparse ${CLONE}`,
  "cd idm",
  `git sparse-checkout set ${foldersFor(devices).join(" ")}`,
];

export const presetsFor = (devices: Device[]): Preset[] => {
  const reached = (names: string[]): string[] => {
    const more = devices.filter((device) => !names.includes(device.name) && device.reach?.by.some((name) => names.includes(name)));
    return more.length ? reached([...names, ...more.map((device) => device.name)]) : names;
  };
  return [
    ...devices.filter((device) => device.level === "base").map((device) => ({ title: `${device.name} alone`, names: [device.name] })),
    ...devices
      .filter((device) => device.level === "base")
      .map((device) => ({ title: `${device.name} and all it can reach`, names: reached([device.name]) })),
  ];
};

export const instructionsFor = (devices: Device[]) => {
  const chosen = devices.map((device) => device.name);
  const lines = [
    "IDM (Idlemaxx): set up this group of devices.",
    "",
    `Repository: ${REPO} (branch ${BRANCH})`,
    "",
    "Get only what this group needs:",
    ...commandsFor(devices).map((line) => `  ${line}`),
    "",
    "Read these first, in this order:",
    ...FIRST_READS.map((file) => `  ${file}`),
    "",
    "Then, for each device below, read its port README before you do anything on it.",
    "",
  ];
  devices.forEach((device, index) => {
    lines.push(`${index + 1}. ${device.name} (${device.device}), kind ${device.kind}, level ${device.level}`);
    lines.push(`   port README: ${PORTS}/${device.name}/README.md`);
    if (device.levelNote) lines.push(`   what the level means: ${device.levelNote}`);
    device.files.forEach((file) => lines.push(`   ${file.label}: ${file.paths.join(", ")}`));
    if (device.tests) lines.push(`   tests: ${device.tests}`);
    if (device.game) lines.push(`   game: ${device.game}`);
    if (device.carries.length) lines.push(`   it can carry other devices over: ${device.carries.join(", ")}`);
    if (device.reach) {
      lines.push(`   it is ${device.reach.how} over ${device.reach.link} (${device.reach.note}) by: ${device.reach.by.join(", ")}`);
      if (device.needs.length) lines.push(`   the machine that carries it needs: ${device.needs.join(", ")}`);
      if (absent(device, chosen)) {
        lines.push(`   NOT IN THIS GROUP: no machine here can carry it. Add one of: ${device.reach.by.join(", ")}`);
      }
    }
    if (device.missing.length) {
      lines.push("   not built or missing, do not pretend otherwise:");
      device.missing.forEach((row) => lines.push(`     - ${row}`));
    }
    lines.push("");
  });
  lines.push("Rules for you:");
  lines.push("  - Follow SETUP.md and each port README. Do not invent steps that are not written there.");
  lines.push("  - Where a README says something is missing, tell the person. Do not work around it without saying so.");
  lines.push("  - Start with the base machine, then the devices it carries or bridges.");
  lines.push("  - Ask the person before you flash firmware or write keys to a device.");
  lines.push("  - Nothing here needs an account, a tracker or a cloud service.");
  return lines.join("\n");
};
