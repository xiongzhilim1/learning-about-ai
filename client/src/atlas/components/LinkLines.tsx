import { useLayoutEffect, useRef, useState } from "react";
import { linkId, type Changes } from "../history";
import type { PartLink, Zone } from "../types";
import { NARROW, useMedia } from "../useMedia";

type Box = { left: number; right: number; top: number; bottom: number };
const mid = (a: number, b: number) => (a + b) / 2;

/** Routes one link between two measured boxes. Rules depend on how the boxes sit, never on which parts they are. */
function route(a: Box, b: Box, spans: boolean, zoneA: Box, zoneB: Box, far: boolean): string {
  const down = a.bottom <= b.top;
  // Side by side: straight across.
  if (Math.min(a.bottom, b.bottom) > Math.max(a.top, b.top)) {
    const y = mid(Math.max(a.top, b.top), Math.min(a.bottom, b.bottom));
    return a.right <= b.left ? `M${a.right} ${y}H${b.left}` : `M${a.left} ${y}H${b.right}`;
  }
  // Zones apart: round the outside, through the gap beside the target's zone.
  if (far) {
    const y = mid(a.top, a.bottom);
    const gap = down ? zoneB.top - 16 : zoneB.bottom + 14;
    const x = b.left + (b.right - b.left) * 0.25;
    return `M${a.left} ${y}H4V${gap}H${x}V${down ? b.top : b.bottom}`;
  }
  const left = Math.max(a.left, b.left);
  const right = Math.min(a.right, b.right);
  const from = down ? a.bottom : a.top;
  const to = down ? b.top : b.bottom;
  // Stacked: straight up or down.
  if (right - left > 24) return `M${mid(left, right)} ${from}V${to}`;
  // Diagonal: turn in the gap, between zones if the link crosses one.
  const turn = zoneA === zoneB ? from + (down ? 5 : -5) : down ? zoneB.top - 14 : zoneB.bottom + 14;
  const start = a.left + (a.right - a.left) * (spans ? 0.25 : 0.5);
  return `M${start} ${from}V${turn}H${mid(b.left, b.right)}V${to}`;
}

type Props = {
  links: PartLink[];
  changes: Changes;
  selected: string | null;
  zones: readonly Zone[];
};

/** The lines between parts, measured from the boxes after layout. Hidden from screen readers: the part panel lists the same links. */
export default function LinkLines({ links, changes, selected, zones }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const [paths, setPaths] = useState<Record<string, string>>({});
  const ids = links.map(linkId).join();

  useLayoutEffect(() => {
    const el = svg.current!.parentElement!;
    function measure() {
      const origin = el.getBoundingClientRect();
      const box = (n: Element): Box => {
        const r = n.getBoundingClientRect();
        return { left: r.left - origin.left, right: r.right - origin.left, top: r.top - origin.top, bottom: r.bottom - origin.top };
      };
      const zoneBoxes = Array.from(el.querySelectorAll("[data-zone]"), (n) => ({ n, box: box(n) }));
      const next: Record<string, string> = {};
      for (const l of links) {
        const a = el.querySelector(`[data-part="${l.from}"]`);
        const b = el.querySelector(`[data-part="${l.to}"]`);
        if (!a || !b) continue;
        const za = zoneBoxes.findIndex((z) => z.n.contains(a));
        const zb = zoneBoxes.findIndex((z) => z.n.contains(b));
        next[linkId(l)] = route(box(a), box(b), l.kind === "spans", zoneBoxes[za].box, zoneBoxes[zb].box, Math.abs(za - zb) > 1);
      }
      setPaths(next);
    }
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    el.querySelectorAll("[data-part]").forEach((n) => watch.observe(n));
    return () => watch.disconnect();
    // `ids` stands in for `links`, which is a new array on every render.
  }, [ids, zones]);

  // When the boxes stack on a phone, only the open part's lines can be drawn without crossing labels.
  const narrow = useMedia(NARROW);
  const shown = narrow ? links.filter((l) => selected && (l.from === selected || l.to === selected)) : links;
  const fresh = new Set([...changes.added, ...changes.changed].filter((c) => c.kind === "links").map((c) => c.id));

  return (
    <svg ref={svg} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
      {["line", "lit"].map((id) => (
        <marker key={id} id={`arrow-${id}`} viewBox="0 0 8 8" refX="8" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M1 1L8 4L1 7" fill="none" className={id === "lit" ? "stroke-primary" : "stroke-muted-foreground"} />
        </marker>
      ))}
      {shown.map((l) => {
        const d = paths[linkId(l)];
        if (!d) return null;
        const lit = l.from === selected || l.to === selected || fresh.has(linkId(l));
        const arrow = `url(#arrow-${lit ? "lit" : "line"})`;
        return (
          <path
            key={linkId(l)}
            d={d}
            fill="none"
            strokeDasharray={l.kind === "spans" ? "3 4" : undefined}
            markerEnd={arrow}
            markerStart={l.kind === "exchanges" ? arrow : undefined}
            className={lit ? "stroke-primary" : "stroke-muted-foreground"}
          />
        );
      })}
    </svg>
  );
}
