"use client";

import { useMemo, useState } from "react";
import { CatalogCard } from "@/components/landing/catalog-card";
import { AGENTS, AGENT_FILTER_TAGS } from "@/lib/catalog/data";
import {
  filterCatalog,
  isEmptyFilterResult,
} from "@/lib/catalog/filter";
import type { FilterTag } from "@/lib/catalog/types";
import { cn } from "@/lib/utils";

export function AgentsSection() {
  const [activeTag, setActiveTag] = useState<FilterTag>("todos");

  const visible = useMemo(
    () => filterCatalog(AGENTS, activeTag),
    [activeTag],
  );
  const empty = isEmptyFilterResult(visible);

  return (
    <section
      id="agentes"
      aria-labelledby="agentes-heading"
      className="scroll-mt-24 bg-section"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <header className="max-w-2xl">
          <p className="label-ui text-ink/55">Catálogo</p>
          <h2
            id="agentes-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Agentes principales
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink/75 sm:text-lg">
            Módulos que se tejen a tu operación: inbox, agenda, cobros, reportes.
            Cada uno resuelve un tramo concreto — no un bot genérico que promete
            todo y no cierra nada.
          </p>
        </header>

        <div
          role="toolbar"
          aria-label="Filtrar agentes por área"
          className="mt-8 flex flex-wrap gap-2"
        >
          {AGENT_FILTER_TAGS.map((tag) => {
            const isActive = activeTag === tag.id;
            return (
              <button
                key={tag.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTag(tag.id)}
                className={cn(
                  "label-ui border-hard px-3 py-2 text-[0.65rem] transition-all duration-150",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-section",
                  isActive
                    ? "bg-pink text-ink shadow-neo-sm"
                    : "bg-canvas text-ink/80 hover:bg-green/40 hover:text-ink",
                )}
              >
                {tag.label}
              </button>
            );
          })}
        </div>

        {empty ? (
          <p
            role="status"
            className="mt-10 border-hard bg-canvas px-5 py-8 text-center text-base text-ink/75 shadow-neo-sm"
          >
            Ningún agente con ese filtro. Probá otro tag o volvé a{" "}
            <button
              type="button"
              onClick={() => setActiveTag("todos")}
              className="font-medium text-ink underline decoration-pink decoration-2 underline-offset-2"
            >
              Todos
            </button>
            .
          </p>
        ) : (
          <ul className="mt-10 grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => (
              <li key={item.id}>
                <CatalogCard item={item} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
