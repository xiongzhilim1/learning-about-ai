/*
 * TenetsPage: a deep dive into the five core techniques
 * Each tenet gets a full section with definition, examples, best practices
 */
import { tenets } from "@/sections/ai/prompt-engineering/lib/courseData";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useTitle } from "@/lib/useTitle";

const tenetAccents = [
  { bg: "color-mix(in oklab, var(--primary) 8%, transparent)", border: "color-mix(in oklab, var(--primary) 20%, transparent)", accent: "var(--primary)" },
  { bg: "color-mix(in oklab, var(--primary) 8%, transparent)", border: "color-mix(in oklab, var(--primary) 20%, transparent)", accent: "var(--primary)" },
  { bg: "color-mix(in oklab, var(--primary) 8%, transparent)", border: "color-mix(in oklab, var(--primary) 20%, transparent)", accent: "var(--primary)" },
  { bg: "color-mix(in oklab, var(--primary) 8%, transparent)", border: "color-mix(in oklab, var(--primary) 20%, transparent)", accent: "var(--primary)" },
  { bg: "color-mix(in oklab, var(--primary) 8%, transparent)", border: "color-mix(in oklab, var(--primary) 20%, transparent)", accent: "var(--primary)" },
];

export default function TenetsPage() {
  useTitle("The five core techniques");
  return (
    <div>
      {/* Hero */}
      <section>
        <div className="container pb-8">
          <span className="text-xs font-semibold tracking-widest uppercase mb-3 block"
            style={{ color: "var(--primary)", fontFamily: "inherit" }}>
            The Foundation
          </span>
          <h1 className="text-3xl md:text-5xl mb-4"
            style={{ fontFamily: "inherit", color: "var(--foreground)" }}>
            The five core techniques
          </h1>
          <p className="text-base md:text-lg"
            style={{ color: "var(--secondary-foreground)", fontFamily: "inherit", maxWidth: "560px" }}>
            Drawn from "The Prompt Report" (Schulhoff et al., 2024), these five meta-categories
            form the backbone of effective prompt engineering. Every technique maps to one or more of them. The Prompt Report calls the Chain-of-Thought family of techniques Thought Generation.
          </p>
        </div>
      </section>

      {/* Tenet Navigation */}
      <section className="border-b sticky top-0 z-40" style={{ background: "color-mix(in oklab, var(--background) 92%, transparent)", backdropFilter: "blur(12px)", borderColor: "var(--border)" }}>
        <div className="container py-3 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {tenets.map((t, i) => (
              <a
                key={t.id}
                href={`#tenet-${t.id}`}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold no-underline transition-all duration-200 hover:scale-[1.02]"
                style={{
                  background: tenetAccents[i].bg,
                  border: `1px solid ${tenetAccents[i].border}`,
                  color: tenetAccents[i].accent,
                  fontFamily: "inherit",
                }}
              >
                <span className="font-atlas-mono">{String(t.id).padStart(2, "0")}</span> {t.shortName}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Tenet Sections */}
      <div className="container py-12">
        {tenets.map((tenet, i) => (
          <section key={tenet.id} id={`tenet-${tenet.id}`} className="mb-16 last:mb-0 scroll-mt-36">
            <div className="flex items-start gap-4 mb-6">
              <div aria-hidden="true" className="w-14 h-14 flex items-center justify-center font-atlas-mono text-xl text-primary shrink-0"
                style={{ background: tenetAccents[i].bg, border: `1px solid ${tenetAccents[i].border}` }}>
                {String(tenet.id).padStart(2, "0")}
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider uppercase px-2 py-0.5 "
                  style={{ background: tenetAccents[i].bg, color: tenetAccents[i].accent, fontFamily: "inherit" }}>
                  Technique {tenet.id}
                </span>
                <h2 className="text-2xl md:text-3xl mt-1" style={{ fontFamily: "inherit", color: "var(--foreground)" }}>
                  {tenet.name}
                </h2>
              </div>
            </div>

            <div className="p-5 mb-6" style={{ background: tenetAccents[i].bg, borderLeft: `3px solid ${tenetAccents[i].accent}` }}>
              <p className="text-sm leading-relaxed" style={{ color: "var(--foreground)", fontFamily: "inherit" }}>
                <strong>Definition:</strong> {tenet.definition}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div className="p-5 border" style={{ background: "transparent", borderColor: "var(--border)" }}>
                <h3 className="text-sm font-normal mb-2" style={{ fontFamily: "inherit", color: tenetAccents[i].accent }}>Key Question</h3>
                <p className="text-lg font-semibold italic mb-4" style={{ fontFamily: "inherit", color: "var(--foreground)" }}>"{tenet.keyQuestion}"</p>
                <h3 className="text-sm font-normal mb-2" style={{ fontFamily: "inherit", color: tenetAccents[i].accent }}>When to Use</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--foreground)", fontFamily: "inherit" }}>{tenet.whenToUse}</p>
              </div>
              <div className="p-5 border" style={{ background: "transparent", borderColor: "var(--border)" }}>
                <h3 className="text-sm font-normal mb-3" style={{ fontFamily: "inherit", color: tenetAccents[i].accent }}>Best Practices</h3>
                <ul className="space-y-2">
                  {tenet.bestPractices.map((bp, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm" style={{ color: "var(--foreground)", fontFamily: "inherit" }}>
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: tenetAccents[i].accent }} />
                      {bp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-normal mb-3" style={{ fontFamily: "inherit", color: "var(--foreground)" }}>Trigger Phrases</h3>
              <div className="flex flex-wrap gap-2">
                {tenet.triggerPhrases.map((phrase, j) => (
                  <span key={j} className="px-3 py-1.5 text-xs"
                    style={{ background: "transparent", border: "1px solid var(--border)", color: "var(--foreground)", fontFamily: "var(--font-atlas-mono)" }}>
                    {phrase}
                  </span>
                ))}
              </div>
            </div>

            <div className=" border overflow-hidden" style={{ borderColor: "var(--border)" }}>
              <div className="p-4 border-b" style={{ background: "transparent", borderColor: "var(--border)" }}>
                <h3 className="text-sm font-normal" style={{ fontFamily: "inherit", color: "var(--foreground)" }}>Example: Before & After</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="p-5 border-b md:border-b-0 md:border-r" style={{ background: "transparent", borderColor: "var(--border)" }}>
                  <span className="text-xs font-bold tracking-wider uppercase mb-2 block" style={{ color: "var(--bad)" }}>Without {tenet.shortName}</span>
                  <pre className="text-xs leading-relaxed whitespace-pre-wrap" style={{ fontFamily: "var(--font-atlas-mono)", color: "var(--foreground)" }}>{tenet.example.bad}</pre>
                </div>
                <div className="p-5" style={{ background: "transparent" }}>
                  <span className="text-xs font-bold tracking-wider uppercase mb-2 block" style={{ color: "var(--good)" }}>With {tenet.shortName}</span>
                  <pre className="text-xs leading-relaxed whitespace-pre-wrap" style={{ fontFamily: "var(--font-atlas-mono)", color: "var(--foreground)" }}>{tenet.example.good}</pre>
                </div>
              </div>
              <div className="p-4 border-t" style={{ background: "transparent", borderColor: "var(--border)" }}>
                <p className="text-xs leading-relaxed" style={{ color: "var(--foreground)" }}>
                  <strong style={{ color: "var(--foreground)" }}>Why it works:</strong> {tenet.example.explanation}
                </p>
              </div>
            </div>

            {i < tenets.length - 1 && <div className="mt-12 border-b" style={{ borderColor: "var(--border)" }} />}
          </section>
        ))}
      </div>

      <section className="py-12 border-t" style={{ background: "transparent", borderColor: "var(--border)" }}>
        <div className="container text-center">
          <h2 className="text-2xl mb-3" style={{ fontFamily: "inherit", color: "var(--foreground)" }}>Ready to Apply These Tenets?</h2>
          <p className="text-sm mb-6" style={{ color: "var(--foreground)" }}>Start with Module 1 to build your foundation, or jump straight into the exercises.</p>
          <div className="flex justify-center gap-3">
            <Link href="/modules/1" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold no-underline"
              style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}>
              Start Module 1 <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/exercises" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold no-underline"
              style={{ background: "color-mix(in oklab, var(--primary) 10%, transparent)", color: "var(--primary)", border: "1px solid color-mix(in oklab, var(--primary) 25%, transparent)" }}>
              Browse Exercises
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
