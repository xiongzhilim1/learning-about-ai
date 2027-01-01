import { cn } from "@/lib/utils";
import { dateLabel, linkId, type Changes, type View } from "../history";
import { layoutPlate, type Band, type Figure } from "../plateLayout";
import type { Part, PartLink, Volume } from "../types";
import type { Lens } from "../useMapUrl";
import Label from "./Label";
import { tally, tones, Verdict } from "./Machine";
import Strata from "./Strata";

type Props = {
  volume: Volume;
  t: number;
  view: View;
  changes: Changes;
  lens: Lens;
  selected: string | null;
  onSelect: (id: string) => void;
  onMove: (id: string, replace: boolean) => void;
};

const captions: Record<Lens, string> = {
  plates: "Yellow figures carry a drawn plate, and the key names each twin.",
  projects: "Yellow figures are used by at least one project.",
  practices: "Yellow figures appear in at least one use of AI in the software life cycle.",
  tenx: "Yellow gains value as models improve, coral loses it, blue sits outside the model. Unmarked parts can go either way. The 10x test is my own framing, after Sutton's Bitter Lesson (2019).",
};

/** A label with `stack` breaks at " · " onto two short lines, so it fits between the lines beside it. */
type Route = { d: string; label: { x: number; y: number; anchor: "start" | "middle" | "end"; stack?: boolean } };

// How far inside the lower zone a line between neighbouring zones turns, so it never lies on the zone line.
const LANE = 14;

/** Where on a figure's ring a vertical line at `x` meets it, on the side facing `down` or up. */
const ringY = (f: Figure, x: number, down: boolean) => f.y + (down ? 1 : -1) * Math.sqrt(Math.max(0, f.r * f.r - (x - f.x) ** 2));

/** One link on the plate. Rules depend only on where the figures sit. */
function route(a: Figure, b: Figure, bandA: number, bandB: number, bands: Band[], shift: number, figures: Figure[], lanes: { left: number; right: number; n: number }, width: number): Route {
  const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const [ux, uy] = [(b.x - a.x) / d, (b.y - a.y) / d];
  if (bandA === bandB) {
    // Moved sideways when another line already leaves one of these figures in the same direction.
    a = { ...a, x: a.x - uy * shift, y: a.y + ux * shift };
    b = { ...b, x: b.x - uy * shift, y: b.y + ux * shift };
    const label = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - 7, anchor: "middle" as const };
    // One inside the other: run from the inner figure to the nearest point of the outer ring.
    if (d + a.r <= b.r) return { d: `M${a.x - a.r * ux} ${a.y - a.r * uy}L${b.x - b.r * ux} ${b.y - b.r * uy}`, label };
    if (d + b.r <= a.r) return { d: `M${a.x + a.r * ux} ${a.y + a.r * uy}L${b.x + b.r * ux} ${b.y + b.r * uy}`, label };
    return { d: `M${a.x + a.r * ux} ${a.y + a.r * uy}L${b.x - b.r * ux} ${b.y - b.r * uy}`, label };
  }
  const down = bandB > bandA;
  if (Math.abs(bandA - bandB) === 1) {
    // Neighbouring zones: turn just inside the lower zone, off the line between them.
    const y = bands[Math.max(bandA, bandB)].top + LANE;
    // Into a cell, land part way round its ring on the source's side, clear of lines that reach its middle.
    const x = b.cell ? b.x + Math.max(-b.r / 2, Math.min(b.r / 2, a.x - b.x)) : b.x;
    return {
      d: `M${a.x} ${a.y + (down ? a.r : -a.r)}V${y}H${x}V${ringY(b, x, !down)}`,
      label: { x: x - 8, y: y - 1, anchor: "end", stack: true },
    };
  }
  // Zones apart. Labels sit just above the lower zone's top line.
  const lower = bands[Math.max(bandA, bandB)];
  const between = figures.filter((f) => f.depth === 0 && f.y > bands[Math.min(bandA, bandB)].bottom && f.y < lower.top);
  // One figure under the other's ring: drop straight down, if nothing in the zones between sits in the way.
  const x = a.cell && Math.abs(b.x - a.x) < a.r - 10 ? b.x : b.cell && Math.abs(a.x - b.x) < b.r - 10 ? a.x : null;
  if (x !== null && between.every((f) => Math.abs(f.x - x) > f.r + 10)) {
    return { d: `M${x} ${ringY(a, x, down)}V${ringY(b, x, !down)}`, label: { x: x - 8, y: lower.top - 8, anchor: "end" } };
  }
  // Otherwise round the margin on the source's side, outside every figure the line passes, and come in from the near side.
  const passed = figures.filter((f) => f.depth === 0 && f.y > bands[Math.min(bandA, bandB)].top && f.y < lower.bottom);
  const left = a.x < width / 2;
  const mx = left
    ? Math.max(8, Math.min(...passed.map((f) => f.x - f.r)) - 14 - 8 * lanes.left++)
    : Math.min(width - 8, Math.max(...passed.map((f) => f.x + f.r)) + 14 + 8 * lanes.right++);
  // Each margin line turns in a little further from the target, so two never share a run,
  // and lands just off the target's middle on its own side, clear of a line leaving the middle.
  const gap = 10 + 8 * lanes.n++;
  const near = down ? b.y - b.r - gap : b.y + b.r + gap;
  const x2 = b.x + (left ? -7 : 7);
  return {
    d: `M${a.x + (left ? -a.r : a.r)} ${a.y}H${mx}V${near}H${x2}V${ringY(b, x2, !down)}`,
    label: { x: mx + (left ? 6 : -6), y: lower.top - 8, anchor: left ? "start" : "end" },
  };
}

