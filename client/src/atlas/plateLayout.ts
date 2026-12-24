import type { Part, Zone } from "./types";

/** A figure on the atlas plate: a small circle for a part, a large cell for a part that holds others. */
export type Figure = { id: string; n: number; x: number; y: number; r: number; cell: boolean; depth: number };
export type Band = { id: string; name: string; top: number; bottom: number };
export type PlateLayout = { width: number; height: number; figures: Figure[]; bands: Band[] };

const LEAF = 15;
const SPACING = 64; // distance between figures along a ring
const GAP = 56; // between figures in a zone's row
const WIDTH = 760;

/**
 * Places every part from the data alone: zones stack top to bottom, root parts sit in a row
 * in `order`, and a part with children becomes a cell. Cells hold their own cells in the middle
 * and their other children on a ring. Numbers run zone by zone, depth first, in `order`.
 */
export function layoutPlate(parts: readonly Part[], zones: readonly Zone[]): PlateLayout {
  const sorted = [...parts].sort((a, b) => a.order - b.order);
  const kids = (id: string) => sorted.filter((p) => p.parent === id);
  const isRoot = (p: Part) => !p.parent || !sorted.some((q) => q.id === p.parent);

  const radius = new Map<string, number>();
  function size(p: Part): number {
    const children = kids(p.id);
    if (!children.length) return radius.set(p.id, LEAF).get(p.id)!;
    children.forEach(size);
    const cells = children.filter((c) => kids(c.id).length);
    const leaves = children.length - cells.length;
    const inner = cells.reduce((w, c) => w + 2 * radius.get(c.id)!, 0) + Math.max(0, cells.length - 1) * 24;
    const middle = inner / 2;
    const ring = leaves ? Math.max(cells.length ? middle + LEAF + 34 : 46, (leaves * SPACING) / (2 * Math.PI)) : middle;
    return radius.set(p.id, ring + (leaves ? LEAF : 0) + 22).get(p.id)!;
  }

  const figures: Figure[] = [];
  let n = 0;
  function place(p: Part, x: number, y: number, depth: number) {
    const r = radius.get(p.id)!;
    const children = kids(p.id);
    figures.push({ id: p.id, n: ++n, x, y, r, cell: children.length > 0, depth });
    const cells = children.filter((c) => kids(c.id).length);
    const leaves = children.filter((c) => !kids(c.id).length);
    const ring = r - 22 - LEAF;
    // Number children in `order`, so the key reads in the same order as the data.
    const spot = new Map<string, [number, number]>();
    leaves.forEach((c, i) => {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / leaves.length;
      spot.set(c.id, [x + ring * Math.cos(a), y + ring * Math.sin(a)]);
    });
    let cx = x - (cells.reduce((w, c) => w + 2 * radius.get(c.id)!, 0) + Math.max(0, cells.length - 1) * 24) / 2;
    for (const c of cells) {
      const cr = radius.get(c.id)!;
      spot.set(c.id, [cx + cr, y]);
      cx += 2 * cr + 24;
    }
    for (const c of children) place(c, spot.get(c.id)![0], spot.get(c.id)![1], depth + 1);
  }

  const rows = zones.map((z) => {
    const roots = sorted.filter((p) => p.zone === z.id && isRoot(p));
    roots.forEach(size);
    const widths = roots.map((p) => 2 * radius.get(p.id)!);
    return { z, roots, widths, tall: Math.max(2 * LEAF, ...widths) };
  });
  const width = Math.max(WIDTH, ...rows.map((r) => r.widths.reduce((a, b) => a + b, 0) + GAP * (r.roots.length + 1)));

  const bands: Band[] = [];
  let top = 0;
  for (const { z, roots, widths, tall } of rows) {
    const y = top + 40 + tall / 2;
    // Spread the row evenly across the plate, so few parts sit wide apart and many sit close.
    const free = (width - widths.reduce((a, b) => a + b, 0)) / (roots.length + 1);
    let x = free;
    roots.forEach((p, i) => {
      place(p, x + widths[i] / 2, y, 0);
      x += widths[i] + free;
    });
    bands.push({ id: z.id, name: z.name, top, bottom: top + tall + 64 });
    top += tall + 64;
  }
  return { width, height: top, figures, bands };
}
