export type Chapter = {
  mark: string;
  title: string;
  line: string;
  src: string | null;
  poster: string | null;
  state: "ready" | "making" | "later";
};
