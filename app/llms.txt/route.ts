import { readPorts } from "@/hooks/readPorts";
import { instructionsFor } from "@/hooks/instructions";

export const dynamic = "force-static";

export const GET = () =>
  new Response(
    [
      "This file is for a machine that helps a person set up IDM (Idlemaxx).",
      "It lists every device that has a port. The same list as data is at /devices.json.",
      "If the person has only some of these devices, use only those entries.",
      "",
      instructionsFor(readPorts()),
      "",
    ].join("\n"),
    { headers: { "content-type": "text/plain; charset=utf-8" } }
  );
