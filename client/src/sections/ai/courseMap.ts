import { viewAt } from "@/atlas/history";
import { layoutPlate } from "@/atlas/plateLayout";
import { ai } from "@/atlas/volumes/ai";
import type { AiPartId } from "@/atlas/volumes/ai/map";
import type { ZoneId } from "@/atlas/types";
import { approaches, pageParts, tenets as ceTenets } from "./context-engineering/lib/data";
import { EXERCISES as heExercises } from "./harness-engineering/content/exercises";
import { MODULES as heModules } from "./harness-engineering/content/modules";
import { TENETS as heTenets } from "./harness-engineering/content/tenets";
import { exercises as peExercises, modules as peModules } from "./prompt-engineering/lib/courseData";
import { getDomain } from "@/lib/siteConfig";

/** A part of the AI map as it stands today, with the number the map gives it. */
export type MapPart = { id: AiPartId; n: number; name: string; note?: string; zone: ZoneId };

const now = viewAt(ai, ai.snapshots.length - 1);
// The same numbering the map draws, so a chip's number matches the plate.
const numbers = new Map(layoutPlate(now.parts, ai.zones).figures.map((f) => [f.id, f.n]));

export const mapParts: MapPart[] = now.parts
  .map((p) => ({ id: p.id as AiPartId, n: numbers.get(p.id)!, name: p.name, note: p.note, zone: p.zone }))
  .sort((a, b) => a.n - b.n);
export const mapZones = ai.zones;
export const mapPath = ai.path;

export const mapPart = (id: AiPartId) => mapParts.find((p) => p.id === id)!;
export const partHref = (id: AiPartId) => `${ai.path}?part=${id}`;

/** Parts in map order, without repeats. */
const union = (lists: AiPartId[][]) => mapParts.filter((p) => lists.some((l) => l.includes(p.id))).map((p) => p.id);

const label = (slug: string) => getDomain("ai")!.sections.find((s) => s.slug === slug)!;

export type CourseSummary = {
  slug: string;
  n: number;
  title: string;
  description: string;
  counts: string[];
  parts: AiPartId[];
};

export const courses: CourseSummary[] = [
  {
    slug: "prompt-engineering",
    counts: [`${peModules.length} modules`, `${peExercises.length} exercises`],
    parts: union(peModules.map((m) => m.mapParts)),
  },
  {
    slug: "context-engineering",
    counts: [`${approaches.length} approaches`, `${ceTenets.length} tenets`],
    parts: union(Object.values(pageParts)),
  },
  {
    slug: "harness-engineering",
    counts: [`${heModules.length} modules`, `${heTenets.length} tenets`, `${heExercises.length} exercises`],
    parts: union(heModules.map((m) => m.mapParts)),
  },
].map((c, i) => ({ ...c, n: i + 1, title: label(c.slug).label, description: label(c.slug).description }));
