import type { ShapeId } from "./shapes";
import type { AiPartId } from "./volumes/ai/map";

// Every record on a map is dated. `until` is the first date it no longer holds.
// To change an idea, close the old record and add a new one with the same id.
export type Dated<S extends string = string> = { since: S; until?: S };

// No date or title means "the current map, history still to come".
export type Snapshot<S extends string = string> = { id: S; date?: string; title?: string };

export type ZoneId = "build" | "run" | "evals" | "outside";
export type Zone = { id: ZoneId; name: string; note: string };

// "ai/context-window": a plate can point into any volume.
export type PartRef = `ai/${AiPartId}`;

export type Part<Id extends string = string, S extends string = string> = Dated<S> & {
  id: Id;
  name: string;
  note?: string;
  what: string;
  considerations: readonly string[];
  zone: ZoneId;
  parent?: Id;
  order: number;
  /** Extra lists for the part panel, such as the two halves of the harness. */
  groups?: readonly PartGroup[];
  /** One closing line under the groups. */
  aside?: string;
};
export type PartGroup = { label: string; tone?: Tone; items: readonly { name: string; note: string }[] };

/** The 10x test: does a part gain value as models improve, lose it, or sit outside the model. */
export type Tone = "lasts" | "fades" | "both" | "outside";
export type Verdict<Id extends string = string, S extends string = string> = Dated<S> & {
  id: Id;
  tone: Exclude<Tone, "outside">;
  /** For a part that splits, the half that lasts and the half that fades. */
  split?: readonly [string, string];
};

export type LinkKind = "feeds" | "exchanges" | "spans";
export type PartLink<Id extends string = string, S extends string = string> = Dated<S> & {
  from: Id;
  to: Id;
  kind: LinkKind;
  /** A word or two drawn beside the line, such as "inner loop". */
  label?: string;
};

type PlateBase<S extends string> = Dated<S> & {
  id: string;
  title: string;
  twin: string;
  parts: readonly PartRef[];
  shape?: ShapeId;
};
export type PlateRow = { key: string; a: string; aNote: string; b: string; bNote: string };
export type DrawnPlate<S extends string = string> = PlateBase<S> & {
  status: "drawn";
  numeral: string;
  fields: string;
  teaser: string;
  caption: string;
  leftLabel: string;
  rightLabel: string;
  rows: readonly PlateRow[];
  lesson: string;
};
export type Plate<S extends string = string> = DrawnPlate<S> | (PlateBase<S> & { status: "idea" });

// Projects, and uses of AI in the software development life cycle.
export type Entry<S extends string = string> = Dated<S> & {
  id: string;
  name: string;
  what: string;
  parts: readonly PartRef[];
};

export type Volume = {
  id: "ai";
  path: string;
  numeral: string;
  name: string;
  summary: string;
  headline: string;
  notice?: string;
  zones: readonly Zone[];
  snapshots: readonly Snapshot[];
  parts: readonly Part[];
  links: readonly PartLink[];
  plates: readonly Plate[];
  projects: readonly Entry[];
  practices: readonly Entry[];
  /** The 10x test lens, dated like everything else. */
  verdicts: readonly Verdict[];
};
