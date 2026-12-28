// Shapes are shared by every volume: two plates are twins when they name the same one.
export const shapes = {
  "fixed-capacity": "Fixed capacity, chosen contents",
  handover: "The handover is where things get lost",
  "measure-not-thing": "The measure is not the thing",
  "cheap-filter": "Cheap filter before costly judgment",
  "rate-of-change": "Split things by how fast they change",
  trace: "Only what leaves a trace can be learned",
} as const;

export type ShapeId = keyof typeof shapes;

// Shapes that are not the same but sit close, listed both ways on a plate.
export const near: readonly (readonly [ShapeId, ShapeId])[] = [["trace", "measure-not-thing"]];
