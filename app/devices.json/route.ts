import { readPorts } from "@/hooks/readPorts";
import { BRANCH, FIRST_READS, PORTS, REPO } from "@/hooks/site";

export const dynamic = "force-static";

export const GET = () =>
  Response.json({
    repository: REPO,
    branch: BRANCH,
    read_first: FIRST_READS,
    ports: PORTS,
    devices: readPorts(),
  });
