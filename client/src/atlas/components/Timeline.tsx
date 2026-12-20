import { useRef } from "react";
import { count, dateLabel, type Changes, type View } from "../history";
import type { Volume } from "../types";
import Label from "./Label";

const kinds = { parts: "Parts", links: "Links", plates: "Plates", projects: "Projects", practices: "Practices" } as const;
const groups = [
  ["added", "Added", "+"],
  ["changed", "Changed", "~"],
  ["removed", "Removed", "−"],
] as const;

type Props = {
  volume: Volume;
  t: number;
  view: View;
  changes: Changes;
  onMove: (id: string, replace: boolean) => void;
};

export default function Timeline({ volume, t, view, changes, onMove }: Props) {
  const { snapshots } = volume;
  const now = snapshots[t];
  const dated = now.date !== undefined;
  // One drag is one step in the browser's history, however many dates it crosses.
  const drag = useRef<"idle" | "pressed" | "moved">("idle");

  const drawn = view.plates.filter((p) => p.status === "drawn").length;
  const totals = [count(view.parts.length, "part"), count(view.links.length, "link"), count(drawn, "plate"), count(view.plates.length - drawn, "idea")].join(" · ");

  return (
    <section aria-label="History of the map" className="flex flex-col gap-3 border border-border p-4 sm:px-6 sm:py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <label htmlFor="map-date">
          <Label as="span">{dated ? "Map as of · drag to go back in time" : "Map over time"}</Label>
        </label>
        <p aria-live="polite" className="font-atlas-mono text-[13px] text-primary">
          {dateLabel(now)} · {totals}
        </p>
      </div>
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
      {!dated ? (
        <p className="text-secondary-foreground">The history is still to come. This is the current map, without dates.</p>
      ) : (
        <>
          <div className="grid auto-cols-fr grid-flow-col gap-2">
            {snapshots.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={i === t}
                onClick={() => i !== t && onMove(s.id, false)}
                className="min-h-11 border border-border px-1 font-atlas-mono text-[11px] text-muted-foreground transition-colors hover:border-foreground aria-pressed:border-primary aria-pressed:text-primary"
              >
                {dateLabel(s)}
              </button>
            ))}
          </div>
          <h2 className="text-xl">{now.title}</h2>
          {t === 0 ? (
            <p className="text-[15px] text-secondary-foreground">The first date on the map. Nothing comes before it to compare with.</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-3 md:gap-6">
              {groups.map(([key, title, sign]) => (
                <div key={key} className="flex flex-col gap-1.5">
                  <Label as="h3">
                    {title} since {dateLabel(snapshots[t - 1])} · {changes[key].length}
                  </Label>
                  {changes[key].length === 0 && <p className="text-[15px] text-muted-foreground">Nothing</p>}
                  {Object.entries(kinds).map(([kind, name]) => {
                    const items = changes[key].filter((c) => c.kind === kind);
                    return (
                      items.length > 0 && (
                        <p key={kind} className="text-[15px] leading-snug text-secondary-foreground">
                          <span className="text-primary">{sign} {name}:</span> {items.map((c) => c.label).join("; ")}
                        </p>
                      )
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
