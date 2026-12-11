export type Reach = {
  how: "bridged" | "carried";
  link: string;
  note: string;
  by: string[];
};

export type PortFile = {
  label: string;
  paths: string[];
};

export type Drawing = {
  view: string;
  src: string;
};

export type Device = {
  name: string;
  device: string;
  kind: string;
  level: string;
  levelNote: string;
  game: string;
  carries: string[];
  mayCarry: string[];
  reach: Reach | null;
  needs: string[];
  tests: number;
  files: PortFile[];
  drawings: Drawing[];
  missing: string[];
};

export type Preset = {
  title: string;
  names: string[];
};
