import { useSyncExternalStore } from "react";

/** True while the media query matches. Read synchronously, so the first paint is already right. */
export function useMedia(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", notify);
      return () => list.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
  );
}

/** Below this width the flat map's boxes stack, so its lines can no longer be drawn cleanly. */
export const NARROW = "(max-width: 47.99rem)";
