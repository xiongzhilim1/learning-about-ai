import Label from "@/atlas/components/Label";
import { approaches } from "../lib/data";

/** Fig. One turn's context window, split into the three layers this page describes. Widths are rough shares, not measurements. */
export function LayersFigure() {
  const layers = [
    { name: "Static", share: 12, note: "system prompt, rules, tool definitions", life: "whole session, cached" },
    { name: "Dynamic", share: 50, note: "retrieved context, compacted history, working memory", life: "managed every turn" },
    { name: "Ephemeral", share: 38, note: "the user's message, fresh tool results", life: "this turn only" },
  ];
  return (
    <figure className="atlas-grid flex flex-col gap-5 border border-border p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <Label as="span" className="text-primary">Fig. 1 · One turn, three layers</Label>
        <Label as="span">left is sent first</Label>
      </div>
      <div className="flex h-12 border border-foreground" aria-hidden="true">
        {layers.map((l, i) => (
          <div
            key={l.name}
            className={(i === 0 ? "bg-foreground/80 " : i === 1 ? "atlas-hatch " : "") + "flex items-center border-r border-foreground px-2 last:border-r-0"}
            style={{ width: `${l.share}%` }}
          >
            <span className={"font-atlas-mono text-[11px] uppercase tracking-[0.06em] " + (i === 0 ? "text-background" : "text-foreground")}>{i + 1}</span>
          </div>
        ))}
      </div>
      <ol className="grid gap-4 sm:grid-cols-3">
        {layers.map((l, i) => (
          <li key={l.name} className="flex flex-col gap-1 border-t border-border pt-3">
            <span className="text-lg">
              <span className="mr-2 font-atlas-serif italic text-primary">{i + 1}</span>
              {l.name}
            </span>
            <span className="text-sm text-secondary-foreground">{l.note}</span>
            <Label as="span">{l.life}</Label>
          </li>
        ))}
      </ol>
      <figcaption className="text-sm leading-relaxed text-muted-foreground">
        The static layer stays put so the cache can reuse it, the dynamic layer is where the engineering happens, and whatever room is left goes to this turn. Widths are rough shares from the budgets below, not measurements.
      </figcaption>
    </figure>
  );
}

const scale = ["Low", "Medium", "Medium-High", "High"] as const;

/** Fig. The six approaches placed by token efficiency, read straight from their cards. */
export function ApproachesFigure() {
  // The screen-reader description, built from the same data the figure reads.
  const alt =
    "The six approaches placed from low to high token efficiency. " +
    scale.map((level) => `${level}: ${approaches.filter((a) => a.tokenEfficiency === level).map((a) => `${a.number}, ${a.title}`).join("; ")}.`).join(" ");
  return (
    <figure className="atlas-grid flex flex-col gap-5 border border-border p-5 sm:p-7">
      <Label as="span" className="text-primary">Fig. 1 · The six approaches by token efficiency</Label>
      <ol role="img" aria-label={alt} className="grid gap-4 sm:grid-cols-4 sm:gap-0">
        {scale.map((level) => (
          <li key={level} className="flex flex-col gap-2 sm:border-l sm:border-border sm:px-4 sm:first:border-l-0 sm:first:pl-0">
            <Label as="span">{level}</Label>
            <ul className="flex flex-col gap-1.5 border-l border-border pl-3 sm:border-l-0 sm:pl-0">
              {approaches
                .filter((a) => a.tokenEfficiency === level)
                .map((a) => (
                  <li key={a.id} className="flex items-baseline gap-2">
                    <span className="font-atlas-serif italic text-primary">{a.number}</span>
                    <span>{a.title}</span>
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="flex items-center gap-2 text-muted-foreground">
        <span className="h-px flex-1 bg-muted-foreground" />
        <Label as="span">more of the window goes to what matters</Label>
        <span>&#9656;</span>
      </div>
      <figcaption className="text-sm leading-relaxed text-muted-foreground">
        Each numbered approach sits under its token efficiency, from low to high. Brute-force long context stands alone at the low end, and three approaches share the high end, where more of the window goes to what matters.
      </figcaption>
    </figure>
  );
}
