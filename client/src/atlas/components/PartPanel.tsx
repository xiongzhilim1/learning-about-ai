import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";
import { dateLabel, linkGlyph, linkId, partName, platesFor, viewAt, type View } from "../history";
import type { Volume } from "../types";
import Label from "./Label";
import { tones } from "./Machine";

type Props = {
  volume: Volume;
  t: number;
  view: View;
  id: string | null;
  plateHref: (id: string) => string;
  onSelect: (id: string) => void;
  onClose: () => void;
  /** Float over the page on wide screens too, for the atlas plate, which has no room beside it. */
  float?: boolean;
};

/** Beside the map on wide screens, a sheet over its lower half on narrow ones. */
export default function PartPanel({ volume, t, view, id, plateHref, onSelect, onClose, float = false }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const panel = useRef<HTMLElement>(null);
  const mounted = useRef(false);

  useEffect(() => {
    if (panel.current) panel.current.scrollTop = 0;
    // The sheet covers the map, so focus follows it and the opened part is kept in sight above it.
    const wide = window.matchMedia("(min-width: 64rem)").matches;
    if (id && mounted.current && (float || !wide)) {
      heading.current?.focus({ preventScroll: true });
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.querySelector(`[data-open="${id}"]`)?.scrollIntoView({ block: wide ? "nearest" : "start", behavior: still ? "auto" : "smooth" });
    }
    mounted.current = true;
  }, [id]);

  if (!id) {
    if (float) return null;
    return (
      <aside id="part-panel" aria-label="Part details" className="flex flex-col gap-4 border border-border p-6 lg:sticky lg:top-6">
        <h2 className="text-2xl">Open a part</h2>
        <p className="text-secondary-foreground">You will see what it is, what to consider, and the plates that explain it.</p>
        <Label as="h3">Lines on the map</Label>
        <ul className="flex flex-col gap-1 text-[15px] text-secondary-foreground">
          <li><span className="font-atlas-mono text-primary">{linkGlyph.feeds}</span> one part feeds the next</li>
          <li><span className="font-atlas-mono text-primary">{linkGlyph.exchanges}</span> the two pass work back and forth</li>
          <li><span className="font-atlas-mono text-primary">{linkGlyph.spans}</span> dashed: an eval tests that part</li>
        </ul>
      </aside>
    );
  }

  const present = view.parts.find((p) => p.id === id);
  const part = present ?? volume.parts.findLast((p) => p.id === id)!;
  const before = t > 0 ? viewAt(volume, t - 1).parts.find((p) => p.id === id) : undefined;
  const date = (snapshot: string) => dateLabel(volume.snapshots.find((s) => s.id === snapshot)!);
  const index = (snapshot: string) => volume.snapshots.findIndex((s) => s.id === snapshot);
  const gone = part.until !== undefined && index(part.until) <= t;

  const links = view.links.filter((l) => l.from === id || l.to === id);
  const plates = present ? platesFor(volume, view, id) : [];
  const entries = (["projects", "practices"] as const).map((kind) => ({
    kind,
    title: kind === "projects" ? "Projects that touch it" : "AI in the SDLC",
    items: present ? view[kind].filter((e) => e.parts.some((ref) => ref === `${volume.id}/${id}`)) : [],
  }));

  return (
    <aside
      ref={panel}
      id="part-panel"
      aria-label="Part details"
      className={cn(
        "flex flex-col gap-5 border bg-background p-5 *:shrink-0 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-40 max-lg:max-h-[58dvh] max-lg:overflow-y-auto max-lg:overscroll-contain max-lg:border-x-0 max-lg:border-b-0 max-lg:border-primary sm:p-6",
        float ? "lg:fixed lg:inset-y-0 lg:right-0 lg:z-40 lg:w-[400px] lg:overflow-y-auto lg:overscroll-contain lg:border-y-0 lg:border-r-0 lg:border-primary" : "lg:sticky lg:top-6",
      )}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-4">
          <Label className={part.zone === "outside" ? "text-outside" : "text-primary"}>{volume.zones.find((z) => z.id === part.zone)!.name}</Label>
          <button type="button" onClick={onClose} className="-my-2 min-h-11 px-2 font-atlas-mono text-xs uppercase tracking-[0.08em] text-muted-foreground hover:text-foreground">
            Close
          </button>
        </div>
        <h2 ref={heading} tabIndex={-1} className="text-[32px] leading-tight outline-none!">{part.name}</h2>
        {!present && (
          <p className="self-start bg-muted-foreground px-2 py-1 font-atlas-mono text-xs text-background">
            {gone ? `Left the map in ${date(part.until!)}` : `Not on the map yet. It joins in ${date(volume.parts.find((p) => p.id === id)!.since)}`}
          </p>
        )}
        <p className="text-secondary-foreground">{part.what}</p>
        {present && before && before.what !== part.what && (
          <p className="border-l border-primary pl-3 text-[15px] text-muted-foreground">
            Before {date(part.since)}: {before.what}
          </p>
        )}
      </div>

      {part.groups?.map((g) => (
        <div key={g.label} className={cn("flex flex-col gap-2 border-l pl-3", g.tone ? tones[g.tone].border : "border-border")}>
          <Label as="h3" className={g.tone && tones[g.tone].text}>{g.label}</Label>
          <ul className="flex flex-col gap-1.5 text-[15px] text-secondary-foreground">
            {g.items.map((i) => (
              <li key={i.name}>
                <span className="text-foreground">{i.name}:</span> {i.note}
              </li>
            ))}
          </ul>
        </div>
      ))}
      {part.aside && <p className="text-[15px] text-secondary-foreground">{part.aside}</p>}

      <div className="flex flex-col gap-2">
        <Label as="h3">Considerations</Label>
        <ul className="flex list-disc flex-col gap-1 pl-4 text-[15px] text-secondary-foreground marker:text-primary">
          {part.considerations.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </div>

      {present && (
        <div className="flex flex-col gap-2">
          <Label as="h3">Plates</Label>
          {plates.length === 0 && <p className="text-[15px] text-muted-foreground">None at this date</p>}
          {plates.map((p) =>
            p.status === "drawn" ? (
              <Link key={p.id} href={plateHref(p.id)} className="block border border-foreground px-3.5 py-3 transition-colors hover:border-primary">
                <Label as="span" className="block text-[11px]">Plate {p.numeral}</Label>
                {p.title} <span className="text-primary">≈ {p.twin}</span>
              </Link>
            ) : (
              <div key={p.id} className="border border-dashed border-border px-3.5 py-3 text-secondary-foreground">
                <Label as="span" className="block text-[11px]">Idea · not drawn yet</Label>
                {p.title} ≈ {p.twin}
              </div>
            ),
          )}
        </div>
      )}

      {links.length > 0 && (
        <div className="flex flex-col gap-1">
          <Label as="h3">Links</Label>
          <ul>
            {links.map((l) => {
              const other = l.from === id ? l.to : l.from;
              return (
                <li key={linkId(l)}>
                  <button type="button" onClick={() => onSelect(other)} className="min-h-11 text-left text-[15px] text-secondary-foreground hover:text-primary">
                    {partName(volume, view, l.from)} <span className="font-atlas-mono text-primary">{linkGlyph[l.kind]}</span> {partName(volume, view, l.to)}
                    {l.label && <span className="font-atlas-mono text-xs text-muted-foreground"> · {l.label}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {entries.map(
        ({ kind, title, items }) =>
          items.length > 0 && (
            <div key={kind} className="flex flex-col gap-2">
              <Label as="h3">{title}</Label>
              {items.map((e) => (
                <p key={e.id} className="text-[15px] text-secondary-foreground">
                  <span className="text-foreground">{e.name}.</span> {e.what}
                </p>
              ))}
            </div>
          ),
      )}
    </aside>
  );
}
