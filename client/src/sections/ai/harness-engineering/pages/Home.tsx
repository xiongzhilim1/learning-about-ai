import { Link } from "wouter";
import { useTitle } from "@/lib/useTitle";
import { getSection } from "@/lib/siteConfig";
import { MODULES } from "@/sections/ai/harness-engineering/content/modules";
import { TENETS } from "@/sections/ai/harness-engineering/content/tenets";
import { HarnessFigure } from "@/sections/ai/harness-engineering/components/Figures";
import { union } from "../../courseMap";
import { Button, NumberedRows, OverviewHero, SectionHead } from "../../components/Overview";

const loop = MODULES.flatMap((m) => m.sections).find((s) => s.kind === "diagram" && s.figure === "loop");

export default function Home() {
  useTitle("Harness Engineering");

  return (
    <>
      <OverviewHero
        n={3}
        title={getSection("ai", "harness-engineering")!.label}
        heading="Engineering the system around the model: its loop, tools, hooks and state."
        lede="If the model is the processor, the harness is the operating system around it, and this course (seven tenets, nine modules and one running case study about a refunds agent) shows you how to engineer that system instead of debugging the model."
        parts={union(MODULES.map((m) => m.mapParts))}
        actions={
          <>
            <Button href="/mental-model" solid>Start with the Mental Model <span aria-hidden="true">&rarr;</span></Button>
            <Button href="/modules">Browse the nine modules</Button>
          </>
        }
      />

      {loop?.kind === "diagram" && <HarnessFigure id="loop" n={1} heading="One turn of the loop" alt={loop.alt} caption={loop.caption} />}

      <section aria-labelledby="tenets" className="flex flex-col gap-4">
        <SectionHead id="tenets" title="Seven tenets" />
        <ol className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {TENETS.map((t) => (
            <li key={t.id} className="border-b border-r border-border">
              <Link href={`/tenets#${t.id}`} className="flex h-full flex-col gap-2 p-5 transition-colors hover:bg-card">
                <span className="font-atlas-serif text-2xl italic leading-none text-primary">{t.number}</span>
                <span className="text-xl leading-snug">{t.title}</span>
                <span className="text-[15px] text-secondary-foreground">{t.subtitle}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="modules" className="flex flex-col gap-4">
        <SectionHead
          id="modules"
          title="Nine modules"
          aside={
            <Link href="/levels" className="inline-flex min-h-11 items-center font-atlas-mono text-[13px] uppercase tracking-[0.06em] text-primary hover:underline">
              What the harness levels mean <span aria-hidden="true">&nbsp;&rarr;</span>
            </Link>
          }
        />
        <NumberedRows
          rows={MODULES.map((m) => ({
            n: m.number,
            title: m.title,
            href: `/modules/${m.slug}`,
            parts: m.mapParts,
            meta: `${m.levelTransition.replace("→", "to")} · ${m.estimatedReadingMinutes} min`,
          }))}
        />
      </section>
    </>
  );
}
