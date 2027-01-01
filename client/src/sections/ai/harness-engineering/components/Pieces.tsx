import { TENETS } from "@/sections/ai/harness-engineering/content/tenets";
import { Link } from "wouter";

/** With `asLink`, the badge opens the Levels page that explains it. */
export function LevelBadge({ level, transition, asLink = false }: { level: string; transition?: string; asLink?: boolean }) {
  const badge = (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 font-mono text-[10px] tracking-wider border"
      style={{ background: "color-mix(in oklab, var(--primary) 10%, transparent)", borderColor: "color-mix(in oklab, var(--primary) 30%, transparent)", color: "var(--primary)" }}
    >
      <span className="font-semibold">{level}</span>
      {transition && transition !== level && (
        <span style={{ color: "color-mix(in oklab, var(--primary) 60%, transparent)" }}>{transition.replace(level, "").trim()}</span>
      )}
    </span>
  );
  return asLink ? <Link href="/levels" aria-label={`Harness level ${transition ?? level}, what the levels mean`}>{badge}</Link> : badge;
}

export function TenetChip({
  tenetId,
  asLink = true,
  size = "sm",
}: {
  tenetId: string;
  asLink?: boolean;
  size?: "sm" | "md";
}) {
  const tenet = TENETS.find((t) => t.id === tenetId);
  if (!tenet) return null;
  const sizeClass = size === "sm" ? "text-[10px] px-1.5 py-0.5" : "text-xs px-2 py-1";
  const inner = (
    <span
      className={`inline-flex items-center gap-1.5 font-mono tracking-wide border ${sizeClass}`}
      style={{
        borderColor: `color-mix(in oklab, ${tenet.accentColor} 40%, transparent)`,
        backgroundColor: `color-mix(in oklab, ${tenet.accentColor} 10%, transparent)`,
        color: tenet.accentColor,
      }}
    >
      <span className="opacity-60">T{tenet.number}</span>
      <span>{tenet.title.split(":")[0].split("(")[0].trim()}</span>
    </span>
  );
  if (!asLink) return inner;
  return (
    <Link href={`/tenets#${tenet.id}`} className="hover:opacity-80">
      {inner}
    </Link>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-border pb-6 mb-8">
      {eyebrow && (
        <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">{eyebrow}</div>
      )}
      <h1 className="text-3xl md:text-4xl tracking-tight mb-2" style={{ fontFamily: "inherit" }}>
        {title}
      </h1>
      {description && (
        <p className="text-muted-foreground max-w-3xl leading-relaxed" style={{ fontFamily: "inherit" }}>
          {description}
        </p>
      )}
    </div>
  );
}

export function CompletionDot({ complete }: { complete: boolean }) {
  return (
    <span
      className={`inline-block w-2 h-2 rounded-full ${
 complete ? "bg-good" : "bg-border"
      }`}
    />
  );
}

/** Course text marks inline code with backticks; this shows those spans as code instead of raw backticks. */
export function WithCode({ text }: { text: string }) {
  return <span>{text.split("`").map((s, i) => (i % 2 ? <code key={i} className="bg-muted/50 px-1 text-[0.9em]">{s}</code> : s))}</span>;
}
