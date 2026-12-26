import { getDomain } from "@/lib/siteConfig";
import type { AiPartId } from "@/atlas/volumes/ai/map";
import { approaches, coursePages, tenets as ceTenets } from "./context-engineering/lib/data";
import { EXERCISES as heExercises } from "./harness-engineering/content/exercises";
import { MODULES as heModules } from "./harness-engineering/content/modules";
import { TENETS as heTenets } from "./harness-engineering/content/tenets";
import { exercises as peExercises, modules as peModules } from "./prompt-engineering/lib/courseData";
import { union } from "./courseMap";

/** The three courses for the front door, with counts and map parts taken from each course's data. */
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
    parts: union(coursePages.map((p) => p.mapParts)),
  },
  {
    slug: "harness-engineering",
    counts: [`${heModules.length} modules`, `${heTenets.length} tenets`, `${heExercises.length} exercises`],
    parts: union(heModules.map((m) => m.mapParts)),
  },
].map((c, i) => ({ ...c, n: i + 1, title: label(c.slug).label, description: label(c.slug).description }));
