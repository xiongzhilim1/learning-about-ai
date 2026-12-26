import type { ReactNode } from "react";
import { Link } from "wouter";
import Label from "@/atlas/components/Label";
import type { AiPartId } from "@/atlas/volumes/ai/map";
import { cn } from "@/lib/utils";
import { mapPart, partHref } from "../courseMap";

/** Course pages sit under nested router bases; "~" makes a link leave them and start from the site root. */
export const abs = (path: string) => `~${path}`;

/** Text the owner still has to supply. Shown in brackets with a dotted underline so it is never mistaken for a fact. */
export function Placeholder({ children }: { children: ReactNode }) {
  return <span className="border-b border-dotted border-muted-foreground text-muted-foreground">[{children}]</span>;
}

/** "Facts last checked <date>". Hidden until the owner supplies a date (2026-12-26). */
export function CheckedLine({ what = "Facts", date, note, className }: { what?: string; date?: string; note?: string; className?: string }) {
  if (!date) return null;
  return (
    <p className={cn("font-atlas-mono text-xs tracking-[0.04em] text-muted-foreground", className)}>
      {what} last checked {date}
      {note && <> · {note}</>}
    </p>
  );
}

/** One part of the AI map, with the map's own number, linking to that part on the map. */
export function PartChip({ id }: { id: AiPartId }) {
  const p = mapPart(id);
  const className = "inline-flex min-h-11 sm:min-h-8 items-center gap-2 border border-border px-2.5 text-sm text-foreground transition-colors hover:border-primary";
  return (
    <Link href={abs(partHref(id))} className={className}>
      <span className="font-atlas-serif italic text-primary">{p.n}</span>
      {p.name}
    </Link>
  );
}

export function PartChips({ ids, className }: { ids: readonly AiPartId[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {ids.map((id) => (
        <li key={id}>
          <PartChip id={id} />
        </li>
      ))}
    </ul>
  );
}

/** Atlas / Courses / ... with the last step as the current page. Hrefs are absolute paths. */
export function Crumbs({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2.5 font-atlas-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
        {trail.map((step, i) => (
          <li key={step.label} className="flex items-center gap-2.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {step.href ? (
              <Link href={abs(step.href)} className="inline-flex min-h-11 items-center hover:text-foreground">{step.label}</Link>
            ) : (
              <span aria-current="page" className="inline-flex min-h-11 items-center text-foreground">{step.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export { Label };
