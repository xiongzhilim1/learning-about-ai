import { useId } from "react";
import Label from "./Label";
import { NARROW, useMedia } from "../useMedia";

type Pt = { x: number; y: number };
type Layout = {
  width: number;
  height: number;
  vehicle: Pt & { outer: number; inner: number; core: number };
  world: Pt;
  human: Pt & { r: number };
  /** The dashed outer loop, from the real world back into the model. */
  outer: string;
  outerLabel: Pt & { lines: string[] };
  footer: Pt & { lines: string[] };
  small: number;
  /** How far below the model its name sits, and where the harness's own name goes. */
  modelDy: number;
  harnessY: number;
  /** The real world's name, beside or under it. Spokes are drawn when there is room, otherwise they are a line of words. */
  worldLabel: { dx: number; dy: number; anchor: "start" | "middle" };
  spokes: boolean;
  /** The inner loop's name, centred above its arc inside the inner ring, clear of both rings. */
  innerLabel: Pt & { gap: number };
  /** "chunking tricks" on two lines from its point, so no ring or arrow runs through it. */
  chunking: { dx: number; dy: number };
};

// Two compositions of the same picture: wide for screens, tall for phones.
const wide: Layout = {
  width: 1000,
  height: 650,
  vehicle: { x: 250, y: 330, outer: 200, inner: 120, core: 34 },
  world: { x: 720, y: 160 },
  human: { x: 770, y: 470, r: 58 },
  outer: "M708 146C600 40 330 50 258 290",
  outerLabel: { x: 470, y: 40, lines: ["outer loop · deep RSI: verified traces back into post-training"] },
  footer: { x: 30, y: 608, lines: ["How fast the world answers: fast and verifiable · high stakes but testable · fuzzy and delayed.", "The slower the loop, the more the human carries."] },
  small: 12,
  modelDy: 88,
  harnessY: 556,
  worldLabel: { dx: 26, dy: 34, anchor: "start" },
  spokes: true,
  innerLabel: { x: 226, y: 242, gap: 16 },
  chunking: { dx: 12, dy: -12 },
};
const tall: Layout = {
  width: 420,
  height: 880,
  vehicle: { x: 210, y: 240, outer: 120, inner: 86, core: 24 },
  world: { x: 110, y: 600 },
  human: { x: 320, y: 640, r: 44 },
  outer: "M96 588C-10 470 -20 120 188 224",
  outerLabel: { x: 210, y: 26, lines: ["outer loop · deep RSI:", "verified traces back into post-training"] },
  footer: { x: 12, y: 790, lines: ["How fast the world answers: fast and", "verifiable · high stakes but testable ·", "fuzzy and delayed. The slower the loop,", "the more the human carries."] },
  small: 11,
  modelDy: 58,
  harnessY: 76,
  worldLabel: { dx: 0, dy: 52, anchor: "middle" },
  spokes: false,
  innerLabel: { x: 210, y: 174, gap: 14 },
  chunking: { dx: 45, dy: -6 },
};

const enabling = [
  ["context", "perception", -150],
  ["tools", "actuation", -30],
  ["evals · verifiers", "feedback", 30],
  ["permissions · audit", "authority", 150],
] as const;
const compensating = [
  ["fixed flows", -70, "end"],
  ["hard-coded rules", 180, "middle"],
  ["chunking tricks", 70, "start"],
] as const;

// The three kinds of world the agent acts in, as spokes off the real world.
const spokes = [
  ["virtual", 36, -86],
  ["physical", 100, -66],
  ["other people", 150, -10],
] as const;

function spot(mid: Pt, nx: number, ny: number) {
  const steep = Math.abs(nx) > Math.abs(ny);
  if (!steep) return { x: mid.x + nx * 3.4, y: mid.y + ny * 3.4 + 4, anchor: "middle" as const };
  return { x: mid.x + nx * 1.8, y: mid.y + 4, anchor: nx < 0 ? ("end" as const) : ("start" as const) };
}

