import type { ReactNode } from "react";
import type { ShapeId } from "../shapes";

// Off-white for the two halves, yellow dashes for what they share.
const glyphs: Record<ShapeId, ReactNode> = {
  "fixed-capacity": (
    <>
      <g className="stroke-foreground">
        <rect x="8" y="18" width="70" height="60" />
        <path d="M56 26h14v10H56zM16 42h34v8H16z" />
        <rect x="162" y="18" width="70" height="60" />
        <circle cx="180" cy="36" r="7" />
        <circle cx="219" cy="36" r="6" />
        <circle cx="186" cy="58" r="9" />
      </g>
      <path className="fill-foreground" d="M16 26h16v10H16zM36 26h16v10H36z" />
      <circle className="fill-foreground" cx="200" cy="36" r="7" />
      <path className="stroke-primary" strokeDasharray="3 4" d="M78 31H162M78 58H162" />
    </>
  ),
  "inheriting-layers": (
    <>
      <path className="fill-foreground" d="M8 14h76v16H8z" />
      <g className="stroke-foreground">
        <path d="M16 40h60v16H16zM46 30v10M46 56v10" />
        <path strokeDasharray="2 3" d="M24 66h44v16H24z" />
        <path d="M196 12L232 84H160ZM178 48H214M169 66H223" />
      </g>
      <path className="stroke-primary" strokeDasharray="3 4" d="M84 22L188 30M76 48L178 56M68 74L168 76" />
    </>
  ),
  handover: (
    <>
      <g className="stroke-foreground">
        <circle cx="30" cy="48" r="20" />
        <path d="M50 48H64M60 44L64 48L60 52M150 28h36v40h-36zM186 48H198" />
      </g>
      <circle className="fill-foreground" cx="84" cy="48" r="20" />
      <path className="fill-foreground" d="M198 28h36v40h-36z" />
      <g className="stroke-primary">
        <circle cx="57" cy="48" r="5" />
        <circle cx="192" cy="48" r="5" />
        <path strokeDasharray="3 4" d="M57 42Q124 4 192 42" />
      </g>
    </>
  ),
};

export default function ShapeGlyph({ shape }: { shape: ShapeId }) {
  return (
    <svg viewBox="0 0 240 96" fill="none" aria-hidden="true" className="h-24 w-60 max-w-full">
      {glyphs[shape]}
    </svg>
  );
}
