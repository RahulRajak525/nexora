import type { SearchItem } from "@/types";

export const normalizeQuery = (q: string) => q.toLowerCase().replace(/[-_]/g, " ").replace(/\s+/g, " ").trim();

export interface SearchResult {
  item: SearchItem;
  score: number;
}

/**
 * Every word must appear somewhere; matches in the name rank highest.
 * Phase 2 can swap this for a search API with the same inputs and outputs.
 */
export function searchItems(index: SearchItem[], query: string) {
  const words = normalizeQuery(query).split(" ").filter(Boolean);
  if (!words.length) return [];

  const results: SearchResult[] = [];
  for (const item of index) {
    const name = item.name.toLowerCase();
    const facets = `${item.category} ${item.brand}`.toLowerCase();
    const haystack = `${name} ${item.tagline.toLowerCase()} ${facets} ${item.keywords}`;
    if (!words.every((w) => haystack.includes(w))) continue;

    let score = 0;
    for (const w of words) {
      if (name.startsWith(w)) score += 6;
      else if (name.includes(w)) score += 4;
      if (facets.includes(w)) score += 2;
      if (item.tagline.toLowerCase().includes(w)) score += 1;
    }
    results.push({ item, score });
  }
  return results.sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name));
}

/** Split text into parts, flagging the ones that match a query word. */
export function highlightParts(text: string, query: string) {
  const words = normalizeQuery(query).split(" ").filter(Boolean);
  if (!words.length) return [{ text, match: false }];
  const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`(${escaped.join("|")})`, "gi");
  return text
    .split(pattern)
    .filter(Boolean)
    .map((part) => ({ text: part, match: words.includes(part.toLowerCase()) }));
}

/** Categories (or any named links) whose name matches every query word. */
export function matchNamed<T extends { name: string }>(items: T[], query: string): T[] {
  const words = normalizeQuery(query).split(" ").filter(Boolean);
  if (!words.length) return [];
  return items.filter((item) => {
    const name = normalizeQuery(item.name);
    // "phone" finds Smartphones, "tv" finds Televisions via the slug.
    const slug = "slug" in item ? normalizeQuery(String((item as { slug: unknown }).slug)) : "";
    return words.every((w) => name.includes(w) || slug.includes(w));
  });
}
