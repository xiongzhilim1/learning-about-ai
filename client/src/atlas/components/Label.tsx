import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The small monospaced capitals used for every caption in the Atlas. */
export default function Label({ as: Tag = "div", className, children, id }: { as?: "div" | "h2" | "h3" | "span"; className?: string; children: ReactNode; id?: string }) {
  return (
    <Tag id={id} className={cn("font-atlas-mono! text-xs font-normal tracking-[0.08em] uppercase text-muted-foreground", className)}>
      {children}
    </Tag>
  );
}
