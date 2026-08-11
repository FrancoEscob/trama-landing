"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#como-funciona", label: "Oferta" },
  { href: "#agentes", label: "Agentes" },
  { href: "#packs", label: "Packs" },
  { href: "#proceso", label: "Proceso" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-border bg-canvas">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl"
        >
          Trama
        </Link>

        <nav
          aria-label="Principal"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={`${link.href}-${link.label}`}
              href={link.href}
              className="label-ui px-3 py-2 text-ink/70 transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="#diagnostico"
            className={cn(buttonVariants({ variant: "primary", size: "sm" }))}
          >
            Pedir diagnóstico
          </Link>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden />
          ) : (
            <Menu className="h-5 w-5" aria-hidden />
          )}
        </Button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t-2 border-border bg-canvas md:hidden"
        >
          <nav
            aria-label="Móvil"
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6"
          >
            {navLinks.map((link) => (
              <Link
                key={`m-${link.href}-${link.label}`}
                href={link.href}
                className="label-ui px-3 py-3 text-ink/80 transition-colors hover:bg-section hover:text-ink"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#diagnostico"
              className={cn(
                buttonVariants({ variant: "primary", size: "default" }),
                "mt-2 w-full",
              )}
              onClick={() => setOpen(false)}
            >
              Pedir diagnóstico
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
