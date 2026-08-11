import type { CatalogItem, CatalogTag, FilterTag } from "./types";

/**
 * Pure filter: given catalog items and an active tag, return visible items.
 * "todos" returns all items (preserving order). Unknown tags return empty.
 */
export function filterCatalog(
  items: CatalogItem[],
  activeTag: FilterTag,
): CatalogItem[] {
  if (activeTag === "todos") {
    return [...items];
  }

  return items.filter((item) => item.tags.includes(activeTag as CatalogTag));
}

export function isEmptyFilterResult(visible: CatalogItem[]): boolean {
  return visible.length === 0;
}
