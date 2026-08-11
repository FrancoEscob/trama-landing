import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Handshake, Ruler, Users } from "lucide-react";

const claims = [
  {
    icon: Ruler,
    title: "Sin precios públicos",
    body: "Cada operación es distinta. Cotizamos después de entender tu trama, no con una lista genérica.",
  },
  {
    icon: CheckCircle2,
    title: "Diagnóstico a medida",
    body: "Empezamos por dónde duele: inbox, turnos, cobros, reportes. Después armamos el tejido.",
  },
  {
    icon: Users,
    title: "Para dueños de PyME",
    body: "Hablamos en lenguaje de operación, no de slides de tech. Decisión del dueño, no del comité.",
  },
  {
    icon: Handshake,
    title: "Trabajo a medida",
    body: "No hay checkout self-serve. Es consultoría de alto ticket con handoff claro al equipo.",
  },
] as const;

const rubros = [
  "Clínicas / salud",
  "Estudios profesionales",
  "Comercio / retail",
  "Servicios de campo",
  "Educación / academias",
] as const;

export function TrustSection() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="border-t-2 border-border bg-canvas"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <p className="label-ui text-ink/55">Confianza real</p>
          <h2
            id="trust-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Prueba sin logos inventados.
          </h2>
          <p className="mt-4 text-lg text-ink/75">
            No te mostramos Fortune 500 ni testimonios de cartón. Te mostramos
            cómo trabajamos y para quién tiene sentido Trama.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2">
          {claims.map(({ icon: Icon, title, body }) => (
            <li
              key={title}
              className="border-hard bg-section p-6 shadow-neo-sm sm:p-8"
            >
              <div className="flex h-11 w-11 items-center justify-center border-hard bg-canvas shadow-neo-sm">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-14 border-hard bg-canvas p-6 shadow-neo sm:p-8">
          <p className="label-ui text-ink/55">Rubros que atendemos</p>
          <p className="mt-2 max-w-xl text-sm text-ink/70">
            Empezamos por verticales con fricción operativa clara. Si tu rubro no
            está, igual podés pedir diagnóstico.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {rubros.map((rubro) => (
              <Badge key={rubro} variant="outline">
                {rubro}
              </Badge>
            ))}
            <Badge variant="yellow">Otro · a medida</Badge>
          </div>
        </div>
      </div>
    </section>
  );
}
