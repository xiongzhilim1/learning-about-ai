import { cn } from "@/lib/utils";
import type { View } from "../history";
import type { Part, Volume } from "../types";
import Label from "./Label";

/** A small copy of the machine drawn from the same data, with some parts filled in. Decorative: the caption says the same in words. */
export default function MiniMachine({ volume, view, lit }: { volume: Volume; view: View; lit: ReadonlySet<string> }) {
  const parts = [...view.parts].sort((a, b) => a.order - b.order);
  const isRoot = (p: Part) => !p.parent || !parts.some((q) => q.id === p.parent);

  function render(p: Part) {
    const children = parts.filter((c) => c.parent === p.id);
    const on = lit.has(p.id);
    if (!children.length) {
      return (
        <span key={p.id} className={cn("min-w-0 flex-[1_1_84px] border px-2 py-1 text-[13px] leading-snug", on ? "border-primary bg-primary text-primary-foreground" : "border-border text-secondary-foreground")}>
          {p.name}
        </span>
      );
    }
    return (
      <span key={p.id} className={cn("flex min-w-0 flex-[3_1_260px] flex-col gap-1.5 border p-1.5", on ? "border-primary" : "border-input")}>
        <Label as="span" className={cn("text-[10px]", on && "text-primary")}>{p.name}</Label>
        <span className="flex flex-wrap gap-1.5">{children.map(render)}</span>
      </span>
    );
  }

  return (
    <span aria-hidden="true" className="flex w-full flex-col gap-3">
      {volume.zones.map((z) => (
        <span key={z.id} className={cn("flex flex-col gap-1.5 border border-dashed p-2", z.id === "outside" ? "border-outside/70" : "border-border")}>
          <Label as="span" className={cn("text-[10px]", z.id === "outside" && "text-outside")}>{z.name}</Label>
          <span className="flex flex-wrap gap-1.5">{parts.filter((p) => p.zone === z.id && isRoot(p)).map(render)}</span>
        </span>
      ))}
    </span>
  );
}
