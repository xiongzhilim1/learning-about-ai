import { cn } from "@/lib/utils";
import { count, linkGlyph, partName, platesFor, type Changes, type View } from "../history";
import type { Part, Tone, Volume } from "../types";
import type { Lens } from "../useMapUrl";
import Label from "./Label";
import LinkLines from "./LinkLines";

const units: Record<Exclude<Lens, "tenx">, string> = { plates: "plate", projects: "project", practices: "practice" };

/** Class names per tone. Yellow lasts, coral fades, blue sits outside the model. "Both" draws in yellow with a coral half. */
export const tones = {
  lasts: { text: "text-primary", stroke: "stroke-primary", fill: "fill-primary", border: "border-primary" },
  both: { text: "text-primary", stroke: "stroke-primary", fill: "fill-primary", border: "border-primary" },
  fades: { text: "text-fades", stroke: "stroke-fades", fill: "fill-fades", border: "border-fades" },
  outside: { text: "text-outside", stroke: "stroke-outside", fill: "fill-outside", border: "border-outside" },
} as const;

/** What a part's box or figure says under the current lens: a twin, a count, a verdict, or "not yet". */
export function tally(volume: Volume, view: View, lens: Lens, p: Part) {
  const none = { tone: undefined, twin: undefined, more: 0, split: undefined };
  if (!view.parts.some((q) => q.id === p.id)) return { ...none, lit: false, text: "not yet" };
  if (lens === "tenx") {
    if (p.zone === "outside") return { ...none, lit: true, tone: "outside" as Tone, text: "outside" };
    const v = view.tenx.find((x) => x.id === p.id);
    if (!v) return { ...none, lit: false, text: view.tenx.length ? "either way" : "none yet" };
    const text = v.split ? v.split.join(" · ") : v.tone === "lasts" ? "enabling" : "compensating";
    return { ...none, lit: true, tone: v.tone as Tone, text, split: v.split };
  }
  if (lens !== "plates") {
    const n = view[lens].filter((e) => e.parts.some((ref) => ref === `${volume.id}/${p.id}`)).length;
    return { ...none, lit: n > 0, tone: n > 0 ? ("lasts" as Tone) : undefined, text: n ? count(n, units[lens]) : "none yet" };
  }
  // A drawn plate names its twin on the box. Ideas stay a quiet count.
  const plates = platesFor(volume, view, p.id);
  const drawnPlates = plates.filter((x) => x.status === "drawn");
  if (drawnPlates.length) {
    const more = drawnPlates.length - 1;
    return { ...none, lit: true, tone: "lasts" as Tone, text: more ? `+${count(more, "more plate", "more plates")}` : "", twin: drawnPlates[0].twin, more };
  }
  return { ...none, lit: false, text: plates.length ? count(plates.length, "idea") : "none yet" };
}

/** A verdict's words, with a split part's two halves in their own colours. */
export function Verdict({ text, split }: { text: string; split?: readonly [string, string] }) {
  if (!split) return <>{text}</>;
  return (
    <>
      <span className="text-primary">{split[0]}</span> · <span className="text-fades">{split[1]}</span>
    </>
  );
}

type Props = {
  volume: Volume;
  view: View;
  changes: Changes;
  lens: Lens;
  selected: string | null;
  onSelect: (id: string) => void;
};

/**
 * Draws any volume's parts from the data: zones hold parts, parts nest by `parent`,
 * siblings sit in `order`, and the boxes flow to fit. No part has a position of its own.
 */
