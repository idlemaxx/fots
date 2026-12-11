export interface Choice {
  key: string;
  label: string;
  href?: string;
}

export interface Row {
  x: number;
  y: number;
  wide: number;
  high: number;
  label: string;
  on: boolean;
}