/** Two parallel arrows between two circles, one each way, `gap` apart. */
function pair(a: Pt, ra: number, b: Pt, rb: number, gap: number) {
  const d = Math.hypot(b.x - a.x, b.y - a.y);
  const [ux, uy] = [(b.x - a.x) / d, (b.y - a.y) / d];
  const [nx, ny] = [-uy * gap, ux * gap];
  const line = (s: number, from: Pt, fr: number, to: Pt, tr: number, dir: number) =>
    `M${from.x + dir * ux * fr + s * nx} ${from.y + dir * uy * fr + s * ny}L${to.x - dir * ux * tr + s * nx} ${to.y - dir * uy * tr + s * ny}`;
  // The middle of the visible part of the line, between the two rings.
  const mid = { x: (a.x + ux * ra + b.x - ux * rb) / 2, y: (a.y + uy * ra + b.y - uy * rb) / 2 };
  return {
    there: line(-1, a, ra, b, rb, 1),
    back: line(1, b, rb, a, ra, -1),
    // Label spots on either side of the pair. A steep pair keeps its words beside it, not across it.
    left: spot(mid, -nx, -ny),
    right: spot(mid, nx, ny),
  };
}

/**
 * The players: the model inside its harness, its vehicle, with the human and the real world outside it.
 * A hand-drawn figure as of Dec 2026, from the owner's third redraw. It has no time slider of its own.
 */
