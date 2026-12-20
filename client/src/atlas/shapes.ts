// Shapes are shared by every volume: two plates are twins when they name the same one.
export const shapes = {
  "fixed-capacity": "Fixed capacity, chosen contents",
  "inheriting-layers": "Layers that inherit from above",
  handover: "The handover is where things get lost",
} as const;

export type ShapeId = keyof typeof shapes;
