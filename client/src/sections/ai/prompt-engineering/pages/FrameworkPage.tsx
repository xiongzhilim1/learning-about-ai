/*
 * FrameworkPage — Proficiency Framework (L0-L5)
 * Visual progression from AI Unaware to AI Native
 */

import { proficiencyLevels } from "@/sections/ai/prompt-engineering/lib/courseData";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Circle } from "lucide-react";
import { useTitle } from "@/lib/useTitle";

const levelGradients = [
  { from: "var(--card)", to: "transparent", accent: "var(--muted-foreground)", bar: "var(--input)" },
  { from: "transparent", to: "transparent", accent: "var(--primary)", bar: "var(--primary)" },
  { from: "transparent", to: "transparent", accent: "var(--primary)", bar: "var(--primary)" },
  { from: "transparent", to: "transparent", accent: "var(--primary)", bar: "var(--primary)" },
  { from: "transparent", to: "transparent", accent: "var(--primary)", bar: "var(--primary)" },
  { from: "transparent", to: "transparent", accent: "var(--primary)", bar: "var(--primary)" },
];

export default function FrameworkPage() {
  useTitle("Proficiency Framework");
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: "280px" }}>
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, var(--card) 0%, var(--card) 50%, var(--card) 100%)" }} />
        <div className="container relative z-10 py-14 md:py-18">
          <span className="text-xs font-semibold tracking-widest uppercase mb-3 block"
            style={{ color: "var(--primary)", fontFamily: "inherit" }}>
            Measure Your Growth
          </span>
          <h1 className="text-3xl md:text-5xl mb-4"
            style={{ fontFamily: "inherit", color: "var(--foreground)" }}>
            Proficiency Framework
          </h1>
          <p className="text-base md:text-lg"
            style={{ color: "var(--secondary-foreground)", fontFamily: "inherit", maxWidth: "520px" }}>
            Six levels from AI Unaware (L0) to AI Native (L5). Each level builds on the previous,
            adding new tenet mastery and capabilities.
          </p>
        </div>
      </section>

      {/* Progress Bar Overview */}
      <section className="border-b" style={{ background: "transparent", borderColor: "var(--border)" }}>
        <div className="container py-6">
          <div className="flex items-center gap-1">
            {proficiencyLevels.map((level, i) => (
              <div key={level.level} className="flex-1 flex flex-col items-center gap-1.5">
                <div className="w-full h-2 rounded-full" style={{ background: levelGradients[i].bar, opacity: 0.3 + (i * 0.14) }} />
                <span className="text-[10px] font-bold" style={{ color: levelGradients[i].accent }}>L{level.level}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Level Cards */}
      <div className="container py-12">
        <div className="space-y-6">
          {proficiencyLevels.map((level, i) => (
            <div key={level.level} className=" border overflow-hidden" style={{ borderColor: "var(--border)" }}>
              <div className="p-5 flex items-center gap-4" style={{
                background: `linear-gradient(135deg, ${levelGradients[i].from}, ${levelGradients[i].to})`,
              }}>
                <div className="w-14 h-14 flex items-center justify-center shrink-0"
                  style={{ background: "color-mix(in oklab, var(--foreground) 50%, transparent)", border: `2px solid ${levelGradients[i].accent}` }}>
                  <span className="text-xl font-bold" style={{ fontFamily: "inherit", color: levelGradients[i].accent }}>L{level.level}</span>
                </div>
                <div>
                  <h2 className="text-xl" style={{ fontFamily: "inherit", color: "var(--foreground)" }}>{level.title}</h2>
                  <p className="text-xs font-medium" style={{ color: levelGradients[i].accent }}>Tenet Mastery: {level.tenetMastery}</p>
                </div>
              </div>
              <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6" style={{ background: "transparent" }}>
                <div>
                  <h3 className="text-xs font-normal tracking-wider uppercase mb-3" style={{ color: levelGradients[i].accent }}>Capabilities</h3>
                  <ul className="space-y-2">
                    {level.capabilities.map((cap, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm" style={{ color: "var(--foreground)" }}>
                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: levelGradients[i].accent }} />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-normal tracking-wider uppercase mb-3" style={{ color: "var(--muted-foreground)" }}>Observable Indicators</h3>
                  <ul className="space-y-2">
                    {level.indicators.map((ind, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm" style={{ color: "var(--secondary-foreground)" }}>
                        <Circle className="w-3 h-3 mt-1 shrink-0" style={{ color: "var(--muted-foreground)" }} />
                        {ind}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center p-8 " style={{ background: "transparent" }}>
          <h2 className="text-2xl mb-3" style={{ fontFamily: "inherit", color: "var(--foreground)" }}>Ready to Level Up?</h2>
          <p className="text-sm mb-6 mx-auto" style={{ color: "var(--secondary-foreground)", maxWidth: "420px" }}>
            Start with the modules to build your foundation, then practice with exercises to solidify each level.
          </p>
          <div className="flex justify-center gap-3 flex-wrap">
            <Link href="/modules/1" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold no-underline"
              style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}>
              Start Module 1 <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/exercises" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold no-underline"
              style={{ background: "color-mix(in oklab, var(--primary) 12%, transparent)", color: "var(--primary)", border: "1px solid color-mix(in oklab, var(--primary) 25%, transparent)" }}>
              Browse Exercises
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
