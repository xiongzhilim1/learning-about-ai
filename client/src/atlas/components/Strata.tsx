import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { changeSentence, count, dateLabel, type Changes, type View } from "../history";
import type { Volume } from "../types";
import Label from "./Label";

type Props = {
  volume: Volume;
  t: number;
  view: View;
  changes: Changes;
  onMove: (id: string, replace: boolean) => void;
};

/**
 * The time slider drawn as rock strata: one layer per date, newest on top. A layer is as thick
 * as what was laid down on that date. Tap a layer, drag across them, or use the arrow keys.
 */
export default function Strata({ volume, t, view, changes, onMove }: Props) {
  const { snapshots } = volume;
  const dated = snapshots[t].date !== undefined;
  const drag = useRef<"idle" | "pressed" | "moved">("idle");
  const keyed = useRef(false);
  const group = useRef<HTMLDivElement>(null);

  const laid = (id: string) =>
    [volume.parts, volume.links, volume.plates, volume.projects, volume.practices].reduce((n, list) => n + list.filter((r) => r.since === id).length, 0);
  const layers = snapshots.map((s, i) => ({ s, i, weight: Math.max(1, laid(s.id)) })).reverse();

  useEffect(() => {
    if (keyed.current) group.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
    keyed.current = false;
  }, [t]);

  function move(i: number, replace = false) {
    if (i >= 0 && i < snapshots.length && i !== t) onMove(snapshots[i].id, replace);
  }
  function onKey(e: React.KeyboardEvent) {
    const next = { ArrowUp: t + 1, ArrowRight: t + 1, ArrowDown: t - 1, ArrowLeft: t - 1, Home: 0, End: snapshots.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    keyed.current = true;
    move(next);
  }
  function onPointerMove(e: React.PointerEvent) {
    if (drag.current === "idle") return;
    const at = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-at]")?.dataset.at;
    if (at === undefined || Number(at) === t) return;
    move(Number(at), drag.current === "moved");
    drag.current = "moved";
  }

  const drawn = view.plates.filter((p) => p.status === "drawn").length;

  return (
    <section aria-labelledby="strata" className="flex h-full min-h-0 flex-col gap-3">
      <Label as="h2" id="strata">Strata · how it grew</Label>
      <div
        ref={group}
        role="radiogroup"
        aria-labelledby="strata"
        onKeyDown={onKey}
        onPointerDown={() => (drag.current = "pressed")}
        onPointerMove={onPointerMove}
        onPointerUp={() => (drag.current = "idle")}
        onPointerCancel={() => (drag.current = "idle")}
        className="flex min-h-0 flex-1 touch-none select-none flex-col gap-1.5"
      >
        {layers.map(({ s, i, weight }) => (
          <button
            key={s.id}
            type="button"
            role="radio"
            data-at={i}
            aria-checked={i === t}
            tabIndex={i === t ? 0 : -1}
            onClick={() => move(i)}
            style={{ flexGrow: weight }}
            className={cn(
              "flex min-h-14 basis-0 flex-col items-start gap-0.5 border px-3 py-2 text-left transition-colors duration-(--dur-micro)",
              i === t ? "border-primary bg-card" : i < t ? "atlas-hatch border-border hover:border-foreground" : "border-dashed border-border text-muted-foreground hover:border-foreground",
            )}
          >
            <span className={cn("font-atlas-mono text-xs", i === t ? "text-primary" : "text-muted-foreground")}>{dateLabel(s)}</span>
            {s.title && <span className="text-[14px] leading-snug">{s.title}</span>}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="text-[14px] leading-snug text-secondary-foreground">
        {!dated
          ? "The history is still to come. This is the current map, without dates."
          : t === 0
            ? "The first date on the map. Nothing comes before it to compare with."
            : changeSentence(changes, dateLabel(snapshots[t - 1]))}
      </p>
      <Label as="span" className="text-[11px] normal-case tracking-normal">
        {[count(view.parts.length, "part"), count(view.links.length, "link"), count(drawn, "plate"), count(view.plates.length - drawn, "idea")].join(" · ")}
      </Label>
    </section>
  );
}
