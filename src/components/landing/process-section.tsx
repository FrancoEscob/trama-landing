import Link from "next/link";
import {
  Compass,
  DraftingCompass,
  Rocket,
  Waypoints,
  type LucideIcon,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const phases: {
  n: string;
  title: string;
  body: string;
  icon: LucideIcon;
}[] = [
  {
    n: "01",
    title: "Discovery",
    body: "Entendemos tu día a día: dónde se traban pedidos, cobros y reportes. Sin brief de PowerPoint vacío.",
    icon: Compass,
  },
  {
    n: "02",
    title: "Diseño de trama",
    body: "Armamos el mapa de agentes, integraciones y reglas humanas. Custom: no hay catálogo de un clic.",
    icon: DraftingCompass,
  },
  {
    n: "03",
    title: "Implementación",
    body: "Tejemos canales (WhatsApp, CRM, agenda) y probamos con casos reales de tu operación.",
    icon: Rocket,
  },
  {
    n: "04",
    title: "Handoff / operación",
    body: "Dejamos playbooks, escalamiento y métricas de dueño. La trama sigue corriendo con tu equipo.",
    icon: Waypoints,
  },
];

export function ProcessSection() {
  return (
    <section
      id="proceso"
      aria-labelledby="proceso-heading"
      className="scroll-mt-24 border-t-2 border-border bg-canvas"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="label-ui text-ink/55">Proceso</p>
            <h2
              id="proceso-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Engagement de alto ticket, no un SKU self-serve.
            </h2>
            <p className="mt-4 text-lg text-ink/75">
              Cada trama se diseña e implementa a medida. No hay planes de
              suscripción en la landing: hay un camino de consultoría con
              handoff claro.
            </p>
          </div>

          <Link
            href="#diagnostico"
            className={cn(
              buttonVariants({ variant: "primary", size: "lg" }),
              "w-fit shrink-0",
            )}
          >
            Pedí tu diagnóstico
          </Link>
        </div>

        <ol className="mt-14 grid gap-6 sm:grid-cols-2">
          {phases.map(({ n, title, body, icon: Icon }) => (
            <li
              key={n}
              className="flex gap-5 border-hard bg-section p-6 shadow-neo-sm sm:p-8"
            >
              <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center border-hard bg-canvas shadow-neo-sm">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <div className="min-w-0">
                <p className="label-ui text-ink/45">Fase {n}</p>
                <h3 className="mt-1 font-display text-xl font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  {body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col items-start gap-4 border-hard bg-yellow/40 p-6 shadow-neo sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-xl">
            <p className="font-display text-xl font-semibold tracking-tight">
              ¿Listo para mapear tu operación?
            </p>
            <p className="mt-1 text-sm text-ink/75">
              El diagnóstico es el primer paso. Sin precios públicos, sin
              checkout genérico.
            </p>
          </div>
          <Link
            href="#diagnostico"
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "shrink-0",
            )}
          >
            Ir al diagnóstico
          </Link>
        </div>
      </div>
    </section>
  );
}
