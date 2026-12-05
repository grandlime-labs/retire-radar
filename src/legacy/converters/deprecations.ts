/**
 * OpenAI model shutdowns for the legacy Evals / prompt-object converters.
 * Built from the OpenAI model entries in data/deprecations.json (official
 * deprecations page, https://developers.openai.com/api/docs/deprecations).
 * This is a snapshot, not a live feed: always re-check the page, and prefer the
 * `shutdown_date` field returned by `GET /v1/models`. The CLI never calls the network for this.
 */
import { DATA } from "../../scanner/index";

export interface Shutdown {
  ids: string[];
  date: string; // YYYY-MM-DD
  replacement?: string;
}

export const DEPRECATIONS_CHECKED = DATA.data_date;
export const DEPRECATIONS_SOURCE =
  DATA.sources?.openai ?? "https://developers.openai.com/api/docs/deprecations";

export const SHUTDOWNS: Shutdown[] = (() => {
  const groups = new Map<string, Shutdown>();
  for (const e of DATA.entries) {
    if (e.provider !== "openai" || e.kind !== "model") continue;
    const key = `${e.retire_date}\0${e.replacement}`;
    const g = groups.get(key) ?? { ids: [], date: e.retire_date, replacement: e.replacement || undefined };
    g.ids.push(e.item);
    groups.set(key, g);
  }
  for (const g of groups.values()) g.ids.sort((a, b) => a.localeCompare(b));
  return [...groups.values()].sort((a, b) => a.date.localeCompare(b.date) || a.ids[0].localeCompare(b.ids[0]));
})();

export interface ShutdownInfo {
  model: string;
  date: string;
  replacement?: string;
  alreadyShutDown: boolean;
}

export function lookupShutdown(model: string | undefined, now: Date = new Date()): ShutdownInfo | undefined {
  if (!model) return undefined;
  const m = model.trim();
  for (const s of SHUTDOWNS) {
    if (s.ids.includes(m)) {
      return { model: m, date: s.date, replacement: s.replacement, alreadyShutDown: new Date(s.date + "T00:00:00Z").getTime() <= now.getTime() };
    }
  }
  return undefined;
}

/**
 * First concrete model id inside a replacement string like "a or b" (for --replace-deprecated).
 * Ignores prose such as "No one-to-one replacement" or "Image generation guide".
 */
export function firstReplacementId(replacement?: string): string | undefined {
  if (!replacement) return undefined;
  const m = replacement.match(/[a-z0-9][a-z0-9._-]*/i);
  if (!m) return undefined;
  const id = m[0];
  if (!/[._-]/.test(id) && !/^(o\d+|gpt\d+)$/i.test(id)) return undefined;
  return id;
}
