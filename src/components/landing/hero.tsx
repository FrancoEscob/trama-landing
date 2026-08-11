"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function WindowChrome({
  title,
  accent = "pink",
  children,
  className,
}: {
  title: string;
  accent?: "pink" | "green" | "yellow";
  children: ReactNode;
  className?: string;
}) {
  const bar =
    accent === "green"
      ? "bg-green"
      : accent === "yellow"
        ? "bg-yellow"
        : "bg-pink";

  return (
    <div
      className={cn(
        "overflow-hidden border-hard bg-canvas shadow-neo",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-2 border-b-2 border-border px-3 py-2",
          bar,
        )}
      >
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full border-2 border-border bg-canvas" />
          <span className="h-2.5 w-2.5 rounded-full border-2 border-border bg-canvas" />
          <span className="h-2.5 w-2.5 rounded-full border-2 border-border bg-canvas" />
        </span>
        <span className="label-ui truncate text-[0.65rem] text-ink/80">
          {title}
        </span>
      </div>
      <div className="p-3 sm:p-4">{children}</div>
    </div>
  );
}

function OpsMock() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <WindowChrome title="ops · trama" accent="pink" className="relative z-10">
        <div className="space-y-3">
          <div className="flex items-start gap-2">
            <span className="mt-0.5 label-ui shrink-0 border-hard bg-green px-1.5 py-0.5 text-[0.6rem]">
              Agente
            </span>
            <div className="flex-1 border-hard bg-section px-3 py-2 text-sm">
              Hola, soy el hilo de WhatsApp. ¿Confirmamos la cita de mañana a las
              10?
            </div>
          </div>
          <div className="flex items-start justify-end gap-2">
            <div className="max-w-[85%] border-hard bg-pink/30 px-3 py-2 text-sm">
              Sí, y recordale el saldo pendiente de $45.000
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="border-hard bg-canvas p-2 shadow-neo-sm">
              <p className="label-ui text-[0.6rem] text-ink/50">Agenda</p>
              <p className="mt-1 text-sm font-medium">10:00 · López</p>
              <p className="text-xs text-ink/60">Confirmado</p>
            </div>
            <div className="border-hard bg-canvas p-2 shadow-neo-sm">
              <p className="label-ui text-[0.6rem] text-ink/50">Cobro</p>
              <p className="mt-1 text-sm font-medium">$45.000</p>
              <p className="text-xs text-ink/60">Recordatorio en cola</p>
            </div>
          </div>
        </div>
      </WindowChrome>

      <WindowChrome
        title="hilos activos"
        accent="green"
        className="absolute -bottom-6 -right-2 z-0 w-[72%] max-w-xs rotate-2 opacity-95 sm:-right-4 sm:w-[65%]"
      >
        <ul className="space-y-1.5 text-xs sm:text-sm">
          <li className="flex items-center justify-between gap-2 border-hard bg-section px-2 py-1.5">
            <span>WhatsApp · turno</span>
            <Badge variant="green" className="text-[0.55rem]">
              On
            </Badge>
          </li>
          <li className="flex items-center justify-between gap-2 border-hard bg-section px-2 py-1.5">
            <span>Agenda · slots</span>
            <Badge variant="yellow" className="text-[0.55rem]">
              On
            </Badge>
          </li>
          <li className="flex items-center justify-between gap-2 border-hard bg-section px-2 py-1.5">
            <span>Cobros · follow-up</span>
            <Badge variant="pink" className="text-[0.55rem]">
              On
            </Badge>
          </li>
        </ul>
      </WindowChrome>
    </div>
  );
}

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b-2 border-border bg-canvas"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-xl"
        >
          <p className="label-ui text-ink/55">Consultoría · PyME · LATAM</p>
          <h1
            id="hero-heading"
            className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
          >
            Agentes de IA modulares que se tejen a tu operación.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink/80 sm:text-lg">
            Para dueños de PyME que viven en WhatsApp, la agenda y los cobros.
            Diseñamos agentes a medida que se enganchan a tu operación real —
            sin hype, con entregables claros y un diagnóstico primero.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#diagnostico"
              className={cn(buttonVariants({ variant: "primary", size: "lg" }))}
            >
              Pedir diagnóstico
            </Link>
            <Link
              href="#packs"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              Ver packs
            </Link>
          </div>
          <p className="mt-5 text-sm text-ink/55">
            Sin compromiso · cupos limitados este mes
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
          className="relative pb-10 lg:pb-6"
        >
          <OpsMock />
        </motion.div>
      </div>
    </section>
  );
}
