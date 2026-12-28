import { useLocation, useSearch } from "wouter";
import type { Volume } from "./types";

const lenses = ["plates", "projects", "practices", "tenx"] as const;
export type Lens = (typeof lenses)[number];
type State = { at: string | null; lens: string | null; part: string | null; view: string | null };

/** The map's whole view (date, lens, open part) lives in the link, so reload, share and Back all work. */
export function useMapUrl(volume: Volume) {
  const search = new URLSearchParams(useSearch());
  const [, navigate] = useLocation();

  const state: State = { at: search.get("at"), lens: search.get("lens"), part: search.get("part"), view: search.get("view") };
  const found = volume.snapshots.findIndex((s) => s.id === state.at);
  const t = found === -1 ? volume.snapshots.length - 1 : found;

  const query = (next: Partial<State>) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(next)) if (value) params.set(key, value);
    const text = params.toString();
    return text && `?${text}`;
  };
  const at = found === -1 ? null : state.at;

  return {
    t,
    lens: lenses.find((l) => l === state.lens) ?? "plates",
    part: volume.parts.some((p) => p.id === state.part) ? state.part : null,
    /** "plate", "flat" or "players" when the link names one, otherwise null and the page picks by screen width. */
    view: state.view === "plate" || state.view === "flat" || state.view === "players" ? state.view : null,
    /** A link to this volume's map at the current date. */
    mapHref: (part?: string) => volume.path + query({ at, part }),
    plateHref: (id: string) => `${volume.path}/plates/${id}${query({ at })}`,
    go: (patch: Partial<State>, replace = false) => navigate(volume.path + query({ ...state, ...patch }), { replace }),
  };
}
