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
