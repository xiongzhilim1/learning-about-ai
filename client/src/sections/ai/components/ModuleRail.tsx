import type { ReactNode } from "react";
import { Link } from "wouter";
import MiniMachine from "@/atlas/components/MiniMachine";
import { platesFor, viewAt } from "@/atlas/history";
import { ai } from "@/atlas/volumes/ai";
import type { AiPartId } from "@/atlas/volumes/ai/map";
import { mapPart, partHref } from "../courseMap";
import { Label, abs } from "./CourseKit";

const now = viewAt(ai, ai.snapshots.length - 1);

/** "On the AI map": a small copy of the map with this module's parts filled in, each part's note and its twin from the plates. */
export function MapRail({ parts }: { parts: AiPartId[] }) {
  const first = mapPart(parts[0]);
  return (
    <aside aria-label="This module on the AI map" className="atlas-grid flex flex-col gap-4 border border-border p-5">
      <Label as="h2" className="text-primary">On the AI map</Label>
      <MiniMachine volume={ai} view={now} lit={new Set(parts)} />
      <ul className="flex flex-col">
        {parts.map((id) => {
          const p = mapPart(id);
          const twins = platesFor(ai, now, id).map((plate) => plate.twin);
          return (
            <li key={id} className="grid grid-cols-[28px_1fr] gap-x-2 border-b border-border py-3 last:border-b-0">
              <span className="font-atlas-serif text-xl italic leading-tight text-primary">{p.n}</span>
              <span className="flex flex-col gap-0.5">
                <span className="text-lg leading-tight">{p.name}</span>
                {p.note && <span className="text-sm text-muted-foreground">{p.note}</span>}
                {twins.length > 0 && (
                  <span className="text-sm text-secondary-foreground">
                    twin: <span className="font-atlas-serif italic text-primary">{twins.join(", ")}</span>
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
      <Link href={abs(partHref(first.id))} className="inline-flex min-h-11 items-center self-start text-primary hover:underline">
        Open {first.name} on the map <span aria-hidden="true">&nbsp;&rarr;</span>
      </Link>
    </aside>
  );
}

/** The module's own list of sections, with in-page links. */
export function SectionList({ titles }: { titles: string[] }) {
  return (
    <nav aria-label="In this module" className="flex flex-col gap-3 border border-border p-5">
      <Label as="h2">In this module</Label>
      <ol className="flex flex-col">
        {titles.map((t, i) => (
          <li key={t}>
            <a href={`#section-${i + 1}`} className="flex min-h-9 items-baseline gap-2 py-1 text-[15px] text-secondary-foreground hover:text-foreground">
              <span className="font-atlas-mono text-xs text-muted-foreground">{i + 1}.</span>
              {t}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Reading column plus rail. On phones the map box comes first and the rest of the rail is left out. */
export function ModuleGrid({ rail, railExtra, children }: { rail: ReactNode; railExtra?: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
      {/* Rail first in the DOM so focus order matches the phone layout, where it sits on top. */}
      <div className="flex flex-col gap-4 lg:col-start-2 lg:row-start-1 lg:self-start">
        {rail}
        {railExtra && <div className="hidden flex-col gap-4 lg:flex">{railExtra}</div>}
      </div>
      <div className="flex min-w-0 flex-col gap-12 lg:col-start-1 lg:row-start-1">{children}</div>
    </div>
  );
}

/** Previous and next module at the end of every module. */
export function PrevNext({ prev, next, end }: { prev?: { href: string; label: string; title: string }; next?: { href: string; label: string; title: string }; end: { href: string; label: string; title: string } }) {
  const after = next ?? end;
  return (
    <nav aria-label="More modules" className="grid gap-3 sm:grid-cols-2">
      {prev ? (
        <Link href={prev.href} className="flex flex-col gap-1 border border-border p-5 transition-colors hover:border-primary">
          <Label as="span"><span aria-hidden="true">&larr; </span>{prev.label}</Label>
          <span className="text-lg leading-snug">{prev.title}</span>
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
      <Link href={after.href} className="flex flex-col gap-1 border border-border p-5 text-right transition-colors hover:border-primary">
        <Label as="span">{after.label}<span aria-hidden="true"> &rarr;</span></Label>
        <span className="text-lg leading-snug">{after.title}</span>
      </Link>
    </nav>
  );
}
