import { Link } from "wouter";
import { useTitle } from "@/lib/useTitle";
import { getSection } from "@/lib/siteConfig";
import { coursePages } from "@/sections/ai/context-engineering/lib/data";
import { ApproachesFigure } from "@/sections/ai/context-engineering/components/Figures";
import { union } from "../../courseMap";
import { Button, NumberedRows, OverviewHero, SectionHead } from "../../components/Overview";

export default function Home() {
  useTitle("Context Engineering");

  return (
    <>
      <OverviewHero
        n={2}
        title={getSection("ai", "context-engineering")!.label}
        heading="The craft of curating what a model sees on each turn."
        lede="Context engineering is the craft of choosing, ordering and budgeting everything a model sees on a single turn, and it sits between prompting (one message) and harness engineering (many turns, run as a system)."
        parts={union(coursePages.map((p) => p.mapParts))}
        actions={
          <>
            <Button href="/mental-model" solid>Start with the Mental Model <span aria-hidden="true">&rarr;</span></Button>
            <Button href="/approaches">See the six approaches</Button>
          </>
        }
      />

      <section aria-label="The six approaches" className="flex flex-col gap-4">
        <ApproachesFigure />
        <p className="text-[15px] text-muted-foreground">
          The approaches are architectures, and the twelve tenets are the physics all of them obey.{" "}
          <Link href="/tenets" className="text-primary hover:underline">Read the tenets</Link>
        </p>
      </section>

      <section aria-labelledby="pages" className="flex flex-col gap-4">
        <SectionHead id="pages" title="The course, page by page" />
        <NumberedRows
          rows={coursePages.map((p, i) => ({
            n: i + 1,
            title: p.title,
            sub: p.note,
            href: `/${p.slug}`,
            parts: p.mapParts,
          }))}
        />
      </section>
    </>
  );
}
