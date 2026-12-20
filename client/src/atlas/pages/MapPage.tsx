import { useEffect } from "react";
import { useTitle } from "@/lib/useTitle";
import { cn } from "@/lib/utils";
import Label from "../components/Label";
import Machine from "../components/Machine";
import Notice from "../components/Notice";
import PartPanel from "../components/PartPanel";
import PlatesByShape from "../components/PlatesByShape";
import Timeline from "../components/Timeline";
import { changesAt, viewAt } from "../history";
import type { Volume } from "../types";
import { useMapUrl, type Lens } from "../useMapUrl";

const lenses: { id: Lens; label: string; empty: string }[] = [
  { id: "plates", label: "Plates", empty: "No plates at this date." },
  { id: "projects", label: "Projects", empty: "The Projects lens has no entries yet." },
  { id: "practices", label: "AI in the SDLC", empty: "The AI in the SDLC lens has no entries yet." },
];

export default function MapPage({ volume }: { volume: Volume }) {
  useTitle(`${volume.name} map | Atlas`);
  const { t, lens, part, plateHref, go } = useMapUrl(volume);
  const view = viewAt(volume, t);
  const changes = changesAt(volume, t);
  const current = lenses.find((l) => l.id === lens)!;

  function close() {
    document.querySelector<HTMLElement>(`[data-open="${part}"]`)?.focus({ preventScroll: true });
    go({ part: null });
  }
  useEffect(() => {
    if (!part) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <Notice text={volume.notice} />
      <section className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex max-w-[720px] flex-col gap-3">
          <Label className="text-primary">Vol. {volume.numeral} · {volume.name} · The machine</Label>
          <h1 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]">{volume.headline}</h1>
          <p className="text-[17px] leading-relaxed text-secondary-foreground">
            Open any part. Each one carries the plates that explain it. Switch the lens to see which projects, and which software practices, touch which parts.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <div role="group" aria-label="Lens" className="flex flex-wrap gap-2">
            {lenses.map((l) => (
              <button
                key={l.id}
                type="button"
                aria-pressed={lens === l.id}
                onClick={() => lens !== l.id && go({ lens: l.id })}
                className="min-h-11 border border-border px-3 font-atlas-mono text-[13px] transition-colors hover:border-foreground aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground sm:px-4"
              >
                {l.label}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="min-h-5 text-sm text-secondary-foreground">{view[lens].length === 0 && current.empty}</p>
        </div>
      </section>

      <Timeline volume={volume} t={t} view={view} changes={changes} onMove={(at, replace) => go({ at }, replace)} />

      <div className={cn("grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]", part && "max-lg:pb-[58dvh]")}>
        <Machine volume={volume} view={view} changes={changes} lens={lens} selected={part} onSelect={(id) => (id === part ? close() : go({ part: id }))} />
        <PartPanel volume={volume} t={t} view={view} id={part} plateHref={plateHref} onSelect={(id) => go({ part: id })} onClose={close} />
      </div>

      <PlatesByShape view={view} plateHref={plateHref} />
    </>
  );
}
