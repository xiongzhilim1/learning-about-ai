import { Link } from "wouter";
import { cn } from "@/lib/utils";
import { count, type View } from "../history";
import { shapes, type ShapeId } from "../shapes";
import type { DrawnPlate, Volume } from "../types";
import Label from "./Label";
import ShapeGlyph from "./ShapeGlyph";

const words = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const say = (n: number, one: string) => {
  const text = count(n, one);
  return n < words.length ? text.replace(String(n), words[n]) : text;
};

/** The plates as a specimen sheet: each drawn as its shape, grouped under the shape it shares. */
export default function Specimens({ volume, view, plateHref }: { volume: Volume; view: View; plateHref: (id: string) => string }) {
  const drawn = view.plates.filter((p): p is DrawnPlate => p.status === "drawn");
  const groups = (Object.keys(shapes) as ShapeId[])
    .map((shape) => ({ shape, name: shapes[shape] as string, plates: drawn.filter((p) => p.shape === shape) }))
    .filter((g) => g.plates.length > 0);
  const loose = drawn.filter((p) => !p.shape);
  if (loose.length) groups.push({ shape: "" as ShapeId, name: "No shape yet", plates: loose });
  if (groups.length === 0) return null;

  // Wide groups first, so pairs share a row and single plates fill in beside each other.
  groups.sort((a, b) => b.plates.length - a.plates.length);
  const shared = groups.filter((g) => g.shape && g.plates.length > 1).length;
  const first = drawn[0].numeral;
  const last = drawn.at(-1)!.numeral;

  return (
    <section aria-labelledby="by-shape" className="flex flex-col gap-3 bg-card px-3 pt-3 pb-4 sm:px-7 sm:pt-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 id="by-shape" className="font-atlas-serif text-[15px] italic text-secondary-foreground">Specimens: the plates by shape</h2>
        <Label as="span" className="text-[11px]">
          Vol. {volume.numeral} · {volume.name} · {drawn.length === 1 ? `Plate ${first}` : `Plates ${first} to ${last}`}
        </Label>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 bg-background px-3 py-6 sm:px-8 sm:py-8 lg:grid-cols-4 lg:gap-x-7">
        {groups.map((g) => {
          const n = g.plates.length;
          return (
            <div key={g.name} className={cn("flex flex-col gap-6", n === 1 ? "col-span-1" : n === 2 ? "col-span-2" : "col-span-2 lg:col-span-4")}>
              <h3 className="border-t border-primary/40 pt-1.5 text-center font-atlas-mono text-[11px] uppercase tracking-[0.08em] text-primary">{g.name}</h3>
              <ul className={cn("grid gap-x-4 gap-y-8 lg:gap-x-7", n === 1 ? "grid-cols-1" : n === 2 ? "grid-cols-2" : "grid-cols-2 lg:grid-cols-4")}>
                {g.plates.map((p) => (
                  <li key={p.id}>
                    <Link href={plateHref(p.id)} className="group flex flex-col items-center gap-2 text-center">
                      <span className="font-atlas-serif text-3xl font-light text-secondary-foreground group-hover:text-primary">{p.numeral}</span>
                      {g.shape && <ShapeGlyph shape={g.shape} />}
                      <span className="text-[15px] leading-snug sm:text-base">
                        {p.title} <span className="text-primary">≈ {p.twin}</span>
                      </span>
                      <Label as="span" className="text-[10px]">{p.fields}</Label>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <p className="text-center font-atlas-serif text-[15px] text-secondary-foreground sm:text-[17px]">
        <i>Specimens.</i> {say(drawn.length, "plate").replace(/^./, (c) => c.toUpperCase())}, {say(groups.filter((g) => g.shape).length, "shape")}.{" "}
        {shared > 0 ? "Where a shape appears twice, two fields share it." : "No two plates share a shape yet."}
      </p>
    </section>
  );
}