/** The whole machine as one numbered atlas plate, drawn from the data. */
export default function AtlasPlate({ volume, t, view, changes, lens, selected, onSelect, onMove }: Props) {
  const here = new Set(view.parts.map((p) => p.id));
  const later = volume.parts.filter((p) => !here.has(p.id) && p.until === undefined);
  const drawn: Part[] = [...view.parts, ...later];
  const plate = layoutPlate(drawn, volume.zones);
  const at = new Map(plate.figures.map((f) => [f.id, f]));
  const part = (id: string) => drawn.find((p) => p.id === id)!;
  const band = (id: string) => volume.zones.findIndex((z) => z.id === part(id).zone);

  const isNew = (id: string) => changes.added.some((c) => c.kind === "parts" && c.id === id);
  const isChanged = (id: string) => changes.changed.some((c) => c.kind === "parts" && c.id === id);
  const fresh = new Set([...changes.added, ...changes.changed].filter((c) => c.kind === "links").map((c) => c.id));
  // A lit line is yellow, or blue when it reaches outside the model.
  const marks = (l: PartLink) => {
    const lit = l.from === selected || l.to === selected || fresh.has(linkId(l));
    const out = part(l.from).zone === "outside" || part(l.to).zone === "outside";
    const tone: "line" | "lit" | "outside" = !lit ? "line" : out ? "outside" : "lit";
    return { tone, arrow: `url(#plate-arrow-${tone})` } as const;
  };

  // Straight lines that would lie on top of each other at a shared figure are drawn side by side.
  const taken = new Set<string>();
  const step = Math.PI / 36;
  const shifts = new Map(
    view.links.map((l) => {
      const a = at.get(l.from);
      const b = at.get(l.to);
      if (!a || !b || band(l.from) !== band(l.to)) return [linkId(l), 0];
      const out = Math.round(Math.atan2(b.y - a.y, b.x - a.x) / step);
      const back = Math.round(Math.atan2(a.y - b.y, a.x - b.x) / step);
      const keys = [`${l.from}:${out}`, `${l.to}:${back}`];
      const clash = keys.some((k) => taken.has(k));
      keys.forEach((k) => taken.add(k));
      return [linkId(l), clash ? 9 : 0];
    }),
  );

  const lanes = { left: 0, right: 0, n: 0 };
  const routes = new Map(
    view.links.flatMap((l) => {
      const a = at.get(l.from);
      const b = at.get(l.to);
      if (!a || !b) return [];
      return [[linkId(l), route(a, b, band(l.from), band(l.to), plate.bands, shifts.get(linkId(l))!, plate.figures, lanes, plate.width)] as const];
    }),
  );
  const lineClass = { line: "stroke-muted-foreground", lit: "stroke-primary", outside: "stroke-outside" } as const;
  const labelClass = { line: "fill-muted-foreground", lit: "fill-primary", outside: "fill-outside" } as const;
  // A halo in the ground colour, so a label stays readable where a line runs under it.
  const halo = "stroke-background [paint-order:stroke] [stroke-width:4px]";

  const key = volume.zones.map((z) => ({ z, figures: plate.figures.filter((f) => part(f.id).zone === z.id) }));

  return (
    <div className="atlas-grid flex flex-col gap-4 border border-border p-4 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border pb-3">
        <Label className="text-primary">Fig. 1 to {plate.figures.length} · the machine</Label>
        <Label as="span">As of <span className="text-primary">{dateLabel(volume.snapshots[t])}</span></Label>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_minmax(0,13rem)] lg:gap-8">
        <nav aria-label="Key to the figures" className="order-2 flex flex-col gap-3 lg:order-none">
          {key.map(({ z, figures }) => (
            <div key={z.id} className="flex flex-col gap-0.5">
              <Label as="h2" className={cn(z.id === "outside" && "text-outside")}>{z.name}</Label>
              <ol>
                {figures.map((f) => {
                  const p = part(f.id);
                  const { lit, twin, more, text, tone, split } = tally(volume, view, lens, p);
                  const mark = isNew(p.id) ? "New" : isChanged(p.id) ? "Changed" : null;
                  return (
                    <li key={f.id}>
                      <button
                        type="button"
                        data-open={f.id}
                        aria-expanded={selected === f.id}
                        aria-controls="part-panel"
                        onClick={() => onSelect(f.id)}
                        className={cn(
                          "grid min-h-7 w-full grid-cols-[1.75rem_minmax(0,1fr)] items-baseline text-left text-[14px] leading-snug hover:text-primary",
                          !here.has(f.id) && "text-muted-foreground",
                          selected === f.id && "bg-card",
                        )}
                      >
                        <span className={cn("font-atlas-serif text-sm italic", tone ? tones[tone].text : "text-muted-foreground")}>{f.n}</span>
                        <span>
                          {p.name}
                          {twin && <span className="font-atlas-serif italic text-primary"> ≈ {twin}{more > 0 && `, +${more}`}</span>}
                          {!twin && lens !== "plates" && lit && tone && (
                            <span className={cn("font-atlas-mono text-xs", tones[tone].text)}> · <Verdict text={text} split={split} /></span>
                          )}
                          {!here.has(f.id) && <span className="font-atlas-mono text-xs"> · not yet</span>}
                          {mark && " "}
                          {mark && <span className="ml-2 bg-primary px-1 font-atlas-mono text-[11px] text-primary-foreground">{mark}</span>}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </nav>

        {/* The drawing repeats the key, which is the way in by keyboard and screen reader. */}
        <svg viewBox={`0 0 ${plate.width} ${plate.height}`} aria-hidden="true" className="order-1 h-auto w-full self-start lg:order-none">
          {(["line", "lit", "outside"] as const).map((id) => (
            <marker key={id} id={`plate-arrow-${id}`} viewBox="0 0 8 8" refX="8" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
              <path d="M1 1L8 4L1 7" fill="none" className={lineClass[id]} />
            </marker>
          ))}
          {plate.bands.map((b, i) => (
            <g key={b.id}>
              {b.id === "outside" && <rect x={0} y={b.top} width={plate.width} height={b.bottom - b.top} className="fill-outside/5" />}
              {i > 0 && <path d={`M0 ${b.top}H${plate.width}`} strokeDasharray="2 6" className={b.id === "outside" ? "stroke-outside/70" : "stroke-border"} />}
            </g>
          ))}
          {view.links.map((l) => {
            const r = routes.get(linkId(l));
            if (!r) return null;
            const { tone, arrow } = marks(l);
            return (
              <path
                key={linkId(l)}
                d={r.d}
                fill="none"
                strokeWidth={l.label && tone !== "line" ? 1.5 : 1}
                strokeDasharray={l.kind === "spans" ? "3 4" : undefined}
                markerEnd={arrow}
                markerStart={l.kind === "exchanges" ? arrow : undefined}
                className={lineClass[tone]}
              />
            );
          })}
          {plate.bands.map((b) => (
            <text key={b.id} x={plate.width - 4} y={b.top + 20} textAnchor="end" className={cn("font-atlas-mono text-[11px] uppercase tracking-[0.08em]", halo, b.id === "outside" ? "fill-outside" : "fill-muted-foreground")}>
              {b.name}
            </text>
          ))}
          {/* On phones the plate draws at under half size, too small for link labels, so they are left to the part panels. */}
          {view.links.map((l) => {
            const r = routes.get(linkId(l));
            if (!r || !l.label) return null;
            return (
              <text key={linkId(l)} x={r.label.x} y={r.label.y} textAnchor={r.label.anchor} className={cn("font-atlas-mono text-[11px] max-sm:hidden", halo, labelClass[marks(l).tone])}>
                {r.label.stack
                  ? l.label.split(" · ").map((line, i) => (
                      <tspan key={line} x={r.label.x} dy={i ? 13 : 0}>
                        {line}
                      </tspan>
                    ))
                  : l.label}
              </text>
            );
          })}
          {plate.figures.map((f) => {
            const p = part(f.id);
            const present = here.has(f.id);
            const { tone: verdict } = tally(volume, view, lens, p);
            const open = selected === f.id;
            const tone = !present ? "stroke-muted-foreground" : verdict ? tones[verdict].stroke : "stroke-foreground";
            const nx = f.x + (f.r + 3) * Math.SQRT1_2;
            const ny = f.y - (f.r + 3) * Math.SQRT1_2;
            return (
              <g key={f.id} onClick={() => onSelect(f.id)} className="cursor-pointer">
                <title>{`${f.n}. ${p.name}`}</title>
                <circle
                  cx={f.x}
                  cy={f.y}
                  r={f.r}
                  strokeWidth={open ? 2.5 : 1}
                  strokeDasharray={present ? undefined : "3 4"}
                  className={cn(tone, f.cell ? "fill-transparent" : open ? "fill-card" : "fill-background")}
                />
                {f.cell && <circle cx={f.x} cy={f.y} r={f.r - 7} fill="none" strokeWidth={0.75} strokeDasharray="1 4" className={tone} />}
                {/* A part that splits: a coral half over the yellow ring, and no dot. */}
                {verdict === "both" && <path d={`M${f.x} ${f.y + f.r}A${f.r} ${f.r} 0 0 1 ${f.x} ${f.y - f.r}`} fill="none" strokeWidth={open ? 2.5 : 1.5} className="stroke-fades" />}
                {!f.cell && present && verdict && verdict !== "both" && <circle cx={f.x} cy={f.y} r={3.5} className={tones[verdict].fill} />}
                {isNew(f.id) && <circle cx={f.x} cy={f.y} r={f.r + 5} fill="none" strokeDasharray="2 3" className="stroke-primary" />}
                <text x={nx} y={ny} className={cn("font-atlas-serif text-[16px] italic max-sm:text-[24px]", verdict ? tones[verdict].fill : present ? "fill-secondary-foreground" : "fill-muted-foreground")}>
                  {f.n}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="order-3 lg:order-none">
          <Strata volume={volume} t={t} view={view} changes={changes} onMove={onMove} />
        </div>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-border pt-3">
        <p className="font-atlas-serif text-[15px] italic text-secondary-foreground">
          Fig. 1 to {plate.figures.length}. {captions[lens]}
        </p>
        <p className="font-atlas-mono text-xs text-muted-foreground">→ feeds · ⇄ back and forth · ⇢ dashed, an eval tests it</p>
      </div>
    </div>
  );
}
