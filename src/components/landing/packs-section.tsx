import Link from "next/link";
import { CatalogCard } from "@/components/landing/catalog-card";
import { PACKS } from "@/lib/catalog/data";

export function PacksSection() {
  return (
    <section
      id="packs"
      aria-labelledby="packs-heading"
      className="scroll-mt-24 bg-section"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <header className="max-w-2xl">
          <p className="label-ui text-ink/55">Por rubro</p>
          <h2
            id="packs-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Packs por industria
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink/75 sm:text-lg">
            Empezá por tu rubro. Cada pack combina agentes que ya encajan en esa
            operación típica — clínicas, estudios, retail, campo o academias.
            Después lo ajustamos en el diagnóstico.
          </p>
        </header>

        <ul className="mt-10 grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PACKS.map((item) => (
            <li key={item.id}>
              <CatalogCard item={item} />
            </li>
          ))}
        </ul>

        <footer className="mt-12 flex flex-col items-start gap-3 border-hard bg-canvas px-5 py-6 shadow-neo-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-ink/80">
            ¿Tu rubro no está listado? Igual te tejiemos una combinación a
            medida — el pack es solo el punto de partida.
          </p>
          <Link
            href="#diagnostico"
            className="label-ui inline-flex shrink-0 items-center justify-center border-hard bg-pink px-5 py-3 text-[0.7rem] text-ink shadow-neo-sm transition-all duration-150 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-neo-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            Pedir diagnóstico
          </Link>
        </footer>
      </div>
    </section>
  );
}