export default function Machine({ volume, view, changes, lens, selected, onSelect }: Props) {
  const here = new Set(view.parts.map((p) => p.id));
  // Parts that join later keep their place as dashed outlines, so the map visibly fills in.
  const later = volume.parts.filter((p) => !here.has(p.id) && p.until === undefined);
  const drawn = [...view.parts, ...later].sort((a, b) => a.order - b.order);

  const isRoot = (p: Part) => !p.parent || !drawn.some((q) => q.id === p.parent);
  const isNew = (id: string) => changes.added.some((c) => c.kind === "parts" && c.id === id);
  const isChanged = (id: string) => changes.changed.some((c) => c.kind === "parts" && c.id === id);

  // Words for the open part's links, shown on phones where only its lines are drawn.
  const verbs = { feeds: ["feeds", "fed by"], exchanges: ["exchanges with", "exchanges with"], spans: ["tests", "tested by"] } as const;
  const linkWords = (id: string) =>
    view.links
      .filter((l) => l.from === id || l.to === id)
      .map((l) => `${linkGlyph[l.kind]} ${verbs[l.kind][l.from === id ? 0 : 1]} ${partName(volume, view, l.from === id ? l.to : l.from)}`);

  function renderPart(p: Part, depth: number) {
    const children = drawn.filter((c) => c.parent === p.id);
    const present = here.has(p.id);
    const { lit, text, twin, tone, split } = tally(volume, view, lens, p);
    const mark = isNew(p.id) ? "New" : isChanged(p.id) ? "Changed" : null;
    const open = selected === p.id;

    const button = (
      <button
        type="button"
        data-open={p.id}
        aria-expanded={open}
        aria-controls="part-panel"
        onClick={() => onSelect(p.id)}
        className={cn(
          "relative z-10 flex w-full min-w-0 border bg-background text-left transition-colors duration-(--dur-micro) hover:border-foreground",
          children.length
            ? "min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-0.5 px-3 py-2"
            : "h-full min-h-[84px] flex-col gap-1 px-3 py-3 sm:px-4",
          present ? "text-foreground" : "border-dashed text-muted-foreground",
          tone && tones[tone].border,
          open && "border-foreground bg-card",
        )}
      >
        <span className={children.length ? "font-atlas-mono text-[13px] uppercase tracking-[0.08em]" : "text-[17px] leading-tight"}>{p.name}</span>
        {p.note && <span className="text-[13px] leading-snug text-muted-foreground">{p.note}</span>}
        {twin && <span className="text-[14px] leading-snug text-primary">≈ {twin}</span>}
        {(text || mark) && (
          <span className={cn("font-atlas-mono text-xs", lit && !twin && tone ? tones[tone].text : "text-muted-foreground")}>
            {mark && <span className="mr-2 bg-primary px-1 text-primary-foreground">{mark}</span>}
            <span className="inline-block"><Verdict text={text} split={split} /></span>
          </span>
        )}
        {open && present && (
          <span className="flex flex-col font-atlas-mono text-[11px] leading-snug text-primary md:hidden">
            {linkWords(p.id).map((w) => <span key={w}>{w}</span>)}
          </span>
        )}
      </button>
    );

    if (!children.length) {
      return (
        <div key={p.id} data-part={p.id} className="min-w-0 flex-[1_1_110px]">
          {button}
        </div>
      );
    }
    return (
      <div
        key={p.id}
        data-part={p.id}
        className={cn(
          "flex min-w-0 flex-col gap-3 border p-2.5 sm:p-3",
          depth === 0 ? "flex-[4_1_420px]" : "flex-[1_1_100%]",
          present ? "border-input" : "border-dashed border-border",
        )}
      >
        {button}
        <div className="flex flex-wrap gap-2.5">{children.map((c) => renderPart(c, depth + 1))}</div>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col gap-11 pl-4 sm:pl-6">
      <LinkLines links={view.links} changes={changes} selected={selected} zones={volume.zones} />
      {volume.zones.map((z) => (
        <section
          key={z.id}
          data-zone={z.id}
          aria-labelledby={`zone-${z.id}`}
          className={cn("flex flex-col gap-3 border border-dashed p-3 sm:p-4", z.id === "outside" ? "border-outside/60 bg-outside/5" : "border-border")}
        >
          <div className="flex justify-between gap-4">
            <Label as="h2" id={`zone-${z.id}`} className={cn("relative z-10 bg-background", z.id === "outside" && "text-outside")}>{z.name}</Label>
            <Label as="span" className="relative z-10 bg-background pl-2 text-right normal-case tracking-normal">{z.note}</Label>
          </div>
          <div className="flex flex-wrap gap-6">{drawn.filter((p) => p.zone === z.id && isRoot(p)).map((p) => renderPart(p, 0))}</div>
        </section>
      ))}
    </div>
  );
}
