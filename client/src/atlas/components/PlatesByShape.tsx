import { Link } from "wouter";
import type { View } from "../history";
import { shapes, type ShapeId } from "../shapes";
import Label from "./Label";
import ShapeGlyph from "./ShapeGlyph";

export default function PlatesByShape({ view, plateHref }: { view: View; plateHref: (id: string) => string }) {
  const groups = (Object.keys(shapes) as ShapeId[])
    .map((shape) => ({ shape, plates: view.plates.filter((p) => p.status === "drawn" && p.shape === shape) }))
    .filter((g) => g.plates.length > 0);
  if (groups.length === 0) return null;

  return (
    <section aria-labelledby="by-shape" className="flex flex-col gap-5 border-t border-border pt-6">
      <Label as="h2" id="by-shape" className="text-primary">Plates by shape</Label>
      <div className="grid gap-8 md:grid-cols-3 md:gap-6">
        {groups.map(({ shape, plates }) => (
          <div key={shape} className="flex flex-col gap-4">
            <ShapeGlyph shape={shape} />
            <h3 className="text-xl">{shapes[shape]}</h3>
            {plates.map(
              (p) =>
                p.status === "drawn" && (
                  <Link key={p.id} href={plateHref(p.id)} className="flex flex-col gap-1 border border-border p-4 transition-colors hover:border-primary">
                    <Label as="span" className="text-[11px]">Plate {p.numeral} · {p.fields}</Label>
                    <span className="text-lg leading-snug">{p.title} <span className="text-primary">≈ {p.twin}</span></span>
                    <span className="text-[15px] leading-snug text-muted-foreground">{p.teaser}</span>
                  </Link>
                ),
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
