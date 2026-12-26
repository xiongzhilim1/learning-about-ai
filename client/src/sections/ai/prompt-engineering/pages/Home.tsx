import { Link } from "wouter";
import { courseBanner, exercises, modules, tenets } from "@/sections/ai/prompt-engineering/lib/courseData";
import { useTitle } from "@/lib/useTitle";
import { union } from "../../courseMap";
import { getSection } from "@/lib/siteConfig";
import { Label, Placeholder } from "../../components/CourseKit";
import { Banner, Button, NumberedRows, OverviewHero, SectionHead } from "../../components/Overview";

export default function Home() {
  useTitle("Prompt Engineering");
  const parts = union(modules.map((m) => m.mapParts));

  return (
    <>
      <OverviewHero
        before={<Banner {...courseBanner} />}
        n={1}
        title={getSection("ai", "prompt-engineering")!.label}
        heading="Write prompts that work, using five core techniques."
        lede="Eight modules that start with how a language model actually reads your words and then work through the five techniques that make prompts reliable, with exercises and fully worked chains of prompts you can adapt to your own work."
        parts={parts}
        actions={
          <>
            <Button href="/modules/1" solid>Start with Module 1 <span aria-hidden="true">&rarr;</span></Button>
            <Button href="/tenets">See the five techniques</Button>
          </>
        }
      />

      <section aria-labelledby="techniques" className="flex flex-col gap-4">
        <SectionHead id="techniques" title="The five core techniques" aside={<Label as="span">From The Prompt Report, Schulhoff et al., 2024</Label>} />
        <ol className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-5">
          {tenets.map((t) => (
            <li key={t.id} className="border-b border-r border-border">
              <Link href={`/tenets#tenet-${t.id}`} className="flex h-full flex-col gap-2 p-5 transition-colors hover:bg-card">
                <span className="font-atlas-serif text-2xl italic leading-none text-primary">{t.id}</span>
                <span className="text-xl leading-snug">{t.name}</span>
                <span className="text-[15px] text-secondary-foreground">{t.keyQuestion}</span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="text-[15px] text-muted-foreground">The Prompt Report calls the Chain-of-Thought family of techniques Thought Generation.</p>
      </section>

      <section aria-labelledby="modules" className="flex flex-col gap-4">
        <SectionHead
          id="modules"
          title="Eight modules"
          aside={
            <Link href="/levels" className="inline-flex min-h-11 items-center font-atlas-mono text-[13px] uppercase tracking-[0.06em] text-primary hover:underline">
              What the prompting levels mean <span aria-hidden="true">&nbsp;&rarr;</span>
            </Link>
          }
        />
        <NumberedRows
          rows={modules.map((m) => ({
            n: m.id,
            title: m.title,
            sub: m.subtitle,
            href: `/modules/${m.id}`,
            parts: m.mapParts,
            meta: (
              <>
                {m.targetLevel.replace("→", "to")} · <Placeholder>time to confirm</Placeholder>
              </>
            ),
          }))}
        />
      </section>

      <section className="flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[62ch] text-lg text-secondary-foreground">
          Practise with {exercises.length} exercises, each built around one technique, from beginner drills to advanced challenges.
        </p>
        <Button href="/exercises">Open the exercises <span aria-hidden="true">&rarr;</span></Button>
      </section>
    </>
  );
}
