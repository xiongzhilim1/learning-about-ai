import type { Volume } from "../../types";
import { links, parts, snapshots, verdicts, zones } from "./map";
import { plates } from "./plates";

export const ai: Volume = {
  id: "ai",
  path: "/atlas/ai",
  numeral: "I",
  name: "AI",
  summary: "How an AI system is made and how it runs, drawn as a machine.",
  headline: "How an AI system is made, and how it runs.",
  zones,
  snapshots,
  parts,
  links,
  plates,
  // Both wait for real entries. Empty lists stay hidden on the page.
  projects: [],
  practices: [],
  verdicts,
};
