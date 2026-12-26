/*
 * ExercisesPage — Browse and explore all exercises
 * Filterable by tenet and difficulty, with expandable exercise cards
 */
import { useState } from "react";
import { Link } from "wouter";
import { exercises, tenets } from "@/sections/ai/prompt-engineering/lib/courseData";
import { useTitle } from "@/lib/useTitle";
import { ChevronDown, ChevronUp, Target, ListChecks, Sparkles } from "lucide-react";

const difficultyColors: Record<string, { bg: string; text: string }> = {
  beginner: { bg: "color-mix(in oklab, var(--primary) 10%, transparent)", text: "var(--primary)" },
  intermediate: { bg: "color-mix(in oklab, var(--primary) 10%, transparent)", text: "var(--primary)" },
  advanced: { bg: "color-mix(in oklab, var(--primary) 10%, transparent)", text: "var(--primary)" },
  capstone: { bg: "color-mix(in oklab, var(--primary) 10%, transparent)", text: "var(--primary)" },
};

const tenetColors: Record<number, { bg: string; text: string }> = {
  1: { bg: "color-mix(in oklab, var(--primary) 8%, transparent)", text: "var(--primary)" },
  2: { bg: "color-mix(in oklab, var(--primary) 8%, transparent)", text: "var(--primary)" },
  3: { bg: "color-mix(in oklab, var(--primary) 8%, transparent)", text: "var(--primary)" },
  4: { bg: "color-mix(in oklab, var(--primary) 8%, transparent)", text: "var(--primary)" },
  5: { bg: "color-mix(in oklab, var(--primary) 8%, transparent)", text: "var(--primary)" },
};

