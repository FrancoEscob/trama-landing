import { CatalogCard } from "@/components/landing/catalog-card";
import { COMPLEMENTS } from "@/lib/catalog/data";

export function ComplementsSection() {
  return (
    <section
      id="complementos"
      aria-labelledby="complementos-heading"
      className="bg-canvas"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <header className="max-w-2xl">
          <p className="label-ui text-ink/55">Capas</p>
          <h2
            id="complementos-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Complementos
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink/75 sm:text-lg">
            Capas que se enganchan a los agentes: el canal donde ya te escriben,
            el CRM, la facturación o el dashboard del dueño. Sin rehacer la trama
            cada vez que crece el negocio.
          </p>
        </header>

        <ul className="mt-10 grid list-none grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COMPLEMENTS.map((item) => (
            <li key={item.id}>
              <CatalogCard item={item} className="bg-section" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
