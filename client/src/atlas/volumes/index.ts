import type { Volume } from "../types";
import { ai } from "./ai";

export const volumes: readonly Volume[] = [ai];
export const unopened = ["Payments", "Ads", "Life"] as const;