export default function ExercisesPage() {
  useTitle("Exercise Library");
  const [filterTenet, setFilterTenet] = useState<number | null>(null);
  const [filterDifficulty, setFilterDifficulty] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = exercises.filter((ex) => {
    if (filterTenet && ex.tenetId !== filterTenet) return false;
    if (filterDifficulty && ex.difficulty !== filterDifficulty) return false;
    return true;
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: "280px" }}>
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, var(--card) 0%, var(--card) 50%, var(--card) 100%)" }} />
        <div className="container relative z-10 py-14 md:py-18">
          <span
            className="text-xs font-semibold tracking-widest uppercase mb-3 block"
            style={{ color: "var(--secondary-foreground)", fontFamily: "inherit" }}
          >
            Hands-On Practice
          </span>
          <h1
            className="text-3xl md:text-5xl mb-4"
            style={{ fontFamily: "inherit", color: "var(--foreground)" }}
          >
            Exercise Library
          </h1>
          <p
            className="text-base md:text-lg"
            style={{ color: "var(--secondary-foreground)", fontFamily: "inherit", maxWidth: "520px" }}
          >
            Fifteen exercises, from beginner drills to advanced challenges, each built around one
            technique; the capstones that combine all five are in{" "}
            <Link href="/modules/8" className="underline">Module 8</Link>.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b" style={{ background: "transparent", borderColor: "var(--border)" }}>
        <div className="container py-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Tenet Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold" style={{ color: "var(--muted-foreground)", fontFamily: "inherit" }}>Tenet:</span>
              <div className="flex gap-1.5">
                <button
                  onClick={() => setFilterTenet(null)}
                  className="px-2.5 py-1 text-xs font-medium transition-all"
                  style={{
                    background: filterTenet === null ? "var(--card)" : "transparent",
                    color: filterTenet === null ? "var(--foreground)" : "var(--secondary-foreground)",
                    fontFamily: "inherit",
                  }}
                >
                  All
                </button>
                {tenets.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setFilterTenet(t.id === filterTenet ? null : t.id)}
                    className="px-2.5 py-1 text-xs font-medium transition-all"
                    style={{
                      background: filterTenet === t.id ? tenetColors[t.id].bg : "transparent",
                      color: filterTenet === t.id ? tenetColors[t.id].text : "var(--secondary-foreground)",
                      fontFamily: "inherit",
                      border: filterTenet === t.id ? `1px solid color-mix(in oklab, ${tenetColors[t.id].text} 20%, transparent)` : "1px solid transparent",
                    }}
                  >
                    {t.icon} {t.shortName}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold" style={{ color: "var(--muted-foreground)", fontFamily: "inherit" }}>Level:</span>
              <div className="flex gap-1.5">
                <button
                  onClick={() => setFilterDifficulty(null)}
                  className="px-2.5 py-1 text-xs font-medium transition-all"
                  style={{
                    background: filterDifficulty === null ? "var(--card)" : "transparent",
                    color: filterDifficulty === null ? "var(--foreground)" : "var(--secondary-foreground)",
                    fontFamily: "inherit",
                  }}
                >
                  All
                </button>
                {["beginner", "intermediate", "advanced"].map((d) => (
                  <button
                    key={d}
                    onClick={() => setFilterDifficulty(d === filterDifficulty ? null : d)}
                    className="px-2.5 py-1 text-xs font-medium capitalize transition-all"
                    style={{
                      background: filterDifficulty === d ? difficultyColors[d].bg : "transparent",
                      color: filterDifficulty === d ? difficultyColors[d].text : "var(--secondary-foreground)",
                      fontFamily: "inherit",
                      border: filterDifficulty === d ? `1px solid color-mix(in oklab, ${difficultyColors[d].text} 20%, transparent)` : "1px solid transparent",
                    }}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exercise List */}
      <div className="container py-10">
        <div className="mb-4 text-sm" style={{ color: "var(--muted-foreground)", fontFamily: "inherit" }}>
          Showing {filtered.length} exercise{filtered.length !== 1 ? "s" : ""}
        </div>

        <div className="space-y-4">
          {filtered.map((ex) => {
            const tenet = tenets.find((t) => t.id === ex.tenetId);
            const isExpanded = expandedId === ex.id;

            return (
              <div
                key={ex.id}
                className=" border overflow-hidden"
                style={{ background: "transparent", borderColor: "var(--border)" }}
              >
                {/* Exercise Header */}
                <button
                  onClick={() => setExpandedId(isExpanded ? null : ex.id)}
                  className="w-full p-5 flex items-start justify-between text-left"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-xs font-bold px-2 py-0.5 capitalize"
                        style={{
                          background: difficultyColors[ex.difficulty].bg,
                          color: difficultyColors[ex.difficulty].text,
                          fontFamily: "inherit",
                        }}>
                        {ex.difficulty}
                      </span>
                      {tenet && (
                        <span className="text-xs px-2 py-0.5 "
                          style={{
                            background: tenetColors[tenet.id].bg,
                            color: tenetColors[tenet.id].text,
                            fontFamily: "inherit",
                          }}>
                          {tenet.icon} {tenet.name}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-normal mb-1" style={{ fontFamily: "inherit", color: "var(--foreground)" }}>
                      {ex.title}
                    </h3>
                    <p className="text-sm" style={{ color: "var(--secondary-foreground)", fontFamily: "inherit" }}>
                      {ex.description}
                    </p>
                  </div>
                  <div className="ml-4 mt-1 shrink-0" style={{ color: "var(--muted-foreground)" }}>
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="px-5 pb-5 border-t pt-5" style={{ borderColor: "var(--border)" }}>
                    {/* Scenario */}
                    <div className="mb-5 p-4 " style={{ background: "transparent", borderLeft: "3px solid var(--primary)" }}>
                      <div className="flex items-center gap-1.5 mb-2">
                        <Target className="w-3.5 h-3.5" style={{ color: "var(--primary)" }} />
                        <span className="text-xs font-bold tracking-wider uppercase" style={{ color: "var(--primary)", fontFamily: "inherit" }}>
                          Scenario
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--foreground)", fontFamily: "inherit" }}>
                        {ex.scenario}
                      </p>
                    </div>

                    {/* Instructions */}
                    <div className="mb-5">
                      <div className="flex items-center gap-1.5 mb-3">
                        <ListChecks className="w-3.5 h-3.5" style={{ color: "var(--primary)" }} />
                        <span className="text-xs font-bold tracking-wider uppercase" style={{ color: "var(--primary)", fontFamily: "inherit" }}>
                          Instructions
                        </span>
                      </div>
                      <ol className="space-y-2">
                        {ex.instructions.map((inst, j) => (
                          <li key={j} className="flex items-start gap-3 text-sm" style={{ color: "var(--foreground)", fontFamily: "inherit" }}>
                            <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"
                              style={{ background: "color-mix(in oklab, var(--primary) 12%, transparent)", color: "var(--primary)" }}>
                              {j + 1}
                            </span>
                            {inst}
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Expected Outcome */}
                    <div className="p-4 " style={{ background: "color-mix(in oklab, var(--primary) 6%, transparent)", border: "1px solid color-mix(in oklab, var(--primary) 15%, transparent)" }}>
                      <div className="flex items-center gap-1.5 mb-2">
                        <Sparkles className="w-3.5 h-3.5" style={{ color: "var(--primary)" }} />
                        <span className="text-xs font-bold tracking-wider uppercase" style={{ color: "var(--primary)", fontFamily: "inherit" }}>
                          Expected Outcome
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--foreground)", fontFamily: "inherit" }}>
                        {ex.expectedOutcome}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-sm" style={{ color: "var(--muted-foreground)", fontFamily: "inherit" }}>
              No exercises match the current filters. Try adjusting your selection.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
