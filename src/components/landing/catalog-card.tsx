import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { CatalogItem, CatalogTag } from "@/lib/catalog/types";

const TAG_LABELS: Record<CatalogTag, string> = {
  operaciones: "Operaciones",
  ventas: "Ventas",
  finanzas: "Finanzas",
  atencion: "Atención",
  admin: "Admin",
  integracion: "Integración",
  escala: "Escala",
};

export interface CatalogCardProps {
  item: CatalogItem;
  className?: string;
}

export function CatalogCard({ item, className }: CatalogCardProps) {
  const showIncludes =
    item.kind === "pack" && item.includes && item.includes.length > 0;

  return (
    <article
      className={cn(
        "flex h-full flex-col gap-3 border-hard bg-canvas p-4 shadow-neo-sm transition-all duration-150",
        "hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-neo-hover",
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-ink">
          {item.name}
        </h3>
        <Badge variant="green" className="shrink-0">
          {item.badge}
        </Badge>
      </div>

      <p className="text-sm leading-relaxed text-ink/80">{item.outcome}</p>

      {showIncludes ? (
        <div className="mt-auto">
          <p className="label-ui mb-2 text-[0.6rem] text-ink/50">Incluye</p>
          <ul className="flex flex-wrap gap-1.5">
            {item.includes!.map((name) => (
              <li key={name}>
                <span className="inline-flex border-hard bg-section px-2 py-0.5 text-[0.7rem] leading-tight text-ink/85">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div
        className={cn(
          "flex flex-wrap gap-1.5",
          showIncludes ? "pt-1" : "mt-auto",
        )}
      >
        {item.tags.map((tag) => (
          <Badge key={tag} variant="outline" className="text-[0.6rem]">
            {TAG_LABELS[tag]}
          </Badge>
        ))}
      </div>
    </article>
  );
}
