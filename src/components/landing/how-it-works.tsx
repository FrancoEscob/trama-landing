import {
  ClipboardList,
  Network,
  Settings2,
  type LucideIcon,
} from "lucide-react";

const steps: {
  n: string;
  title: string;
  body: string;
  icon: LucideIcon;
  accent: string;
}[] = [
  {
    n: "01",
    title: "Diagnóstico",
    body: "Mapeamos tu operación real: canales, fugas y qué vale la pena automatizar. Salís con un mapa, no con un pitch genérico.",
    icon: ClipboardList,
    accent: "bg-pink",
  },
  {
    n: "02",
    title: "Tejido de agentes",
    body: "Diseñamos la trama: agentes modulares, reglas y handoffs humanos. Todo a medida de tu PyME, sin SKU self-serve.",
    icon: Network,
    accent: "bg-green",
  },
  {
    n: "03",
    title: "Operación",
    body: "Implementamos, entrenamos al equipo y dejamos la trama corriendo. Seguimiento de alto ticket, no un bot suelto en el chat.",
    icon: Settings2,
    accent: "bg-yellow",
  },
];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-heading"
      className="scroll-mt-24 border-t-2 border-border bg-section"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <p className="label-ui text-ink/55">Cómo funciona</p>
          <h2
            id="como-funciona-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Tres pasos. Camino de consultoría.
          </h2>
          <p className="mt-4 text-lg text-ink/75">
            No es un marketplace de bots. Es un engagement de alto ticket:
            diagnosticamos, tejemos e implementamos con vos.
          </p>
        </div>

        <ol className="mt-14 grid gap-8 lg:grid-cols-3 lg:gap-6">
          {steps.map(({ n, title, body, icon: Icon, accent }, index) => (
            <li key={n} className="relative flex flex-col">
              {index < steps.length - 1 ? (
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-8 left-[calc(50%+2rem)] hidden h-0.5 w-[calc(100%-1.5rem)] bg-border lg:block"
                />
              ) : null}

              <div className="border-hard bg-canvas p-6 shadow-neo sm:p-8">
                <div className="flex items-center gap-4">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center border-hard ${accent} shadow-neo-sm`}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="label-ui text-ink/45">{n}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">
                  {body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
