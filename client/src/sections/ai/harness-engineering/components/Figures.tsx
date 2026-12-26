import type { ReactNode } from "react";
import Label from "@/atlas/components/Label";
import { cn } from "@/lib/utils";

/*
 * The four Harness diagrams, redrawn as Atlas line figures from each original diagram's
 * description (the image files were never in the repo). Shapes carry the meaning, so the
 * figures read without colour: the model is the filled ring, hooks are dashed rings, durable
 * state is a square, a person's approval is a diamond, and every other harness step is a plain ring.
 */

type Kind = "model" | "hook" | "state" | "gate" | "step";
type Node = { label: string; kind: Kind; note?: string };

const keyText: Record<Kind, string> = { model: "The model", hook: "Hook", state: "Durable state", gate: "Human approval", step: "Harness step" };

function Glyph({ kind, className }: { kind: Kind; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={cn("size-5 shrink-0 overflow-visible", className)}>
      {kind === "model" && (
        <>
          <circle cx="10" cy="10" r="8" className="fill-none stroke-primary" strokeWidth="1.6" />
          <circle cx="10" cy="10" r="4" className="fill-primary" />
        </>
      )}
      {kind === "hook" && <circle cx="10" cy="10" r="8" className="fill-background stroke-foreground" strokeWidth="1.4" strokeDasharray="3 2.6" />}
      {kind === "step" && <circle cx="10" cy="10" r="8" className="fill-background stroke-foreground" strokeWidth="1.4" />}
      {kind === "state" && <rect x="2.5" y="2.5" width="15" height="15" className="fill-background stroke-foreground" strokeWidth="1.4" />}
      {kind === "gate" && <rect x="4.3" y="4.3" width="11.4" height="11.4" transform="rotate(45 10 10)" className="fill-background stroke-foreground" strokeWidth="1.4" />}
    </svg>
  );
}

function Key({ kinds }: { kinds: Kind[] }) {
  return (
    <ul aria-hidden="true" className="flex flex-wrap gap-x-6 gap-y-2">
      {kinds.map((k) => (
        <li key={k} className="flex items-center gap-2">
          <Glyph kind={k} className="size-4" />
          <Label as="span">{keyText[k]}</Label>
        </li>
      ))}
    </ul>
  );
}

/** The plate every figure sits on: a numbered caption line, the drawing, a key and the caption. */
function Plate({ n, title, tally, kinds, alt, caption, children }: { n: number; title: string; tally?: string; kinds: Kind[]; alt: string; caption?: string; children: ReactNode }) {
  return (
    <figure className="atlas-grid flex flex-col gap-5 border border-border p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <Label as="span" className="text-primary">Fig. {n} · {title}</Label>
        {tally && <Label as="span">{tally}</Label>}
      </div>
      <div role="img" aria-label={alt}>{children}</div>
      <Key kinds={kinds} />
      {caption && <figcaption className="leading-relaxed text-secondary-foreground">{caption}</figcaption>}
    </figure>
  );
}

/** On phones every figure becomes a numbered column, so labels stay at reading size. */
function Column({ nodes, back }: { nodes: Node[]; back?: string }) {
  return (
    <ol aria-hidden="true" className="relative flex flex-col gap-3 sm:hidden">
      <span className="absolute bottom-3 left-[9.5px] top-3 w-px bg-border" />
      {nodes.map((s, i) => (
        <li key={s.label} className="relative flex items-start gap-3">
          <Glyph kind={s.kind} />
          <span className="flex flex-col">
            <span className={cn("leading-tight", s.kind === "model" && "text-primary")}>
              <span className="mr-1.5 font-atlas-serif text-sm italic text-muted-foreground">{i + 1}</span>
              {s.label}
            </span>
            {s.note && <span className="text-sm text-muted-foreground">{s.note}</span>}
          </span>
        </li>
      ))}
      {back && (
        <li className="relative flex items-center gap-3 pt-1">
          <span className="flex size-5 items-center justify-center text-primary">&#8634;</span>
          <Label as="span">{back}</Label>
        </li>
      )}
    </ol>
  );
}

// ── Fig. 1: one turn of the loop ─────────────────────────────────────────────

const loopNodes: Node[] = [
  { label: "Rehydrate", kind: "state" },
  { label: "Render", kind: "step" },
  { label: "LLM", kind: "model" },
  { label: "Parse tool", kind: "step" },
  { label: "Pre-tool hook", kind: "hook" },
  { label: "Execute tool", kind: "step" },
  { label: "Post-tool hook", kind: "hook" },
  { label: "Append", kind: "step" },
  { label: "Checkpoint", kind: "state" },
  { label: "Goal check", kind: "step" },
];

