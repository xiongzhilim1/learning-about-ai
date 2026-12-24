import { useEffect } from "react";
import { useTitle } from "@/lib/useTitle";
import { cn } from "@/lib/utils";
import AtlasPlate from "../components/AtlasPlate";
import Label from "../components/Label";
import Machine from "../components/Machine";
import Notice from "../components/Notice";
import PartPanel from "../components/PartPanel";
import Specimens from "../components/Specimens";
import Timeline from "../components/Timeline";
import { changesAt, viewAt } from "../history";
import type { Volume } from "../types";
import { NARROW, useMedia } from "../useMedia";
import { useMapUrl, type Lens } from "../useMapUrl";

const lenses: { id: Lens; label: string; empty: string }[] = [
  { id: "plates", label: "Plates", empty: "No plates at this date." },
  { id: "projects", label: "Projects", empty: "The Projects lens has no entries yet." },
  { id: "practices", label: "AI in the SDLC", empty: "The AI in the SDLC lens has no entries yet." },
];

export default function MapPage({ volume }: { volume: Volume }) {
  useTitle(`${volume.name} map | Atlas`);
  const { t, lens, part, view: chosen, plateHref, go } = useMapUrl(volume);
  // The atlas plate needs a wide screen to be read, so phones open on the flat map unless the link says otherwise.
  const narrow = useMedia(NARROW);
  const shape = chosen ?? (narrow ? "flat" : "plate");
  const view = viewAt(volume, t);
  const changes = changesAt(volume, t);
  const current = lenses.find((l) => l.id === lens)!;

  function close() {
    document.querySelector<HTMLElement>(`[data-open="${part}"]`)?.focus({ preventScroll: true });
    go({ part: null });
  }
  const select = (id: string) => (id === part ? close() : go({ part: id }));
  useEffect(() => {
    if (!part) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <Notice text={volume.notice} />
      <section className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="flex flex-col gap-2">
          <Label className="text-primary">Vol. {volume.numeral} · {volume.name} · The machine</Label>
          <h1 className="text-[clamp(1.75rem,2.9vw,2.25rem)] leading-[1.08]">{volume.headline}</h1>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <div role="group" aria-label="View" className="flex flex-wrap">
              {(["plate", "flat"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={shape === v}
                  onClick={() => shape !== v && go({ view: v })}
                  className="-ml-px min-h-11 border border-border px-3 font-atlas-mono text-[13px] text-muted-foreground transition-colors first:ml-0 hover:text-foreground aria-pressed:border-foreground aria-pressed:text-foreground sm:px-4"
                >
                  {v === "plate" ? "Atlas plate" : "Flat map"}
                </button>
              ))}
            </div>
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
          </div>
          <p aria-live="polite" className="min-h-5 text-sm text-secondary-foreground">{view[lens].length === 0 && current.empty}</p>
        </div>
      </section>

      {shape === "plate" ? (
        <>
          <AtlasPlate volume={volume} t={t} view={view} changes={changes} lens={lens} selected={part} onSelect={select} onMove={(at, replace) => go({ at }, replace)} />
          <PartPanel float volume={volume} t={t} view={view} id={part} plateHref={plateHref} onSelect={(id) => go({ part: id })} onClose={close} />
          {part && <div className="max-lg:h-[58dvh]" />}
        </>
      ) : (
        <>
          <Timeline volume={volume} t={t} view={view} changes={changes} onMove={(at, replace) => go({ at }, replace)} />

          <p className="-mb-4 text-sm text-muted-foreground md:hidden sm:-mb-6">Lines show only for the part you open.</p>
          <div className={cn("grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]", part && "max-lg:pb-[58dvh]")}>
            <Machine volume={volume} view={view} changes={changes} lens={lens} selected={part} onSelect={select} />
            <PartPanel volume={volume} t={t} view={view} id={part} plateHref={plateHref} onSelect={(id) => go({ part: id })} onClose={close} />
          </div>
        </>
      )}

      <Specimens volume={volume} view={view} plateHref={plateHref} />
    </>
  );
}
