// Optional ground coordinates are forward mm, left mm and heading change in degrees.
export type Frame = [number, string, number | null, number | null, number[], [number, number, number]?];
export interface Trace {
  line: number;
  action: string;
  at_s: number;
  end_s?: number;
  value?: number;
  sensor?: string;
  unit?: string;
  units?: Record<string, string>;
  joint?: string;
  taken?: boolean;
  targets?: Record<string, number>;
  measured?: Record<string, number>;
}
export interface Verdict {
  trace?: Trace[];
  elapsed_s?: number;
  fixed_base?: boolean;
  supported?: boolean;
  passed: boolean;
  issues: string[];
  conditions?: { mass_kg: number; friction: number; contact_ms: number; delays_ms: number[] };
  utc?: string;
  scope?: string;
  case?: string;
  distance_mm?: number;
  heading_deg?: number;
  peak_roll_deg?: number;
  peak_current_A?: number;
  interrupted_at_s?: number;
  settled_after_s?: number;
  release_drift_mm?: number;
  final_slip_mm?: number;
  min_final_load?: number;
  peak_correction_deg?: number;
  samples?: number;
  steps?: { foot: string; time_s: number; advance_mm: number; clearance_mm: number }[];
}
export interface Result extends Verdict {
  frames?: Frame[];
  design?: Record<string, number>;
  replay?: { phase: string; readings: [number, number, number][] }[];
}
export interface Program {
  id: string;
  name: string;
  version: string;
  engine: string;
  available: boolean;
  archived: boolean;
  reviews: { operator: string; outcome: string; note: string; utc: string }[];
  duration_ms?: number;
  command?: number[];
  robot: string;
  code?: string;
  design?: Record<string, number>;
  model_sha256?: string;
  policy_sha256: string | null;
  onboard_sha256?: string;
  source: string;
  note?: string;
  history: Verdict[];
  study?: Verdict[];
  holdout?: { passed: number; total: number; trials: { case: string; issues: string[]; previous_issues: string[] }[] };
}
export interface Library {
  programs: Program[];
  runs: string[];
  forward: boolean;
}
