import { viewAt } from "@/atlas/history";
import { layoutPlate } from "@/atlas/plateLayout";
import { ai } from "@/atlas/volumes/ai";
import type { AiPartId } from "@/atlas/volumes/ai/map";
import type { ZoneId } from "@/atlas/types";

/** A part of the AI map as it stands today, with the number the map gives it. */
export type MapPart = { id: AiPartId; n: number; name: string; note?: string; zone: ZoneId };

const now = viewAt(ai, ai.snapshots.length - 1);
// The same numbering the map draws, so a chip's number matches the plate.
const numbers = new Map(layoutPlate(now.parts, ai.zones).figures.map((f) => [f.id, f.n]));

export const mapParts: MapPart[] = now.parts
  .map((p) => ({ id: p.id as AiPartId, n: numbers.get(p.id)!, name: p.name, note: p.note, zone: p.zone }))
  .sort((a, b) => a.n - b.n);
export const mapZones = ai.zones;
export const mapPath = ai.path;

export const mapPart = (id: AiPartId) => mapParts.find((p) => p.id === id)!;
export const partHref = (id: AiPartId) => `${ai.path}?part=${id}`;

/** Parts in map order, without repeats. */
export const union = (lists: AiPartId[][]) => mapParts.filter((p) => lists.some((l) => l.includes(p.id))).map((p) => p.id);
