import { useEffect } from "react";
import { Link } from "wouter";
import Label from "../components/Label";
import { count, viewAt } from "../history";
import { shapes } from "../shapes";
import type { DrawnPlate } from "../types";
import { unopened, volumes } from "../volumes";

// Places on the orbits, in the order the volumes are listed: [orbit, angle in degrees].
const slots: [number, number][] = [[1, 215], [2, 345], [2, 300], [1, 110], [0, 30], [0, 200]];
const orbits = [
  { rx: 110, ry: 46 },
  { rx: 185, ry: 80 },
  { rx: 245, ry: 116 },
];
const C = { x: 300, y: 215 };
// A rim of page colour behind a label, so the orbit lines stop short of the letters instead of running through them.
const halo = { paintOrder: "stroke", strokeWidth: 8, strokeLinejoin: "round" } as const;
const spot = ([o, deg]: [number, number]) => {
  const a = (deg * Math.PI) / 180;
  return { x: C.x + orbits[o].rx * Math.cos(a), y: C.y + orbits[o].ry * Math.sin(a) };
};

/** The site opens on the Atlas: the open volume lit, the others waiting, and threads where a plate already reaches one. */
export default function Home() {
  // Set here, not with useTitle, which would add the name a second time.
  useEffect(() => {
    document.title = "Xiong Zhi Lim | An atlas of shapes";
  }, []);
  const open = volumes.map((v) => {
    const now = viewAt(v, v.snapshots.length - 1);
    return { v, parts: now.parts.length, plates: now.plates.filter((p): p is DrawnPlate => p.status === "drawn") };
  });
  const bodies = [
    ...open.map((o, i) => ({ name: o.v.name, lit: true as const, at: spot(slots[i]), o })),
    ...unopened.map((name, i) => ({ name, lit: false as const, at: spot(slots[open.length + i]), o: undefined })),
  ];
  // A thread only where a drawn plate names the other volume among its fields.
  const threads = open.flatMap(({ v, plates }) =>
    plates.flatMap((p) =>
      unopened
        .filter((name) => p.fields.toLowerCase().split(" · ").includes(name.toLowerCase()))
        .map((name) => ({ from: bodies.find((b) => b.name === v.name)!.at, to: bodies.find((b) => b.name === name)!.at, label: `${p.title} ≈ ${p.twin}`, name })),
    ),
  );
  const first = open[0];
  const total = open.length + unopened.length;
  const described = [
    ...open.map((o) => `${o.v.name} is open, with ${count(o.parts, "part")} and ${count(o.plates.length, "plate")}.`),
    `${unopened.join(", ").replace(/, ([^,]*)$/, " and $1")} are not yet open.`,
    ...threads.map((t) => `One plate already reaches into ${t.name}: ${t.label}.`),
  ].join(" ");

  return (
    <section className="grid items-center gap-10 py-4 lg:min-h-[calc(100dvh-14rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
      <div className="flex flex-col items-start gap-6">
        <Label className="text-primary">An atlas of shapes</Label>
        <h1 className="text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.02]">The same shapes keep turning up in different fields.</h1>
        <p className="max-w-[560px] text-lg leading-relaxed text-secondary-foreground">
          Each volume maps one field. Its plates take one idea and draw it next to its twin from somewhere else. {first.v.name} is drawn first, and the dotted threads show where it already reaches into the others.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href={first.v.path} className="flex min-h-11 items-center bg-primary px-5 font-atlas-mono text-[13px] uppercase tracking-[0.08em] text-primary-foreground">
            Open Vol. {first.v.numeral} · {first.v.name}
          </Link>
          <Link href={`${first.v.path}#by-shape`} className="flex min-h-11 items-center border border-border px-5 font-atlas-mono text-[13px] uppercase tracking-[0.08em] transition-colors hover:border-foreground">
            See all plates
          </Link>
        </div>
      </div>

      <figure className="flex flex-col gap-4">
        <svg viewBox="0 0 600 430" role="img" aria-label={described} className="h-auto w-full">
          <path d={`M${C.x} 20V410M30 ${C.y}H570`} className="stroke-border" strokeWidth={0.75} />
          {orbits.map((o, i) => (
            <ellipse key={i} cx={C.x} cy={C.y} rx={o.rx} ry={o.ry} fill="none" className="stroke-border" />
          ))}
          <circle cx={C.x} cy={C.y} r={7} className="fill-foreground" />
          <text x={C.x} y={C.y + 30} textAnchor="middle" className="stroke-background fill-muted-foreground font-atlas-mono text-[13px] uppercase tracking-[0.08em]" style={halo}>
            {Object.keys(shapes).length} shapes
          </text>
          {threads.map((t) => {
            const mid = { x: (t.from.x + t.to.x) / 2, y: Math.min(t.from.y, t.to.y) - 70 };
            return (
              <g key={t.label + t.name}>
                <path d={`M${t.from.x} ${t.from.y}Q${mid.x} ${mid.y} ${t.to.x} ${t.to.y}`} fill="none" strokeDasharray="2 4" strokeWidth={1.5} className="stroke-primary" />
                <text x={mid.x} y={mid.y + 22} textAnchor="middle" className="stroke-background fill-primary font-atlas-serif text-[17px] italic" style={halo}>
                  {t.label}
                </text>
              </g>
            );
          })}
          {bodies.map((b) =>
            b.lit ? (
              <g key={b.name}>
                <circle cx={b.at.x} cy={b.at.y} r={40} className="fill-primary" />
                <text x={b.at.x} y={b.at.y + 4} textAnchor="middle" className="fill-primary-foreground text-[26px]">{b.name}</text>
                <text x={b.at.x} y={b.at.y + 22} textAnchor="middle" className="fill-primary-foreground font-atlas-mono text-[13px]">VOL. {b.o!.v.numeral}</text>
                <text x={b.at.x} y={b.at.y + 64} textAnchor="middle" className="stroke-background fill-primary font-atlas-mono text-[14px] uppercase tracking-[0.06em]" style={halo}>
                  {count(b.o!.parts, "part")} · {count(b.o!.plates.length, "plate")}
                </text>
              </g>
            ) : (
              <g key={b.name}>
                <circle cx={b.at.x} cy={b.at.y} r={22} className="fill-background stroke-foreground" />
                <text x={b.at.x} y={b.at.y + 46} textAnchor="middle" className="stroke-background fill-foreground text-[22px]" style={halo}>{b.name}</text>
                <text x={b.at.x} y={b.at.y + 66} textAnchor="middle" className="stroke-background fill-muted-foreground font-atlas-mono text-[13px] uppercase tracking-[0.06em]" style={halo}>
                  Not yet open
                </text>
              </g>
            ),
          )}
        </svg>
        <figcaption className="text-[15px] text-muted-foreground">
          {total === 1 ? "One volume" : `${total} volumes`}, {open.length} open. A dotted thread means a plate in one volume already names another field.
        </figcaption>
      </figure>
    </section>
  );
}
