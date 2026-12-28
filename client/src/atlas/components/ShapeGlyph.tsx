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
  "measure-not-thing": (
    <>
      <g className="stroke-foreground">
        <circle cx="46" cy="48" r="30" />
        <circle cx="46" cy="48" r="16" />
        <path d="M168 20h56v56h-56z" />
      </g>
      <circle className="fill-foreground" cx="46" cy="48" r="5" />
      <path className="fill-foreground" d="M180 56h10v12h-10zM196 44h10v24h-10z" />
      <path className="stroke-primary" strokeDasharray="3 4" d="M51 48H168M196 30L212 30" />
    </>
  ),
  "cheap-filter": (
    <>
      <g className="stroke-foreground">
        <path d="M8 14H88L60 50V82H36V50Z" />
        <path d="M160 30h72v36h-72z" />
      </g>
      <g className="fill-foreground">
        <circle cx="24" cy="24" r="3" /><circle cx="40" cy="22" r="3" /><circle cx="58" cy="25" r="3" /><circle cx="72" cy="22" r="3" />
        <circle cx="48" cy="66" r="4" />
        <path d="M176 42h12v12h-12zM204 42h12v12h-12z" />
      </g>
      <path className="stroke-primary" strokeDasharray="3 4" d="M60 66H160" />
    </>
  ),
  "rate-of-change": (
    <>
      <g className="stroke-foreground">
        <circle cx="46" cy="48" r="32" />
        <path d="M46 48V22M46 48L64 58" />
        <circle cx="196" cy="48" r="32" />
        <path d="M196 48V20" />
      </g>
      <circle className="fill-foreground" cx="46" cy="48" r="4" />
      <circle className="fill-foreground" cx="196" cy="48" r="4" />
      <path className="stroke-primary" strokeDasharray="3 4" d="M78 48H164" />
    </>
  ),
  // Marks on the left reach the record on the right. The open mark leaves no trace, so nothing reaches it.
  trace: (
    <>
      <g className="fill-foreground">
        <circle cx="16" cy="30" r="5" />
        <circle cx="38" cy="38" r="5" />
        <circle cx="58" cy="50" r="5" />
      </g>
      <circle className="stroke-foreground" cx="80" cy="66" r="5" strokeDasharray="2 3" />
      <g className="stroke-foreground">
        <path d="M168 20h64v56h-64z" />
        <path d="M178 34H222M178 46H222M178 58H206" />
      </g>
      <circle className="stroke-foreground" cx="222" cy="66" r="5" strokeDasharray="2 3" />
      <path className="stroke-primary" strokeDasharray="3 4" d="M63 50H168M43 38H168" />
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
