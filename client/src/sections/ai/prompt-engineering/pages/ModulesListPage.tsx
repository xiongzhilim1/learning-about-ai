/*
 * ModulesListPage — Overview of all 8 modules as cards
 * Provides a visual map of the entire learning journey
 */

import { modules } from "@/sections/ai/prompt-engineering/lib/courseData";
import { Link } from "wouter";
import { ArrowRight, Clock, BookOpen } from "lucide-react";
import { useTitle } from "@/lib/useTitle";

const moduleAccents = [
  "var(--primary)", "var(--primary)", "var(--primary)", "var(--primary)",
  "var(--primary)", "var(--primary)", "var(--primary)", "var(--primary)",
];

export default function ModulesListPage() {
  useTitle("Course Modules");
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: "280px" }}>
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, var(--card) 0%, var(--card) 50%, var(--card) 100%)" }} />
        <div className="container relative z-10 py-14 md:py-18">
          <span
            className="text-xs font-semibold tracking-widest uppercase mb-3 block"
            style={{ color: "var(--primary)", fontFamily: "inherit" }}
          >
            8 Modules · Progressive Learning
          </span>
          <h1
            className="text-3xl md:text-5xl mb-4"
            style={{ fontFamily: "inherit", color: "var(--foreground)" }}
          >
            Course Modules
          </h1>
          <p
            className="text-base md:text-lg"
            style={{ color: "var(--secondary-foreground)", fontFamily: "inherit", maxWidth: "520px" }}
          >
            A structured learning path from AI fundamentals to advanced prompt engineering.
            Each module builds on the previous, progressively introducing the 5 Core Tenets.
          </p>
        </div>
      </section>

      {/* Learning Path Visual */}
      <section className="py-4 border-b" style={{ background: "transparent", borderColor: "var(--border)" }}>
        <div className="container">
          <div className="flex items-center gap-2 overflow-x-auto py-2 scrollbar-thin">
            {modules.map((mod, i) => (
              <div key={mod.id} className="flex items-center gap-2 shrink-0">
                <Link href={`/modules/${mod.id}`} className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold no-underline transition-all hover:scale-[1.02] shrink-0"
                  style={{
                    background: `color-mix(in oklab, ${moduleAccents[i]} 6%, transparent)`,
                    color: moduleAccents[i],
                    border: `1px solid color-mix(in oklab, ${moduleAccents[i]} 13%, transparent)`,
                    fontFamily: "inherit",
                    whiteSpace: "nowrap",
                  }}>
                  <span className="w-5 h-5 inline-flex items-center justify-center text-[10px] font-bold shrink-0"
                    style={{ background: moduleAccents[i], color: "var(--foreground)" }}>
                    {mod.id}
                  </span>
                  {mod.title}
                </Link>
                {i < modules.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--muted-foreground)" }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Module Cards Grid */}
      <div className="container py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {modules.map((mod, i) => (
            <div key={mod.id}>
              <Link href={`/modules/${mod.id}`} className="block no-underline">
                <div className=" border overflow-hidden transition-all duration-300 hover:scale-[1.01]"
                  style={{ background: "transparent", borderColor: "var(--border)" }}>
                  <div className="p-5 flex items-start gap-4">
                    <div className="w-12 h-12 flex items-center justify-center shrink-0"
                      style={{ background: `color-mix(in oklab, ${moduleAccents[i]} 7%, transparent)`, border: `2px solid color-mix(in oklab, ${moduleAccents[i]} 20%, transparent)` }}>
                      <span className="text-lg font-bold" style={{ fontFamily: "inherit", color: moduleAccents[i] }}>
                        {mod.id}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-[10px] font-bold tracking-wider uppercase px-1.5 py-0.5 "
                          style={{ background: `color-mix(in oklab, ${moduleAccents[i]} 6%, transparent)`, color: moduleAccents[i], fontFamily: "inherit" }}>
                          Module {mod.id}
                        </span>
                        <span className="flex items-center gap-1 text-[10px]" style={{ color: "var(--muted-foreground)", fontFamily: "inherit" }}>
                          <Clock className="w-3 h-3" /> {mod.duration}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 "
                          style={{ background: "color-mix(in oklab, var(--primary) 10%, transparent)", color: "var(--primary)", fontFamily: "inherit" }}>
                          {mod.targetLevel}
                        </span>
                      </div>
                      <h3 className="text-lg font-normal mb-0.5" style={{ fontFamily: "inherit", color: "var(--foreground)" }}>
                        {mod.title}
                      </h3>
                      <p className="text-xs italic mb-2" style={{ fontFamily: "inherit", color: moduleAccents[i] }}>
                        {mod.subtitle}
                      </p>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--secondary-foreground)", fontFamily: "inherit" }}>
                        {mod.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 py-3 border-t flex items-center justify-between" style={{ background: "transparent", borderColor: "var(--border)" }}>
                    <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--muted-foreground)", fontFamily: "inherit" }}>
                      <BookOpen className="w-3.5 h-3.5" />
                      {mod.content.length} lessons · {mod.topics.length} topics
                    </div>
                    <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: moduleAccents[i], fontFamily: "inherit" }}>
                      Start Module <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
