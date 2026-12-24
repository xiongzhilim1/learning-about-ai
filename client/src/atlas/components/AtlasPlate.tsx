import { cn } from "@/lib/utils";
import { dateLabel, linkId, type Changes, type View } from "../history";
import { layoutPlate, type Band, type Figure } from "../plateLayout";
import type { Part, PartLink, Volume } from "../types";
import type { Lens } from "../useMapUrl";
import Label from "./Label";
import { tally } from "./Machine";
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
};

/** One link on the plate. Rules depend only on where the two figures sit. */
function route(a: Figure, b: Figure, bandA: number, bandB: number, bands: Band[], shift: number): string {
  const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const [ux, uy] = [(b.x - a.x) / d, (b.y - a.y) / d];
  if (bandA === bandB) {
    // Moved sideways when another line already leaves one of these figures in the same direction.
    a = { ...a, x: a.x - uy * shift, y: a.y + ux * shift };
    b = { ...b, x: b.x - uy * shift, y: b.y + ux * shift };
    // One inside the other: run from the inner figure to the nearest point of the outer ring.
    if (d + a.r <= b.r) return `M${a.x - a.r * ux} ${a.y - a.r * uy}L${b.x - b.r * ux} ${b.y - b.r * uy}`;
    if (d + b.r <= a.r) return `M${a.x + a.r * ux} ${a.y + a.r * uy}L${b.x + b.r * ux} ${b.y + b.r * uy}`;
    return `M${a.x + a.r * ux} ${a.y + a.r * uy}L${b.x - b.r * ux} ${b.y - b.r * uy}`;
  }
  const down = bandB > bandA;
  if (Math.abs(bandA - bandB) === 1) {
    // Neighbouring zones: turn on the line between them.
    const y = down ? bands[bandA].bottom : bands[bandB].bottom;
    return `M${a.x} ${a.y + (down ? a.r : -a.r)}V${y}H${b.x}V${b.y + (down ? -b.r : b.r)}`;
  }
  // Zones apart: round the left margin and come in from the near side.
  const near = down ? b.y - b.r - 14 : b.y + b.r + 14;
  return `M${a.x - a.r} ${a.y}H8V${near}H${b.x}V${b.y + (down ? -b.r : b.r)}`;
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
  const marks = (l: PartLink) => {
    const lit = l.from === selected || l.to === selected || fresh.has(linkId(l));
    return { lit, arrow: `url(#plate-arrow-${lit ? "lit" : "line"})` };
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
              <Label as="h2">{z.name}</Label>
              <ol>
                {figures.map((f) => {
                  const p = part(f.id);
                  const { lit, twin, more, text } = tally(volume, view, lens, p);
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
                        <span className={cn("font-atlas-serif text-sm italic", lit ? "text-primary" : "text-muted-foreground")}>{f.n}</span>
                        <span>
                          {p.name}
                          {twin && <span className="font-atlas-serif italic text-primary"> ≈ {twin}{more > 0 && `, +${more}`}</span>}
                          {!twin && lens !== "plates" && lit && <span className="font-atlas-mono text-xs text-primary"> · {text}</span>}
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
          {["line", "lit"].map((id) => (
            <marker key={id} id={`plate-arrow-${id}`} viewBox="0 0 8 8" refX="8" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
              <path d="M1 1L8 4L1 7" fill="none" className={id === "lit" ? "stroke-primary" : "stroke-muted-foreground"} />
            </marker>
          ))}
          {plate.bands.map((b, i) => (
            <g key={b.id}>
              {i > 0 && <path d={`M0 ${b.top}H${plate.width}`} strokeDasharray="2 6" className="stroke-border" />}
              <text x={plate.width - 4} y={b.top + 20} textAnchor="end" className="fill-muted-foreground font-atlas-mono text-[11px] uppercase tracking-[0.08em]">
                {b.name}
              </text>
            </g>
          ))}
          {view.links.map((l) => {
            const a = at.get(l.from);
            const b = at.get(l.to);
            if (!a || !b) return null;
            const { lit, arrow } = marks(l);
            return (
              <path
                key={linkId(l)}
                d={route(a, b, band(l.from), band(l.to), plate.bands, shifts.get(linkId(l))!)}
                fill="none"
                strokeDasharray={l.kind === "spans" ? "3 4" : undefined}
                markerEnd={arrow}
                markerStart={l.kind === "exchanges" ? arrow : undefined}
                className={lit ? "stroke-primary" : "stroke-muted-foreground"}
              />
            );
          })}
          {plate.figures.map((f) => {
            const p = part(f.id);
            const present = here.has(f.id);
            const { lit } = tally(volume, view, lens, p);
            const open = selected === f.id;
            const tone = !present ? "stroke-muted-foreground" : lit ? "stroke-primary" : "stroke-foreground";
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
                {!f.cell && present && lit && <circle cx={f.x} cy={f.y} r={3.5} className="fill-primary" />}
                {isNew(f.id) && <circle cx={f.x} cy={f.y} r={f.r + 5} fill="none" strokeDasharray="2 3" className="stroke-primary" />}
                <text x={nx} y={ny} className={cn("font-atlas-serif text-[16px] italic", lit ? "fill-primary" : present ? "fill-secondary-foreground" : "fill-muted-foreground")}>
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
