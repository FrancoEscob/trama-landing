import Link from "next/link";

const links = [
  { href: "#agentes", label: "Agentes" },
  { href: "#packs", label: "Packs" },
  { href: "#proceso", label: "Proceso" },
  { href: "#diagnostico", label: "Diagnóstico" },
];

export function Footer() {
  return (
    <footer className="border-t-2 border-border bg-section">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-2xl font-semibold tracking-tight">
            Trama
          </p>
          <p className="mt-2 text-sm text-ink/75">
            Agentes de IA modulares que se tejen a tu operación. Consultoría de
            alto ticket para dueños de PyME.
          </p>
        </div>

        <nav aria-label="Pie de página" className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="label-ui text-ink/70 transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="text-sm text-ink/60">
          <p className="label-ui text-ink/50">Legal</p>
          <p className="mt-2">Privacidad (placeholder)</p>
          <p>Términos (placeholder)</p>
          <p className="mt-4 text-xs">
            © {new Date().getFullYear()} Trama. Demo de clase — no es un cliente
            real.
          </p>
        </div>
      </div>
    </footer>
  );
}
