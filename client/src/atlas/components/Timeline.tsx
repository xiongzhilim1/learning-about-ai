import { useRef } from "react";
import { changeSentence, count, dateLabel, type Changes, type View } from "../history";
import type { Volume } from "../types";
import Label from "./Label";

const kinds = { parts: "Parts", links: "Links", plates: "Plates", projects: "Projects", practices: "Practices" } as const;
const groups = [
  ["added", "+"],
  ["changed", "~"],
  ["removed", "−"],
] as const;

type Props = {
  volume: Volume;
  t: number;
  view: View;
  changes: Changes;
  onMove: (id: string, replace: boolean) => void;
};

/** A slim strip: the rail with its dates, the totals, and one sentence on what changed. */
export default function Timeline({ volume, t, view, changes, onMove }: Props) {
  const { snapshots } = volume;
  const now = snapshots[t];
  const dated = now.date !== undefined;
  // One drag is one step in the browser's history, however many dates it crosses.
  const drag = useRef<"idle" | "pressed" | "moved">("idle");

  const drawn = view.plates.filter((p) => p.status === "drawn").length;
  const totals = [count(view.parts.length, "part"), count(view.links.length, "link"), count(drawn, "plate"), count(view.plates.length - drawn, "idea")];
  const total = changes.added.length + changes.changed.length + changes.removed.length;

  return (
    <section aria-label="History of the map" className="flex flex-col gap-2 border border-border px-4 py-3 sm:px-6">
      <div className="grid items-center gap-x-6 gap-y-1 md:grid-cols-[auto_minmax(0,1fr)_auto]">
        <label htmlFor="map-date" className="flex items-baseline gap-3 md:flex-col md:gap-0">
          <Label as="span">Map as of</Label>
          <span aria-live="polite" className="font-atlas-mono text-[13px] text-primary">{dateLabel(now)}</span>
        </label>
        <div className="flex min-w-0 flex-col">
          <input
            id="map-date"
            className="atlas-range"
            type="range"
            min={0}
            max={Math.max(1, snapshots.length - 1)}
            step={1}
            value={dated ? t : 1}
            disabled={!dated}
            aria-valuetext={dateLabel(now)}
            onPointerDown={() => (drag.current = "pressed")}
            onPointerUp={() => (drag.current = "idle")}
            onPointerCancel={() => (drag.current = "idle")}
            onChange={(e) => {
              onMove(snapshots[Number(e.target.value)].id, drag.current === "moved");
              if (drag.current === "pressed") drag.current = "moved";
            }}
          />
          {dated && (
            <div className="-mt-1 flex justify-between">
              {snapshots.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={i === t}
                  onClick={() => i !== t && onMove(s.id, false)}
                  className="min-h-8 min-w-11 px-0.5 font-atlas-mono text-[11px] text-muted-foreground first:text-left last:text-right hover:text-foreground aria-pressed:text-primary"
                >
                  {dateLabel(s).split(" ")[0]}
                  <span className="sr-only"> {dateLabel(s).split(" ")[1]}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <p className="font-atlas-mono text-[11px] leading-snug text-muted-foreground md:text-right">
          {totals.slice(0, 2).join(" · ")}
          <br className="max-md:hidden" />
          <span className="md:hidden"> · </span>
          {totals.slice(2).join(" · ")}
        </p>
      </div>
      {!dated ? (
        <p className="text-[15px] text-secondary-foreground">The history is still to come. This is the current map, without dates.</p>
      ) : (
        <div className="flex flex-col gap-1">
          <p className="text-[15px] text-secondary-foreground">
            <span className="text-foreground">{now.title}.</span>{" "}
            {t === 0 ? "The first date on the map. Nothing comes before it to compare with." : changeSentence(changes, dateLabel(snapshots[t - 1]))}
          </p>
          {total > 3 && (
            <details className="text-[15px] text-secondary-foreground">
              <summary className="min-h-8 cursor-pointer font-atlas-mono text-xs uppercase tracking-[0.08em] text-muted-foreground hover:text-foreground">
                All {total} changes
              </summary>
              <div className="flex flex-col gap-1 pt-1">
                {groups.map(([key, sign]) =>
                  Object.entries(kinds).map(([kind, name]) => {
                    const items = changes[key].filter((c) => c.kind === kind);
                    return (
                      items.length > 0 && (
                        <p key={key + kind} className="leading-snug">
                          <span className="text-primary">{sign} {name}:</span> {items.map((c) => c.label).join("; ")}
                        </p>
                      )
                    );
                  }),
                )}
              </div>
            </details>
          )}
        </div>
      )}
    </section>
  );
}
