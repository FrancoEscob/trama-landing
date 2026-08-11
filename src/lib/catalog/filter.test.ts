import { describe, expect, it } from "vitest";
import { AGENTS } from "./data";
import { filterCatalog, isEmptyFilterResult } from "./filter";
import type { CatalogItem } from "./types";

const sample: CatalogItem[] = AGENTS;

describe("filterCatalog", () => {
  it("returns all items when tag is todos", () => {
    const visible = filterCatalog(sample, "todos");
    expect(visible).toHaveLength(sample.length);
    expect(visible.map((i) => i.id)).toEqual(sample.map((i) => i.id));
  });

  it("filters by tag operaciones", () => {
    const visible = filterCatalog(sample, "operaciones");
    expect(visible.length).toBeGreaterThan(0);
    expect(visible.every((i) => i.tags.includes("operaciones"))).toBe(true);
  });

  it("filters by tag finanzas", () => {
    const visible = filterCatalog(sample, "finanzas");
    expect(visible.map((i) => i.id)).toContain("cobros-followup");
    expect(visible.every((i) => i.tags.includes("finanzas"))).toBe(true);
  });

  it("returns empty array when no item matches", () => {
    const soloAdmin: CatalogItem[] = [
      {
        id: "x",
        name: "X",
        outcome: "o",
        tags: ["admin"],
        badge: "b",
        kind: "agent",
      },
    ];
    const visible = filterCatalog(soloAdmin, "ventas");
    expect(visible).toEqual([]);
    expect(isEmptyFilterResult(visible)).toBe(true);
  });

  it("does not mutate the original array", () => {
    const copy = [...sample];
    filterCatalog(sample, "atencion");
    expect(sample).toEqual(copy);
  });
});
