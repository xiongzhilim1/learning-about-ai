/*
 * ModulePage: one module's lessons in a reading column, with its place on the AI map in the rail.
 */
import { useParams, Link } from "wouter";
import { modules, tenets } from "@/sections/ai/prompt-engineering/lib/courseData";
import { useTitle } from "@/lib/useTitle";
import { CheckedLine, Label, Placeholder } from "../../components/CourseKit";
import { MapRail, ModuleGrid, PrevNext, SectionList } from "../../components/ModuleRail";

const sectionLabel: Record<string, string> = { text: "Lesson", example: "Example", tip: "Tip", "exercise-preview": "Exercise preview" };

export default function ModulePage() {
  const params = useParams<{ id: string }>();
  const moduleId = parseInt(params.id || "1", 10);
  const mod = modules.find((m) => m.id === moduleId);
  useTitle(mod ? `Module ${mod.id}: ${mod.title}` : "Module not found");
  const prevMod = modules.find((m) => m.id === moduleId - 1);
  const nextMod = modules.find((m) => m.id === moduleId + 1);

  if (!mod) {
    return (
      <section className="flex flex-col gap-4">
        <h1 className="text-4xl">Module not found</h1>
        <Link href="/modules" className="text-primary underline">See all modules</Link>
      </section>
    );
  }

  const relatedTenets = tenets.filter((t) => mod.tenetIds.includes(t.id));
  const total = mod.content.length;

  return (
    <>
      <header className="flex flex-col gap-4">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-atlas-mono text-[13px] uppercase tracking-[0.06em] text-primary">
          <span>Module {mod.id} of {modules.length}</span>
          <span aria-hidden="true">·</span>
          <Link href="/levels" className="underline underline-offset-4 hover:text-foreground">Prompting level {mod.targetLevel.replace("→", "to")}</Link>
          <span aria-hidden="true">·</span>
          <span className="normal-case tracking-normal"><Placeholder>time to confirm</Placeholder></span>
        </p>
        <h1 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.05]">{mod.title}</h1>
        <p className="font-atlas-serif text-2xl italic text-secondary-foreground">{mod.subtitle}</p>
        <p className="max-w-[66ch] text-lg leading-relaxed text-secondary-foreground">{mod.description}</p>
      </header>

      <ModuleGrid
        rail={<MapRail parts={mod.mapParts} />}
        railExtra={
          <>
            {relatedTenets.length > 0 && (
              <div className="flex flex-col gap-2 border border-border p-5">
                <Label as="h2">{relatedTenets.length > 1 ? "Techniques" : "Technique"}</Label>
                <ul className="flex flex-col gap-1">
                  {relatedTenets.map((t) => (
                    <li key={t.id}>
                      <Link href={`/tenets#tenet-${t.id}`} className="flex min-h-9 items-baseline gap-2 text-lg hover:text-primary">
                        <span className="font-atlas-serif italic text-primary">{t.id}</span>
                        {t.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <SectionList titles={mod.content.map((s) => s.title)} />
          </>
        }
      >
        {mod.content.map((section, i) => (
          <section key={section.title} id={`section-${i + 1}`} aria-labelledby={`section-${i + 1}-h`} className="flex scroll-mt-6 flex-col gap-4">
            <Label as="span" className={section.type === "text" ? "" : "text-primary"}>
              {sectionLabel[section.type] ?? "Lesson"} · {i + 1} of {total}
            </Label>
            <h2 id={`section-${i + 1}-h`} className="text-[clamp(1.5rem,2.6vw,2rem)] leading-tight">{section.title}</h2>
            <div
              className={
                "max-w-[66ch] whitespace-pre-line [overflow-wrap:anywhere] text-[17px] leading-[1.8] text-secondary-foreground" +
                (section.type === "tip" ? " border-l-2 border-primary bg-card px-5 py-4" : "")
              }
            >
              {section.body}
            </div>
            {section.promptExample && (
              <div className="grid border border-border md:grid-cols-2">
                {section.promptExample.bad && (
                  <div className="flex flex-col gap-2 border-b border-border p-4 md:border-b-0 md:border-r">
                    <Label as="span" className="text-bad">Weak prompt</Label>
                    <pre className="whitespace-pre-wrap font-atlas-mono text-[13px] leading-relaxed text-secondary-foreground">{section.promptExample.bad}</pre>
                  </div>
                )}
                <div className={"flex flex-col gap-2 p-4" + (section.promptExample.bad ? "" : " md:col-span-2")}>
                  <Label as="span" className="text-good">Strong prompt</Label>
                  <pre className="whitespace-pre-wrap font-atlas-mono text-[13px] leading-relaxed text-foreground">{section.promptExample.good}</pre>
                </div>
                {section.promptExample.explanation && (
                  <p className="border-t border-border p-4 text-[15px] leading-relaxed text-secondary-foreground md:col-span-2">
                    <span className="text-foreground">Why it works: </span>
                    {section.promptExample.explanation}
                  </p>
                )}
              </div>
            )}
            {section.checked && <CheckedLine what="Claims in this section" />}
          </section>
        ))}

        <section aria-labelledby="takeaways" className="flex flex-col gap-4 border-t border-border pt-8">
          <h2 id="takeaways" className="text-[clamp(1.5rem,2.6vw,2rem)] leading-tight">Key takeaways</h2>
          <ol className="flex flex-col">
            {mod.keyTakeaways.map((t, i) => (
              <li key={t} className="grid max-w-[66ch] grid-cols-[32px_1fr] gap-x-3 border-b border-border py-3 text-[17px] leading-relaxed text-secondary-foreground">
                <span aria-hidden="true" className="font-atlas-serif text-xl italic text-primary">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
        </section>

        <PrevNext
          prev={prevMod && { href: `/modules/${prevMod.id}`, label: `Module ${prevMod.id}`, title: prevMod.title }}
          next={nextMod && { href: `/modules/${nextMod.id}`, label: `Module ${nextMod.id}`, title: nextMod.title }}
          end={{ href: "/exercises", label: "All modules done", title: "Try the exercises" }}
        />
      </ModuleGrid>
    </>
  );
}
