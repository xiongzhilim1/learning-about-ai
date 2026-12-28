import { Link } from "wouter";
import { useTitle } from "@/lib/useTitle";
import Label from "../components/Label";
import MiniMachine from "../components/MiniMachine";
import Notice from "../components/Notice";
import ShapeGlyph from "../components/ShapeGlyph";
import { dateLabel, partName, viewAt } from "../history";
import { near, shapes } from "../shapes";
import type { DrawnPlate, Volume } from "../types";
import { useMapUrl } from "../useMapUrl";
import { volumes } from "../volumes";
import NothingHere from "./NothingHere";

const isDrawn = (p: { status: string }): p is DrawnPlate => p.status === "drawn";

export default function PlatePage({ volume, id }: { volume: Volume; id: string }) {
  const { t, mapHref, plateHref } = useMapUrl(volume);
  const view = viewAt(volume, t);
  // A link can carry a date from before the plate was drawn. Show it anyway, and say so.
  const now = view.plates.filter(isDrawn).find((p) => p.id === id);
  const plate = now ?? volume.plates.filter(isDrawn).find((p) => p.id === id);
  useTitle(plate ? `${plate.title} | Atlas` : undefined);
  if (!plate) return <NothingHere />;

  // This volume at the chosen date, and every other volume as it stands today.
  const library = [
    { volume, view, plateHref, mapHref },
    ...volumes
      .filter((v) => v.id !== volume.id)
      .map((v) => ({
        volume: v,
        view: viewAt(v, v.snapshots.length - 1),
        plateHref: (p: string) => `${v.path}/plates/${p}`,
        mapHref: (p?: string) => `${v.path}?part=${p}`,
      })),
  ];
  const sameShape = library.flatMap((v) =>
    v.view.plates
      .filter(isDrawn)
      .filter((p) => plate.shape && p.shape === plate.shape && p.id !== plate.id)
      .map((p) => ({ plate: p, href: v.plateHref(p.id) })),
  );
  const close = near.flatMap(([a, b]) => (plate.shape === a ? [b] : plate.shape === b ? [a] : []));
  const nearShape = library.flatMap((v) =>
    v.view.plates
      .filter(isDrawn)
      .filter((p) => p.shape && close.includes(p.shape))
      .map((p) => ({ plate: p, href: v.plateHref(p.id) })),
  );
  const parts = plate.parts.map((ref) => {
    const [volumeId, partId] = ref.split("/");
    const home = library.find((v) => v.volume.id === volumeId)!;
    const part = home.view.parts.find((p) => p.id === partId);
    const parent = part?.parent && home.view.parts.find((p) => p.id === part.parent)?.name;
    const zone = part && home.volume.zones.find((z) => z.id === part.zone)?.name;
    const name = partName(home.volume, home.view, partId);
    // "Memory sits in the harness, under Run time."
    const the = (n: string) => (n.startsWith("The ") ? `the ${n.slice(4)}` : `the ${n.charAt(0).toLowerCase()}${n.slice(1)}`);
    const where = !zone ? `${name} is not on the map at this date.` : parent ? `${name} sits in ${the(parent)}, under ${zone}.` : `${name} sits under ${zone}.`;
    return { ref, home: volumeId, partId, name, where, href: home.mapHref(partId) };
  });
  const here = parts.filter((p) => p.home === volume.id);

  const link = "flex min-h-11 items-center border border-border px-4 py-2 transition-colors hover:border-primary";
  const cell = "flex min-w-0 flex-col gap-1 border border-foreground px-2.5 py-3 sm:px-[18px] sm:py-4";
  const columns = "grid grid-cols-[minmax(0,1fr)_24px_minmax(0,1fr)] gap-1.5 sm:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] sm:gap-3";

  return (
    <>
      <Notice text={volume.notice} />
      <article className="flex flex-col gap-8 sm:gap-10">
        <Link href={mapHref()} className="flex min-h-11 items-center self-start font-atlas-mono text-[13px] text-primary">← {volume.name} map</Link>

        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-10">
          <div className="flex flex-col gap-4">
            <Label className="text-primary">Plate {plate.numeral} · {plate.fields}</Label>
            <h1 className="text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.02]">
              {plate.title} <span className="block text-primary">≈ {plate.twin}</span>
            </h1>
          </div>
          <p className="max-w-[540px] text-lg leading-relaxed text-secondary-foreground">{plate.caption}</p>
        </div>
        {!now && <p className="self-start bg-muted-foreground px-2 py-1 font-atlas-mono text-xs text-background">Not on the map in {dateLabel(volume.snapshots[t])}</p>}

        <figure className="flex flex-col gap-4 border border-border p-3 sm:gap-6 sm:p-10">
          <div className={`${columns} border-b border-border pb-3`}>
            <Label as="span">Fig. A · {plate.leftLabel}</Label>
            <span />
            <Label as="span">Fig. B · {plate.rightLabel}</Label>
          </div>
          {plate.rows.map((r) => (
            <div key={r.key} className={`${columns} items-stretch`}>
              <div className={cell}>
                <span className="text-[15px] leading-snug sm:text-lg">{r.a}</span>
                <span className="text-sm leading-snug text-muted-foreground">{r.aNote}</span>
              </div>
              <div className="self-center border-t border-dashed border-primary pt-1.5 text-center font-atlas-mono text-[13px] text-primary">{r.key}</div>
              <div className={cell}>
                <span className="text-[15px] leading-snug sm:text-lg">{r.b}</span>
                <span className="text-sm leading-snug text-muted-foreground">{r.bNote}</span>
              </div>
            </div>
          ))}
          <figcaption className="border-t border-border pt-4 text-secondary-foreground">{plate.lesson}</figcaption>
        </figure>

        <div className="grid gap-8 md:grid-cols-2">
          {plate.shape && (
            <section aria-labelledby="shape" className="flex flex-col items-start gap-3">
              <Label as="h2" id="shape">Its shape</Label>
              <ShapeGlyph shape={plate.shape} />
              <p className="text-xl">{shapes[plate.shape]}</p>
              {sameShape.length > 0 && <Label as="h3">Same shape as</Label>}
              {sameShape.map(({ plate: p, href }) => (
                <Link key={href} href={href} className={link}>
                  <span>{p.numeral} · {p.title} <span className="text-primary">≈ {p.twin}</span></span>
                </Link>
              ))}
              {nearShape.length > 0 && <Label as="h3">Close to</Label>}
              {nearShape.map(({ plate: p, href }) => (
                <Link key={href} href={href} className={link}>
                  <span>{p.numeral} · {p.title} <span className="text-primary">≈ {p.twin}</span> <span className="text-muted-foreground">· {shapes[p.shape!]}</span></span>
                </Link>
              ))}
            </section>
          )}
          <section aria-labelledby="where" className="flex flex-col gap-3">
            <Label as="h2" id="where">Where it sits on the map</Label>
            {here.length > 0 && (
              <Link href={here[0].href} aria-label={`Open ${here[0].name} on the map`} className="block border border-border p-3 transition-colors hover:border-primary">
                <MiniMachine volume={volume} view={view} lit={new Set(here.map((p) => p.partId))} />
              </Link>
            )}
            {parts.map((p) => (
              <p key={p.ref} className="text-secondary-foreground">
                {p.where}{" "}
                <Link href={p.href} className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline">
                  Open {p.name} on the map →
                </Link>
              </p>
            ))}
          </section>
        </div>
      </article>
    </>
  );
}
