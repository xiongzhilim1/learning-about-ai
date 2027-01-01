import { PageHeader, TenetChip, WithCode } from "@/sections/ai/harness-engineering/components/Pieces";
import { Button } from "@/components/ui/button";
import { MODULES, Section } from "@/sections/ai/harness-engineering/content/modules";
import { SOURCES_BY_ID } from "@/sections/ai/harness-engineering/content/sources";
import { useTitle } from "@/lib/useTitle";
import { HarnessFigure } from "@/sections/ai/harness-engineering/components/Figures";
import {
  AlertTriangle,
  Bot,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronRight,
  Database,
  HelpCircle,
  Info,
  Lightbulb,
  Microscope,
  ScrollText,
  Shield,
  Target,
  User as UserIcon,
  Wrench,
} from "lucide-react";
import { Link, useParams } from "wouter";
import { useState } from "react";
import { Label } from "../../components/CourseKit";
import { MapRail, ModuleGrid, PrevNext, SectionList } from "../../components/ModuleRail";

export default function ModuleDetail() {
  useTitle("Module Detail | Harness Engineering");

  const { slug } = useParams<{ slug: string }>();
  const moduleIndex = MODULES.findIndex((m) => m.slug === slug);
  const m = MODULES[moduleIndex];
  const [completedSlugs, setCompletedSlugs] = useState<Set<string>>(new Set());

  if (!m) {
    return (
      <>
        <div className="container py-10">
          <PageHeader title="Module not found" description="That module slug doesn't exist." />
          <Link href="/modules">
            <Button variant="outline" className="bg-card">
              Back to modules
            </Button>
          </Link>
        </div>
      </>
    );
  }

  const done = completedSlugs.has(m.slug);
  const prev = MODULES[moduleIndex - 1];
  const next = MODULES[moduleIndex + 1];

  const toggleComplete = (slug: string) => {
    setCompletedSlugs((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  const headed = m.sections.map((s, i) => ({ s, i, title: sectionTitle(s) })).filter((x) => x.title);

  return (
    <>
      <header className="flex flex-col gap-4">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-atlas-mono text-[13px] uppercase tracking-[0.06em] text-primary">
          <span>Module {m.number} of {MODULES.length}</span>
          <span aria-hidden="true">·</span>
          <Link href="/levels" className="underline underline-offset-4 hover:text-foreground">Harness level {m.levelTransition.replace("→", "to")}</Link>
          <span aria-hidden="true">·</span>
          <span>{m.estimatedReadingMinutes} min read</span>
        </p>
        <h1 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.05]">{m.title}</h1>
        <p className="max-w-[66ch] text-lg leading-relaxed text-secondary-foreground">{m.summary}</p>
        <div className="flex flex-wrap gap-1.5">
          {m.tenetIds.map((id) => (
            <TenetChip key={id} tenetId={id} />
          ))}
        </div>
      </header>

      <ModuleGrid
        rail={<MapRail parts={m.mapParts} />}
        railExtra={headed.length > 0 && <SectionList titles={headed.map((x) => x.title!)} />}
      >
        {/* RefundCo case-study context */}
        <div
          className=" border border-border bg-card"
          style={{ borderColor: "color-mix(in oklab, var(--primary) 25%, transparent)", background: "color-mix(in oklab, var(--primary) 8%, transparent)" }}
        >
          <div
            className="px-4 py-3 border-b border-border"
            style={{ background: "color-mix(in oklab, var(--primary) 8%, transparent)" }}
          >
            <span
              className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1.5"
              style={{ color: "var(--primary)" }}
            >
              <Microscope className="w-3.5 h-3.5" />
              REFUNDCO · CASE STUDY CONTEXT
            </span>
          </div>
          <div className="px-4 py-3">
            <p
              className="text-sm text-foreground/85 leading-relaxed"
              style={{ fontFamily: "inherit" }}
            >
              {m.caseStudyContext}
            </p>
          </div>
        </div>

        {/* Learning outcomes */}
        <div className=" border border-border bg-card">
          <div className="px-4 py-3 border-b border-border">
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5" style={{ color: "var(--primary)" }} />
              LEARNING OUTCOMES
            </span>
          </div>
          <ul className="px-4 py-3 space-y-2.5">
            {m.learningOutcomes.map((o, i) => (
              <li key={i} className="flex gap-2.5 text-sm">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--primary)" }} />
                <span
                  className="text-foreground/85"
                  style={{ fontFamily: "inherit" }}
                >
                  {o}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <article className="flex flex-col gap-8">
          {m.sections.map((s, i) => {
            const at = headed.findIndex((x) => x.i === i);
            return (
              <div key={i} id={at >= 0 ? `section-${at + 1}` : undefined} className="scroll-mt-6">
                <SectionRenderer section={s} />
              </div>
            );
          })}
        </article>

        <section aria-labelledby="coach" className="flex flex-col gap-4">
          <h2 id="coach" className="text-[clamp(1.5rem,2.6vw,2rem)] leading-tight">Coach's tips</h2>
          <ul className="flex flex-col gap-3">
            {m.coachTips.map((tip, i) => {
              const pattern = tip.startsWith("A common pattern: ");
              return (
                <li key={i} className={"flex max-w-[66ch] flex-col gap-1.5 text-[17px] leading-relaxed text-secondary-foreground" + (pattern ? " border-l-2 border-primary bg-card px-5 py-4" : " border-b border-border pb-3")}>
                  {pattern && <Label as="span" className="text-primary">A common pattern</Label>}
                  {pattern ? tip.slice("A common pattern: ".length).replace(/^./, (c) => c.toUpperCase()) : <WithCode text={tip} />}
                </li>
              );
            })}
          </ul>
        </section>

        {/* Further reading (annotated) */}
        <div className="border border-border bg-card">
          <div className="px-4 py-3 border-b border-border">
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              FURTHER READING
            </span>
          </div>
          <ul className="px-4 py-3 space-y-4 text-sm">
            {m.furtherReading.map((r, i) => {
              // Resolve sourceId-based references against the catalog;
              // fall back to inline source/url for legacy entries.
              let href = "";
              let title = "";
              let author = "";
              if ("sourceId" in r) {
                const s = SOURCES_BY_ID[r.sourceId];
                if (!s) return null;
                href = s.url;
                title = s.title;
                author = s.author;
              } else {
                href = r.url;
                title = r.source;
              }
              return (
                <li key={i}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="block group hover:bg-muted/30 -mx-2 px-2 py-2 transition-colors"
                  >
                    <div className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 flex-shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform" style={{ color: "var(--primary)" }} />
                      <div className="min-w-0">
                        <div
                          className="font-medium text-foreground/95 group-hover:text-good transition-colors"
                          style={{ fontFamily: "inherit" }}
                        >
                          {title}
                        </div>
                        {author && (
                          <div className="text-[11px] uppercase tracking-wider text-muted-foreground/80 mt-0.5">
                            {author}
                          </div>
                        )}
                        {r.section && (
                          <div className="text-xs text-muted-foreground mt-1.5">{r.section}</div>
                        )}
                        {r.note && (
                          <div
                            className="text-xs text-foreground/75 mt-1.5 leading-relaxed border-l-2 pl-2"
                            style={{ borderColor: "color-mix(in oklab, var(--primary) 25%, transparent)" }}
                          >
                            {r.note}
                          </div>
                        )}
                      </div>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Mark complete + nav */}
        <div className="border border-border bg-card p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div>
            <div className="font-medium" style={{ fontFamily: "inherit" }}>
              Finished this module?
            </div>
            <div
              className="text-sm text-muted-foreground"
              style={{ fontFamily: "inherit" }}
            >
              Mark as read to keep your place in the series.
            </div>
          </div>
          <Button
            variant={done ? "outline" : "default"}
            className={done ? "bg-card" : ""}
            onClick={() => toggleComplete(m.slug)}
          >
            {done ? (
              <>
                <CheckCircle2 className="w-4 h-4 mr-1.5 text-good" />
                Marked complete · click to undo
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 mr-1.5" />
                Mark complete
              </>
            )}
          </Button>
        </div>

        <PrevNext
          prev={prev && { href: `/modules/${prev.slug}`, label: `Module ${prev.number}`, title: prev.title }}
          next={next && { href: `/modules/${next.slug}`, label: `Module ${next.number}`, title: next.title }}
          end={{ href: "/exercises", label: "All modules done", title: "Hands-on exercises" }}
        />
      </ModuleGrid>
    </>
  );
}

/** The heading a section shows, if it has one, for the module's section list. */
function sectionTitle(s: Section): string | undefined {
  if ("heading" in s && s.heading) return s.heading;
  if (s.kind === "naive-vs-engineered") return "Naive against engineered";
  if (s.kind === "self-check") return "Self-check";
  return undefined;
}

// =============================================================================
// SECTION RENDERER
// =============================================================================

const ACTOR_META: Record<
  "user" | "llm" | "tool" | "hook" | "state",
  { icon: React.ComponentType<{ className?: string }>; color: string; label: string }
> = {
  user: { icon: UserIcon, color: "text-secondary-foreground", label: "USER" },
  llm: { icon: Brain, color: "text-secondary-foreground", label: "LLM" },
  tool: { icon: Wrench, color: "text-secondary-foreground", label: "TOOL" },
  hook: { icon: Shield, color: "text-primary", label: "HOOK" },
  state: { icon: Database, color: "text-good", label: "STATE" },
};

function SectionRenderer({ section }: { section: Section }) {
  if (section.kind === "prose") {
    return (
      <section>
        {section.heading && (
          <h2
            className="text-2xl tracking-tight mb-3"
            style={{ fontFamily: "inherit" }}
          >
            {section.heading}
          </h2>
        )}
        <p
          className="text-foreground/85 leading-relaxed"
          style={{ fontFamily: "inherit" }}
        >
          <WithCode text={section.body} />
        </p>
      </section>
    );
  }
  if (section.kind === "code") {
    return (
      <section className=" border border-border bg-card">
        <div className="px-4 py-3 border-b border-border">
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{section.heading || "code"}</span>
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground ml-2">{section.lang}</span>
        </div>
        <div className="px-4 py-3 p-0">
          <pre className="bg-muted/50 p-4 text-xs font-mono overflow-x-auto leading-relaxed whitespace-pre-wrap">
            <code>{section.code}</code>
          </pre>
          {section.caption && (
            <div className="px-4 py-2.5 border-t border-border text-xs text-muted-foreground italic">
              {section.caption}
            </div>
          )}
        </div>
      </section>
    );
  }
  if (section.kind === "callout") {
    const tones = {
      tip: {
        icon: Lightbulb,
        border: "border-good/40",
        bg: "bg-good/10",
        text: "text-good",
      },
      warn: {
        icon: AlertTriangle,
        border: "border-primary/40",
        bg: "bg-primary/10",
        text: "text-primary",
      },
      insight: {
        icon: Info,
        border: "border-good/40",
        bg: "bg-good/10",
        text: "text-good",
      },
    };
    const t = tones[section.tone];
    const Icon = t.icon;
    return (
      <section className={` border p-4 ${t.border} ${t.bg}`}>
        <div className="flex gap-3">
          <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${t.text}`} />
          <div>
            <div
              className={`font-semibold mb-1 ${t.text}`}
              style={{ fontFamily: "inherit" }}
            >
              {section.heading}
            </div>
            <p
              className="text-sm text-foreground/85 leading-relaxed"
              style={{ fontFamily: "inherit" }}
            >
              <WithCode text={section.body} />
            </p>
          </div>
        </div>
      </section>
    );
  }
  if (section.kind === "naive-vs-engineered") {
    return (
      <section className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-2 gap-4">
        <div className=" border border-border bg-card border-destructive/30">
          <div className="px-4 py-3 border-b border-border bg-destructive/10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1.5 text-destructive">
              <AlertTriangle className="w-3.5 h-3.5" />
              NAIVE HARNESS
            </span>
          </div>
          <div className="px-4 py-3 p-0">
            <pre className="bg-muted/50 p-4 text-xs font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed">
              <code>{section.naive.code}</code>
            </pre>
            <div className="p-4 border-t border-border text-sm text-foreground/85">
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">PROBLEM</span>
              <p className="mt-1" style={{ fontFamily: "inherit" }}>
                {section.naive.problem}
              </p>
            </div>
          </div>
        </div>
        <div className=" border border-border bg-card border-good/40">
          <div className="px-4 py-3 border-b border-border bg-good/10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1.5 text-good">
              <CheckCircle2 className="w-3.5 h-3.5" />
              ENGINEERED HARNESS
            </span>
          </div>
          <div className="px-4 py-3 p-0">
            <pre className="bg-muted/50 p-4 text-xs font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed">
              <code>{section.engineered.code}</code>
            </pre>
            <div className="p-4 border-t border-border text-sm text-foreground/85">
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">BENEFIT</span>
              <p className="mt-1" style={{ fontFamily: "inherit" }}>
                {section.engineered.benefit}
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }
  if (section.kind === "when-this-hurts") {
    return (
      <section className=" border border-border bg-card">
        <div className="px-4 py-3 border-b border-border bg-primary/10">
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1.5 text-primary">
            <AlertTriangle className="w-3.5 h-3.5" />
            WHEN THIS HURTS
          </span>
        </div>
        <div className="px-4 py-3 space-y-4">
          {section.items.map((item, i) => (
            <div key={i} className="grid md:grid-cols-12 gap-3 text-sm">
              <div className="md:col-span-5">
                <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">SIGNAL</div>
                <div className="text-foreground/90" style={{ fontFamily: "inherit" }}>
                  {item.signal}
                </div>
              </div>
              <div className="md:col-span-7">
                <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">LIKELY CAUSE</div>
                <div className="text-foreground/80" style={{ fontFamily: "inherit" }}>
                  {item.cause}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // ── New section kinds ────────────────────────────────────────────────────
  if (section.kind === "diagram") {
    // Each module has at most one figure, so it is Fig. 1 of its module.
    return <HarnessFigure id={section.figure} n={1} heading={section.heading} alt={section.alt} caption={section.caption} />;
  }

  if (section.kind === "worked-trace") {
    return (
      <section className=" border border-border bg-card border-border">
        <div className="px-4 py-3 border-b border-border bg-card">
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1.5 text-secondary-foreground">
            <Bot className="w-3.5 h-3.5" />
            WORKED TRACE · {section.heading.toUpperCase()}
          </span>
        </div>
        <div className="px-4 py-3">
          <p
            className="text-sm text-foreground/85 leading-relaxed mb-4 italic"
            style={{ fontFamily: "inherit" }}
          >
            {section.scenario}
          </p>
          <ol className="space-y-3">
            {section.turns.map((turn, i) => {
              const meta = ACTOR_META[turn.actor];
              const Icon = meta.icon;
              return (
                <li key={i} className="flex gap-3 text-sm">
                  <div className="flex-shrink-0 w-16 pt-0.5">
                    <span
                      className={`text-[10px] font-mono uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1 ${meta.color}`}
                    >
                      <Icon className="w-3 h-3" />
                      {meta.label}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-foreground/95">{turn.label}</div>
                    <div
                      className="text-foreground/75 mt-0.5 leading-relaxed"
                      style={{ fontFamily: "inherit" }}
                    >
                      <WithCode text={turn.detail} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-5 pt-4 border-t border-border">
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground text-secondary-foreground mb-1">TAKEAWAY</div>
            <p
              className="text-sm text-foreground/90 leading-relaxed"
              style={{ fontFamily: "inherit" }}
            >
              {section.takeaway}
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (section.kind === "objection") {
    return (
      <section className=" border border-border bg-card p-4">
        <div className="flex gap-3">
          <HelpCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-secondary-foreground" />
          <div className="min-w-0">
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground text-secondary-foreground mb-1">COMMON OBJECTION</div>
            <p
              className="text-sm font-medium text-foreground/95 mb-2 leading-relaxed"
              style={{ fontFamily: "inherit" }}
            >
              "{section.question}"
            </p>
            <p
              className="text-sm text-foreground/85 leading-relaxed"
              style={{ fontFamily: "inherit" }}
            >
              {section.response}
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (section.kind === "anatomy") {
    return (
      <section className=" border border-border bg-card border-bad/40">
        <div className="px-4 py-3 border-b border-border bg-bad/10">
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1.5 text-bad">
            <ScrollText className="w-3.5 h-3.5" />
            ANATOMY OF A FAILURE · {section.heading.toUpperCase()}
          </span>
        </div>
        <div className="px-4 py-3 space-y-3 text-sm">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">FAILURE</div>
            <p className="text-foreground/85 leading-relaxed" style={{ fontFamily: "inherit" }}>
              {section.failure}
            </p>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">TRIGGER</div>
            <p className="text-foreground/85 leading-relaxed" style={{ fontFamily: "inherit" }}>
              {section.trigger}
            </p>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">DETECT</div>
            <p className="text-foreground/85 leading-relaxed" style={{ fontFamily: "inherit" }}>
              {section.detect}
            </p>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1 text-good">PREVENT</div>
            <p className="text-foreground/90 leading-relaxed" style={{ fontFamily: "inherit" }}>
              {section.prevent}
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (section.kind === "self-check") {
    return (
      <section className=" border border-border bg-card border-good/40">
        <div className="px-4 py-3 border-b border-border bg-good/10">
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1.5 text-good">
            <CheckCircle2 className="w-3.5 h-3.5" />
            SELF-CHECK
          </span>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs text-muted-foreground italic mb-4">
            Try answering these before peeking. If you can answer all three, you have the
            module's core internalized.
          </p>
          <ol className="space-y-4">
            {section.questions.map((q, i) => (
              <li key={i} className="text-sm">
                <details className="group">
                  <summary className="cursor-pointer list-none flex gap-2 items-start hover:text-good transition-colors">
                    <span className="font-mono text-good text-xs mt-0.5 flex-shrink-0">
                      Q{i + 1}.
                    </span>
                    <span className="font-medium text-foreground/95 flex-1 group-open:text-good">
                      <WithCode text={q.q} />
                    </span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 ml-6 pl-3 border-l-2 border-good/40 text-foreground/80 leading-relaxed">
                    <WithCode text={q.a} />
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return null;
}