export default function Players() {
  const L = useMedia(NARROW) ? tall : wide;
  const id = useId().replace(/:/g, "");
  const { vehicle: v, world: w, human: h } = L;
  const ring = (r: number, deg: number) => ({ x: v.x + r * Math.sin((deg * Math.PI) / 180), y: v.y - r * Math.cos((deg * Math.PI) / 180) });

  const toWorld = pair(v, v.outer, w, 18, 9);
  const toHuman = pair(h, h.r, v, v.outer, 9);
  const judge = (() => {
    const d = Math.hypot(w.x - h.x, w.y - h.y);
    const [ux, uy] = [(w.x - h.x) / d, (w.y - h.y) / d];
    return { d: `M${h.x + ux * h.r} ${h.y + uy * h.r}L${w.x - ux * 22} ${w.y - uy * 22}`, at: { x: (h.x + w.x) / 2 - uy * 14, y: (h.y + w.y) / 2 + ux * 14 } };
  })();

  const mono = "font-atlas-mono";
  const sketch = `url(#${id}-sketch)`;
  const sketch2 = `url(#${id}-sketch2)`;

  // The line work, drawn twice with different wobble, the way a pen goes over a line again.
  const lines = (
    <>
      <g className="stroke-foreground" fill="none" strokeLinecap="round">
        <circle cx={v.x} cy={v.y} r={v.outer} strokeDasharray="6 7" />
        <circle cx={v.x} cy={v.y} r={v.inner} strokeDasharray="2 6" />
        <circle cx={v.x} cy={v.y} r={v.core} strokeWidth={1.6} />
        <path d={toWorld.there} strokeWidth={1.5} markerEnd={`url(#${id}-fg)`} />
        <path d={toWorld.back} strokeWidth={1.5} markerEnd={`url(#${id}-fg)`} />
      </g>
      <g className="stroke-outside" fill="none" strokeLinecap="round" strokeWidth={1.5}>
        <circle cx={h.x} cy={h.y} r={h.r} strokeDasharray="5 6" strokeWidth={1} />
        <path d={toHuman.there} markerEnd={`url(#${id}-blue)`} />
        <path d={toHuman.back} markerEnd={`url(#${id}-blue)`} />
        <path d={judge.d} markerEnd={`url(#${id}-blue)`} />
      </g>
      <g className="stroke-primary" fill="none" strokeLinecap="round" strokeWidth={1.5}>
        <path d={L.outer} strokeDasharray="7 6" strokeWidth={1.2} markerEnd={`url(#${id}-yellow)`} />
        {/* The inner loop: round the model and back. */}
        <path d={`M${v.x - v.core * 1.8} ${v.y}A${v.core * 1.8} ${v.core * 1.8} 0 1 1 ${v.x - v.core * 1.3} ${v.y + v.core * 1.3}`} markerEnd={`url(#${id}-yellow)`} />
      </g>
    </>
  );

  return (
    <figure className="atlas-grid flex flex-col gap-4 border border-border p-4 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border pb-3">
        <Label className="text-primary">The players · hand-drawn</Label>
        <Label as="span">As of <span className="text-primary">Dec 2026</span></Label>
      </div>
      <svg viewBox={`0 0 ${L.width} ${L.height}`} role="img" aria-labelledby={`${id}-caption`} className="mx-auto h-auto w-full max-w-[1000px]">
        <defs>
          {[
            ["sketch", 3],
            ["sketch2", 11],
          ].map(([name, seed]) => (
            <filter key={name} id={`${id}-${name}`} x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={seed} />
              <feDisplacementMap in="SourceGraphic" scale={name === "sketch" ? 3 : 4.5} />
            </filter>
          ))}
          {(
            [
              ["fg", "stroke-foreground"],
              ["blue", "stroke-outside"],
              ["yellow", "stroke-primary"],
            ] as const
          ).map(([name, cls]) => (
            <marker key={name} id={`${id}-${name}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" orient="auto-start-reverse">
              <path d="M1 1L8 5L1 9" fill="none" strokeWidth={1.4} strokeLinecap="round" className={cls} />
            </marker>
          ))}
        </defs>

        <g filter={sketch}>{lines}</g>
        <g filter={sketch2} opacity={0.45}>{lines}</g>

        {/* Points: the model, the parts of its vehicle, the real world and the human. */}
        <g filter={sketch}>
          <circle cx={v.x} cy={v.y} r={9} className="fill-foreground" />
          {enabling.map(([name, , deg]) => {
            const p = ring(v.outer, deg);
            return (
              <g key={name}>
                <circle cx={p.x} cy={p.y} r={7} strokeWidth={1.5} className="fill-background stroke-primary" />
                <circle cx={p.x} cy={p.y} r={2.5} className="fill-primary" />
              </g>
            );
          })}
          {compensating.map(([name, deg]) => {
            const p = ring(v.inner, deg);
            return <circle key={name} cx={p.x} cy={p.y} r={6} strokeWidth={1.5} className="fill-background stroke-fades" />;
          })}
          <circle cx={w.x} cy={w.y} r={12} className="fill-foreground" />
          <circle cx={h.x} cy={h.y} r={11} className="fill-foreground" />
          {L.spokes && spokes.map(([name, dx, dy]) => {
            return (
              <g key={name}>
                <path d={`M${w.x} ${w.y}L${w.x + dx} ${w.y + dy}`} className="stroke-muted-foreground" />
                <circle cx={w.x + dx} cy={w.y + dy} r={4} className="fill-foreground" />
              </g>
            );
          })}
        </g>

        {/* Words, kept off the filter so they stay sharp. */}
        <g fontSize={L.small + 2}>
          {enabling.map(([name, role, deg]) => {
            const p = ring(v.outer, deg);
            const right = Math.sin((deg * Math.PI) / 180) > 0;
            const top = Math.cos((deg * Math.PI) / 180) > 0;
            const anchor = right ? "start" : "end";
            const x = p.x + (right ? 14 : -14);
            return (
              <g key={name}>
                <text x={x} y={p.y + (top ? -8 : 22)} textAnchor={anchor} className="fill-primary">{name}</text>
                <text x={x} y={p.y + (top ? 8 : 38)} textAnchor={anchor} fontSize={L.small - 1} className={`${mono} fill-muted-foreground`}>{role}</text>
              </g>
            );
          })}
          {compensating.map(([name, deg, anchor]) => {
            const p = ring(v.inner, deg);
            if (name === "chunking tricks") {
              const x = p.x + L.chunking.dx;
              return (
                <text key={name} x={x} y={p.y + L.chunking.dy} fontSize={L.small + 1} className="fill-fades">
                  {name.split(" ").map((word, i) => (
                    <tspan key={word} x={x} dy={i ? L.small + 3 : 0}>{word}</tspan>
                  ))}
                </text>
              );
            }
            return (
              <text key={name} x={p.x + (anchor === "end" ? -12 : 0)} y={p.y + (deg === 180 ? 24 : -12)} textAnchor={anchor} fontSize={L.small + 1} className="fill-fades">
                {name}
              </text>
            );
          })}
          <text x={L.innerLabel.x} y={L.innerLabel.y} textAnchor="middle" fontSize={L.small + 1} className="fill-primary">inner loop</text>
          <text x={L.innerLabel.x} y={L.innerLabel.y + L.innerLabel.gap} textAnchor="middle" fontSize={L.small - 1} className={`${mono} fill-muted-foreground`}>shallow RSI</text>
          <text x={v.x} y={v.y + L.modelDy} textAnchor="middle" fontSize={L.small + 6} className="font-atlas-serif fill-foreground italic">The model</text>
          <text x={v.x} y={v.y + L.modelDy + 18} textAnchor="middle" fontSize={L.small} className={`${mono} fill-muted-foreground`}>frozen weights</text>
          <text x={v.x} y={L.harnessY} textAnchor="middle" fontSize={L.small} letterSpacing="0.08em" className={`${mono} fill-muted-foreground`}>THE HARNESS · ITS VEHICLE</text>

          <text x={w.x + L.worldLabel.dx} y={w.y + L.worldLabel.dy} textAnchor={L.worldLabel.anchor} fontSize={L.small + 12} className="font-atlas-serif fill-outside italic">The real world</text>
          {!L.spokes && (
            <text x={w.x} y={w.y + L.worldLabel.dy + 20} textAnchor="middle" fontSize={L.small + 1} className="fill-secondary-foreground">virtual, physical, other people</text>
          )}
          {L.spokes && spokes.map(([name, dx, dy]) => {
            return (
              <text key={name} x={w.x + dx + 8} y={w.y + dy - 6} fontSize={L.small} className="fill-muted-foreground">{name}</text>
            );
          })}
          <text x={h.x} y={h.y + h.r + 26} textAnchor="middle" fontSize={L.small + 10} className="font-atlas-serif fill-outside italic">The human</text>
          <text x={h.x} y={h.y + h.r + 48} textAnchor="middle" fontSize={L.small + 1} className="fill-secondary-foreground">psychology, taste,</text>
          <text x={h.x} y={h.y + h.r + 66} textAnchor="middle" fontSize={L.small + 1} className="fill-secondary-foreground">under the table knowledge</text>

          <g fontSize={L.small + 1} textAnchor="middle" className={mono}>
            {(
              [
                [toWorld.left, "acts", "fill-foreground"],
                [toWorld.right, "feedback", "fill-foreground"],
                [toHuman.left, "commands", "fill-outside"],
                [toHuman.right, "observes", "fill-outside"],
              ] as const
            ).map(([at, word, cls]) => (
              <text key={word} x={at.x} y={at.y} textAnchor={at.anchor} className={cls}>{word}</text>
            ))}
            <text x={judge.at.x} y={judge.at.y} textAnchor={Math.abs(w.x - h.x) > Math.abs(w.y - h.y) ? "middle" : "start"} className="fill-outside">judges</text>
          </g>
          {L.outerLabel.lines.map((line, i) => (
            <text key={line} x={L.outerLabel.x} y={L.outerLabel.y + i * 18} textAnchor="middle" fontSize={L.small} className={`${mono} fill-primary`}>{line}</text>
          ))}
          {L.footer.lines.map((line, i) => (
            <text key={line} x={L.footer.x} y={L.footer.y + i * 20} fontSize={L.small} className={`${mono} fill-muted-foreground`}>{line}</text>
          ))}
        </g>
      </svg>
      <figcaption id={`${id}-caption`} className="flex flex-col gap-2 border-t border-border pt-3 text-[15px] text-secondary-foreground">
        <span>
          The model sits inside its harness, its vehicle. On the vehicle's outer ring are the parts that gain value as models improve: context, tools, evals and permissions. On the
          inner ring are the parts that lose it: fixed flows, hard-coded rules and chunking tricks. The human and the real world are players outside the model. The agent acts on the
          world and gets feedback, the human commands it and observes it, and the human judges what happened in the world. The inner loop, shallow RSI, rewrites the agent's own
          notes. The outer loop, deep RSI, takes verified traces back into post-training.
        </span>
        <span className="font-atlas-serif italic">
          Drawn as of Dec 2026, with no time slider of its own. The enabling and compensating split and the shallow and deep RSI labels are my own framing, after Sutton's Bitter Lesson (2019).
        </span>
      </figcaption>
    </figure>
  );
}
