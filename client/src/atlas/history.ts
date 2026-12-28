import type { Dated, Part, PartLink, Plate, Snapshot, Volume } from "./types";

type Kind = "parts" | "links" | "plates" | "projects" | "practices";

/** The records that hold at snapshot `t`. */
function holding<R extends Dated>(records: readonly R[], snapshots: readonly Snapshot[], t: number): R[] {
  const index = (id: string) => snapshots.findIndex((s) => s.id === id);
  return records.filter((r) => index(r.since) <= t && (r.until === undefined || index(r.until) > t));
}

export function viewAt(volume: Volume, t: number) {
  const at = <R extends Dated>(records: readonly R[]) => holding(records, volume.snapshots, t);
  return {
    parts: at(volume.parts),
    links: at(volume.links),
    plates: at(volume.plates),
    projects: at(volume.projects),
    practices: at(volume.practices),
    tenx: at(volume.verdicts),
  };
}
export type View = ReturnType<typeof viewAt>;

export const linkId = (l: PartLink) => `${l.from}>${l.to}`;

/** The name a part carries in this view, or its most recent name if it is not in it. */
export const partName = (volume: Volume, view: View, id: string) =>
  (view.parts.find((p) => p.id === id) ?? volume.parts.findLast((p) => p.id === id))?.name ?? id;

export const platesFor = (volume: Volume, view: View, partId: string) =>
  view.plates.filter((p) => p.parts.some((ref) => ref === `${volume.id}/${partId}`));

type Change = { kind: Kind; id: string; label: string };
export type Changes = { added: Change[]; changed: Change[]; removed: Change[] };

/** What differs between snapshot `t` and the one before it. */
export function changesAt(volume: Volume, t: number): Changes {
  const out: Changes = { added: [], changed: [], removed: [] };
  if (t === 0) return out;
  const before = viewAt(volume, t - 1);
  const now = viewAt(volume, t);

  function compare<R>(kind: Kind, was: R[], is: R[], id: (r: R) => string, label: (r: R, v: View) => string, how: (a: R, b: R) => string) {
    const old = new Map(was.map((r) => [id(r), r]));
    for (const r of is) {
      const prev = old.get(id(r));
      old.delete(id(r));
      if (!prev) out.added.push({ kind, id: id(r), label: label(r, now) });
      else if (prev !== r) out.changed.push({ kind, id: id(r), label: `${label(r, now)}: ${how(prev, r)}` });
    }
    old.forEach((r, key) => out.removed.push({ kind, id: key, label: label(r, before) }));
  }

  const reworded = () => "reworded";
  compare<Part>("parts", before.parts, now.parts, (p) => p.id, (p) => p.name, (a, b) => {
    const how: string[] = [];
    if (a.name !== b.name) how.push(`renamed from ${a.name}`);
    if (a.parent !== b.parent || a.zone !== b.zone)
      how.push(`moved to ${b.parent ? partName(volume, now, b.parent) : volume.zones.find((z) => z.id === b.zone)!.name}`);
    if (a.what !== b.what || a.considerations.join() !== b.considerations.join()) how.push("reworded");
    return how.join(", ") || "reworded";
  });
  compare<PartLink>("links", before.links, now.links, linkId,
    (l, v) => `${partName(volume, v, l.from)} ${linkGlyph[l.kind]} ${partName(volume, v, l.to)}`,
    (a, b) => `${a.kind} became ${b.kind}`);
  compare<Plate>("plates", before.plates, now.plates, (p) => p.id, (p) => `${p.title} ≈ ${p.twin}${p.status === "idea" ? " (idea)" : ""}`,
    (a, b) => (a.status === "idea" && b.status === "drawn" ? "now drawn" : a.shape !== b.shape ? "new shape" : "reworded"));
  compare("projects", before.projects, now.projects, (p) => p.id, (p) => p.name, reworded);
  compare("practices", before.practices, now.practices, (p) => p.id, (p) => p.name, reworded);
  return out;
}

export const linkGlyph = { feeds: "→", exchanges: "⇄", spans: "⇢" } as const;

const month = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });
export const dateLabel = (s: Snapshot) => (s.date ? month.format(new Date(s.date)) : "Current map");

export const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

const list = (items: string[]) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`);
const nouns = { parts: "part", links: "link", plates: "plate", projects: "project", practices: "practice" } as const;

/** One sentence on what changed. Names the changes when there are few, and counts them by kind when there are many. */
export function changeSentence(changes: Changes, since: string) {
  const all = [...changes.added, ...changes.changed, ...changes.removed];
  if (all.length === 0) return `Nothing changed since ${since}.`;
  const say = (verb: string, items: Change[]) => {
    if (items.length === 0) return null;
    if (all.length <= 3) return `${verb} ${list(items.map((c) => c.label.replace(": ", " ")))}`;
    const byKind = (Object.keys(nouns) as Kind[])
      .flatMap((k) => {
        const these = items.filter((c) => c.kind === k);
        // Ideas are plates that are not drawn yet, so they are counted as ideas.
        if (k === "plates") {
          const ideas = these.filter((c) => c.label.endsWith("(idea)")).length;
          return [ideas && count(ideas, "idea"), these.length - ideas && count(these.length - ideas, "plate")];
        }
        return these.length ? count(these.length, nouns[k]) : "";
      })
      .filter((s): s is string => Boolean(s));
    return `${verb} ${list(byKind)}`;
  };
  const clauses = [say("added", changes.added), say(all.length <= 3 ? "" : "changed", changes.changed), say("removed", changes.removed)]
    .filter(Boolean)
    .map((c) => c!.trim());
  const text = clauses.join("; ");
  return `Since ${since}: ${text.charAt(0).toUpperCase()}${text.slice(1)}.`;
}
