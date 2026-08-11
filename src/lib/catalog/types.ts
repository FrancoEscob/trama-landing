export type CatalogTag =
  | "operaciones"
  | "ventas"
  | "finanzas"
  | "atencion"
  | "admin"
  | "integracion"
  | "escala";

export interface CatalogItem {
  id: string;
  name: string;
  outcome: string;
  tags: CatalogTag[];
  badge: string;
  kind: "agent" | "complement" | "pack";
  /** Pack-only: agent names this pack combines */
  includes?: string[];
}

export type FilterTag = CatalogTag | "todos";
