import Shell from "@/modules/Shell";
import { readPorts } from "@/hooks/readPorts";

export default function Page() {
  return <Shell devices={readPorts()} />;
}
