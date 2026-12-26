import type { ReactNode } from "react";
import { Link } from "wouter";
import type { AiPartId } from "@/atlas/volumes/ai/map";
import { mapParts, mapPath } from "../courseMap";
import { CheckedLine, Label, PartChips, abs } from "./CourseKit";

const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
const say = (n: number) => words[n] ?? String(n);
const capital = (s: string) => s[0].toUpperCase() + s.slice(1);

export function Button({ href, solid, children }: { href: string; solid?: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={
        "inline-flex min-h-11 items-center gap-2.5 border px-[18px] font-atlas-mono text-sm transition-colors " +
        (solid ? "border-primary bg-primary text-primary-foreground hover:border-foreground hover:bg-foreground" : "border-input hover:border-primary")
      }
    >
      {children}
    </Link>
  );
}

/** "This course on the AI map": the parts a course covers, each linking to the map. */
export function MapBox({ parts, title = "This course on the AI map" }: { parts: AiPartId[]; title?: string }) {
  return (
    <aside aria-label={title} className="atlas-grid flex flex-col gap-4 border border-border p-5 sm:p-6">
      <Label as="h2" className="text-primary">{title}</Label>
      <p className="text-secondary-foreground">
        {capital(say(parts.length))} of the {say(mapParts.length)} parts. Each page links to its own.
      </p>
      <PartChips ids={parts} />
      <Link href={abs(mapPath)} className="inline-flex min-h-11 items-center self-start text-primary hover:underline">
        Open the AI map <span aria-hidden="true">&nbsp;&rarr;</span>
      </Link>
    </aside>
  );
}

/** The top of every course overview: course number, heading, lede, dated line and actions, with the map box beside it. */
export function OverviewHero({ n, title, heading, lede, actions, parts, before }: { n: number; title: string; heading: string; lede: string; actions: ReactNode; parts: AiPartId[]; before?: ReactNode }) {
  return (
    <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start lg:gap-12">
      <div className="flex flex-col gap-5">
        {before}
        <Label className="text-[13px] text-primary">Course {n} of 3 · {title}</Label>
        <h1 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.05]">{heading}</h1>
        <p className="max-w-[62ch] text-lg leading-relaxed text-secondary-foreground sm:text-xl">{lede}</p>
        <CheckedLine note="model names give way to plain sizes where possible" />
        <div className="flex flex-wrap gap-3 pt-1">{actions}</div>
      </div>
      <MapBox parts={parts} />
    </section>
  );
}

export type Row = { n: number; title: string; sub?: string; meta?: ReactNode; href: string; parts?: AiPartId[] };

/** Numbered rows like the map's legend: number, title and note, meta, then map chips. */
export function NumberedRows({ rows }: { rows: Row[] }) {
  return (
    <ol className="border-t border-border">
      {rows.map((r) => (
        <li key={r.href} className="grid gap-x-6 gap-y-3 border-b border-border py-5 sm:grid-cols-[64px_minmax(0,1fr)] lg:grid-cols-[64px_minmax(0,1.3fr)_minmax(0,0.7fr)_minmax(0,1.2fr)] lg:items-center">
          <span aria-hidden="true" className="font-atlas-serif text-3xl italic leading-none text-primary">{String(r.n).padStart(2, "0")}</span>
          <div className="flex flex-col gap-0.5">
            <Link href={r.href} className="text-xl leading-snug hover:text-primary">
              <span className="sr-only">{r.n}. </span>
              {r.title}
            </Link>
            {r.sub && <span className="text-secondary-foreground">{r.sub}</span>}
          </div>
          {r.meta ? <div className="font-atlas-mono text-[13px] text-secondary-foreground sm:col-start-2 lg:col-start-auto">{r.meta}</div> : <span className="hidden lg:block" />}
          {r.parts && r.parts.length > 0 ? <PartChips ids={r.parts} className="sm:col-start-2 lg:col-start-auto" /> : <span className="hidden lg:block" />}
        </li>
      ))}
    </ol>
  );
}

/** A section heading with an optional note or link on the right, as in the mockups. */
export function SectionHead({ id, title, aside }: { id: string; title: string; aside?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-3">
      <h2 id={id} className="text-[clamp(1.6rem,3vw,2.25rem)] leading-tight">{title}</h2>
      {aside}
    </div>
  );
}

/** Reserved for a short banner line on the prompt engineering overview. Its wording comes separately. */
export function Banner({ line, why, sources }: { line: string; why: string[]; sources: { label: string; by: string; href: string }[] }) {
  return (
    <aside aria-label="How prompting is changing" className="flex flex-col gap-2 border-l-2 border-primary bg-card px-5 py-4">
      <Label as="span" className="text-primary">2026</Label>
      <p className="max-w-[62ch] font-atlas-serif text-lg leading-snug text-foreground md:text-xl">{line}</p>
      <details className="group">
        <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-atlas-mono text-[13px] uppercase tracking-[0.06em] text-primary hover:underline [&::-webkit-details-marker]:hidden">
          Why <span aria-hidden="true" className="transition-transform group-open:rotate-90 motion-reduce:transition-none">&rarr;</span>
        </summary>
        <div className="flex max-w-[62ch] flex-col gap-3 pb-1 pt-1 text-secondary-foreground">
          {why.map((p) => <p key={p}>{p}</p>)}
          <ol className="flex flex-col gap-2">
            {sources.map((s, i) => (
              <li key={s.href} className="flex gap-3">
                <span className="font-atlas-mono text-[13px] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <a href={s.href} target="_blank" rel="noreferrer" className="text-foreground underline decoration-input underline-offset-4 hover:decoration-primary">{s.label}</a>
                  <span className="text-muted-foreground"> · {s.by}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </details>
    </aside>
  );
}