function LoopRing() {
  const cx = 320, cy = 220, r = 150, nodeR = 11;
  const at = (i: number, rad = r) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / loopNodes.length;
    return [cx + rad * Math.cos(a), cy + rad * Math.sin(a), a] as const;
  };
  const gap = (nodeR + 9) / r; // radians to leave free around each node
  return (
    <svg viewBox="0 0 640 440" aria-hidden="true" className="hidden w-full max-w-[680px] sm:mx-auto sm:block">
      <defs>
        <marker id="loop-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1 1 L9 5 L1 9" className="fill-none stroke-muted-foreground" strokeWidth="1.4" />
        </marker>
      </defs>
      {loopNodes.map((_, i) => {
        const step = (2 * Math.PI) / loopNodes.length;
        const a0 = -Math.PI / 2 + step * i + gap, a1 = -Math.PI / 2 + step * (i + 1) - gap;
        return (
          <path
            key={i}
            d={`M ${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}`}
            className="fill-none stroke-muted-foreground"
            strokeWidth="1.2"
            markerEnd="url(#loop-arrow)"
          />
        );
      })}
      <text x={cx} y={cy - 8} textAnchor="middle" className="fill-muted-foreground font-atlas-mono text-[12px] uppercase tracking-[0.08em]">One iteration</text>
      <text x={cx} y={cy + 16} textAnchor="middle" className="fill-secondary-foreground text-[15px]">repeat until the goal check passes</text>
      {loopNodes.map((s, i) => {
        const [x, y, a] = at(i);
        const [lx, ly] = at(i, r + 30);
        const anchor = Math.abs(Math.cos(a)) < 0.2 ? "middle" : Math.cos(a) > 0 ? "start" : "end";
        const g = 11;
        return (
          <g key={s.label}>
            {s.kind === "model" && (
              <>
                <circle cx={x} cy={y} r={g} className="fill-background stroke-primary" strokeWidth="1.8" />
                <circle cx={x} cy={y} r={5} className="fill-primary" />
              </>
            )}
            {s.kind === "hook" && <circle cx={x} cy={y} r={g} className="fill-background stroke-foreground" strokeWidth="1.4" strokeDasharray="3.5 3" />}
            {s.kind === "step" && <circle cx={x} cy={y} r={g} className="fill-background stroke-foreground" strokeWidth="1.4" />}
            {s.kind === "state" && <rect x={x - g} y={y - g} width={2 * g} height={2 * g} className="fill-background stroke-foreground" strokeWidth="1.4" />}
            <text x={lx} y={ly + 5} textAnchor={anchor} className={cn("text-[16px]", s.kind === "model" ? "fill-primary" : "fill-foreground")}>
              <tspan className="fill-muted-foreground font-atlas-serif text-[13px] italic">{i + 1} </tspan>
              {s.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ── Straight flows (Fig. 2 and Fig. 4) ───────────────────────────────────────

/** Steps left to right on wide screens, with a dashed return path drawn under them. */
/** Lets a camelCase hook name such as "blockDestructiveBash" wrap between its words. */
const wrapCamel = (s: string) => s.split(/(?=[A-Z])/).flatMap((w, i) => (i ? [<wbr key={i} />, w] : [w]));

function Row({ nodes, back, groups }: { nodes: Node[]; back?: string; groups?: { label: string; from: number; to: number; dashed?: boolean; box?: boolean }[] }) {
  const boxed = (i: number) => groups?.some((g) => g.box && i >= g.from && i <= g.to);
  return (
    <div aria-hidden="true" className="hidden flex-col gap-3 sm:flex">
      <ol className="grid items-start gap-y-4" style={{ gridTemplateColumns: `repeat(${nodes.length}, minmax(0, 1fr))` }}>
        {groups?.map((g) => (
          <li
            key={g.label}
            className={cn("row-start-1 border-t pt-1.5", g.dashed ? "border-dashed border-primary" : "border-border")}
            style={{ gridColumn: `${g.from + 1} / ${g.to + 2}` }}
          >
            <Label as="span" className={cn("text-[11px]", g.dashed && "text-primary")}>{g.label}</Label>
          </li>
        ))}
        {nodes.map((s, i) => (
          <li key={s.label} className={cn("relative flex flex-col items-center gap-2 px-1 text-center", groups && "row-start-2", boxed(i) && "-mt-2 border border-dashed border-primary bg-background pb-2 pt-2")}>
            {i < nodes.length - 1 && <span className={cn("absolute left-[calc(50%+16px)] right-[calc(-50%+16px)] h-px bg-muted-foreground", boxed(i) ? "top-[19px]" : "top-[10px]")} />}
            {i < nodes.length - 1 && <span className={cn("absolute right-[calc(-50%+14px)] text-[11px] leading-none text-muted-foreground", boxed(i) ? "top-[13px]" : "top-[4px]")}>&#9656;</span>}
            <Glyph kind={s.kind} className="relative" />
            <span className={cn("text-[14px] leading-tight", s.kind === "hook" && "font-atlas-mono text-[12px]", s.kind === "model" && "text-primary")}>{wrapCamel(s.label)}</span>
            {s.note && <span className="text-[12px] leading-snug text-muted-foreground">{s.note}</span>}
          </li>
        ))}
      </ol>
      {back && (
        <div className="mx-[5%] flex items-center gap-2 border-x border-b border-dashed border-primary px-3 pb-1.5 pt-0">
          <span className="text-primary">&#8634;</span>
          <Label as="span" className="text-primary/90">{back}</Label>
        </div>
      )}
    </div>
  );
}

const hookNodes: Node[] = [
  { label: "LLM", kind: "model", note: "emits a tool call" },
  { label: "redactSecrets", kind: "hook" },
  { label: "enforceAllowList", kind: "hook" },
  { label: "blockDestructiveBash", kind: "hook" },
  { label: "Execute tool", kind: "step" },
  { label: "validateJsonShape", kind: "hook" },
  { label: "pnpm tsc", kind: "hook" },
  { label: "vitest", kind: "hook" },
  { label: "snapshotForReview", kind: "hook" },
];

const agentNodes: Node[] = [
  { label: "Vague task", kind: "step" },
  { label: "Planner", kind: "model", note: "writes a sprint contract" },
  { label: "Human approval", kind: "gate", note: "of the contract" },
  { label: "Generator", kind: "model", note: "produces the artifact" },
  { label: "Evaluator", kind: "model", note: "fresh context, own prompt" },
  { label: "Ship", kind: "state" },
];

// ── Fig. 3: a phase boundary ─────────────────────────────────────────────────

function ContextBar({ label, tokens, fill }: { label: string; tokens: string; fill: number }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <span>{label}</span>
        <Label as="span">{tokens}</Label>
      </div>
      <div className="h-6 border border-border">
        <div className="atlas-hatch h-full border-r border-foreground" style={{ width: `${fill}%` }} />
      </div>
    </div>
  );
}

function PhaseFigure() {
  const checks = ["git clean", "tests green", "feature done"];
  const sources = ["AGENTS.md", "feature_list.json", "git log"];
  return (
    <div aria-hidden="true" className="grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-6">
      <div className="flex flex-col justify-center gap-3 border border-border p-4">
        <Label as="span">Phase 1 · working memory</Label>
        <ContextBar label="Context" tokens="78k tokens" fill={78} />
      </div>
      <div className="flex flex-col items-center justify-center gap-2 border border-dashed border-primary px-4 py-3 text-center">
        <Label as="span" className="text-primary">Phase boundary</Label>
        <ul className="flex flex-col gap-1 text-sm">
          {checks.map((c) => (
            <li key={c} className="flex items-center gap-2"><Glyph kind="step" className="size-3.5" />{c}</li>
          ))}
        </ul>
        <span className="text-sm text-muted-foreground">then wipe context to 0</span>
      </div>
      <div className="flex flex-col justify-center gap-3 border border-border p-4">
        <Label as="span">Phase 2 · rehydrated</Label>
        <ContextBar label="Context" tokens="3k tokens" fill={3} />
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
          {sources.map((s) => (
            <li key={s} className="flex items-center gap-2"><Glyph kind="state" className="size-3.5" />{s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ── The switch used by the module page ───────────────────────────────────────

export type FigureId = "loop" | "hooks" | "phase" | "three-agent";

export function HarnessFigure({ id, n, heading, alt, caption }: { id: FigureId; n: number; heading: string; alt: string; caption?: string }) {
  if (id === "loop")
    return (
      <Plate n={n} title={heading} tally={`${loopNodes.length} steps`} kinds={["model", "hook", "state", "step"]} alt={alt} caption={caption}>
        <LoopRing />
        <Column nodes={loopNodes} back="back to 1 until the goal check passes" />
      </Plate>
    );
  if (id === "hooks")
    return (
      <Plate n={n} title={heading} kinds={["model", "hook", "step"]} alt={alt} caption={caption}>
        <Row
          nodes={hookNodes}
          groups={[
            { label: "The model", from: 0, to: 0 },
            { label: "Pre-chain: policy", from: 1, to: 3, dashed: true },
            { label: "Tool", from: 4, to: 4 },
            { label: "Post-chain: validation", from: 5, to: 8, dashed: true },
          ]}
          back="rejected or stderr: the error goes back to the LLM in the same iteration"
        />
        <Column nodes={hookNodes} back="rejected or stderr: back to the LLM in the same iteration" />
      </Plate>
    );
  if (id === "phase")
    return (
      <Plate n={n} title={heading} kinds={["state", "step"]} alt={alt} caption={caption}>
        <PhaseFigure />
      </Plate>
    );
  return (
    <Plate n={n} title={heading} kinds={["model", "gate", "state", "step"]} alt={alt} caption={caption}>
      <Row
        nodes={agentNodes}
        groups={[
          { label: "Plan", from: 0, to: 2 },
          { label: "Build", from: 3, to: 3 },
          { label: "Separate process", from: 4, to: 4, dashed: true, box: true },
          { label: "Done", from: 5, to: 5 },
        ]}
        back="on reject, the Evaluator's reasons go into the Generator's context and it tries again"
      />
      <Column nodes={agentNodes} back="on reject: reasons go back to the Generator" />
    </Plate>
  );
}
