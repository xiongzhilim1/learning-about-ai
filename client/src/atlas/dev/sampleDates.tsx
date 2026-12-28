// TEST FIXTURES. Sample dates for checking the slider, loaded only by the dev server
// (see routes.tsx). Nothing here is the owner's history.
import type { Entry, Part, PartLink, Plate, Snapshot, Volume } from "../types";
import { ai } from "../volumes/ai";
import VolumeRoutes from "../VolumeRoutes";

type S = "s1" | "s2" | "s3" | "s4";
const snapshots: Snapshot<S>[] = [
  { id: "s1", date: "2026-03-01", title: "Prompting" },
  { id: "s2", date: "2026-06-01", title: "From prompts to agents" },
  { id: "s3", date: "2026-10-01", title: "How models are made" },
  { id: "s4", date: "2026-12-01", title: "Retrieval and evals, split apart" },
];

const joined: Record<string, S> = {
  model: "s1", inference: "s1", "context-window": "s1", prompts: "s1",
  harness: "s2", loop: "s2", tools: "s2", memory: "s2",
  data: "s3", "pre-training": "s3", "post-training": "s3", permissions: "s3", "tool-results": "s3", evals: "s3",
  retrieval: "s4", "model-benchmarks": "s4", "task-evals": "s4",
  skills: "s3", "sub-agents": "s3", runtime: "s3",
  choreography: "s4", heuristics: "s4", world: "s4", human: "s4",
};
const latest = (...ids: string[]) => ids.map((id) => joined[id]).sort().at(-1)!;
// The real dates, squeezed onto the four sample dates, so a part with several versions keeps them in turn.
const remap: Record<string, S> = { may: "s1", jun: "s2", jul: "s3", sep: "s3", nov: "s4", dec: "s4" };

const parts: Part<string, S>[] = [
  ...ai.parts.flatMap((p): Part<string, S>[] => {
    const since = [joined[p.id], remap[p.since]].sort().at(-1)!;
    const until = p.until === undefined ? undefined : remap[p.until];
    if (until !== undefined && until <= since) return [];
    const now = { ...p, since, until };
    if (p.id !== "memory") return [now];
    // Changed: reworded, and moved from the harness into the context window.
    return [
      { ...now, parent: "harness", order: 3, until: "s3", what: "Test fixture: an earlier wording of Memory, before it moved into the context window." },
      { ...now, since: "s3" },
    ];
  }),
  // Removed at s4.
  { id: "fixture-removed", name: "Removed part (test fixture)", what: "Test fixture: a part that leaves the map at the last sample date.", considerations: ["Exists only to check removal"], zone: "run", parent: "harness", order: 4, since: "s2", until: "s4" },
];

const links: PartLink<string, S>[] = [
  ...ai.links.flatMap((l): PartLink<string, S>[] => {
    const now = { ...l, since: latest(l.from, l.to), until: undefined };
    // Changed: a one-way link becomes an exchange.
    if (l.from === "inference") return [{ ...now, kind: "feeds", until: "s3" }, { ...now, since: "s3" }];
    return [now];
  }),
  // Removed at s4, when evals split in two.
  { from: "evals", to: "harness", kind: "spans", since: "s3", until: "s4" },
];

const plates: Plate<S>[] = [
  ...ai.plates.flatMap((p): Plate<S>[] => {
    const now = { ...p, since: latest(...p.parts.map((ref) => ref.slice("ai/".length))), until: undefined };
    if (p.id !== "layered-brain") return [now];
    // Changed: an idea that was later drawn.
    const { id, title, twin, parts } = p;
    return [{ id, title, twin, parts, status: "idea", since: "s2", until: "s3" }, { ...now, since: "s3" }];
  }),
  // Removed at s2.
  { id: "fixture-removed-idea", status: "idea", title: "Removed idea", twin: "Test fixture", parts: ["ai/prompts"], since: "s1", until: "s2" },
];

const projects: Entry<S>[] = [
  { id: "fixture-project", name: "Test fixture project", what: "Exists only to check the Projects lens.", parts: ["ai/context-window", "ai/memory"], since: "s2" },
];
const practices: Entry<S>[] = [
  { id: "fixture-practice", name: "Test fixture practice", what: "Exists only to check the SDLC lens.", parts: ["ai/loop", "ai/evals"], since: "s3" },
];

const sample: Volume = {
  ...ai,
  path: "/atlas/sample-dates",
  notice: "Sample dates. Test data for checking the slider, not a real history.",
  snapshots, parts, links, plates, projects, practices,
  verdicts: ai.verdicts.map((v) => ({ ...v, since: "s4" })),
};

export default function SampleDates() {
  return <VolumeRoutes volume={sample} />;
}
