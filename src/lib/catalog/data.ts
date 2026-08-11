import type { CatalogItem, FilterTag } from "./types";

export const AGENTS: CatalogItem[] = [
  {
    id: "recepcion-inbox",
    name: "Recepción / Inbox",
    outcome: "Centraliza mensajes y clasifica pedidos sin que se pierdan en el chat.",
    tags: ["operaciones", "atencion"],
    badge: "Incluye en diagnóstico",
    kind: "agent",
  },
  {
    id: "agenda-turnos",
    name: "Agenda y turnos",
    outcome: "Confirma, reprograma y reduce no-shows sin perseguir al cliente.",
    tags: ["operaciones", "atencion"],
    badge: "Incluye en diagnóstico",
    kind: "agent",
  },
  {
    id: "cobros-followup",
    name: "Cobros y follow-up",
    outcome: "Recuerda pagos y cierra conversaciones abiertas con tono humano.",
    tags: ["finanzas", "ventas"],
    badge: "Incluye en diagnóstico",
    kind: "agent",
  },
  {
    id: "reportes-operativos",
    name: "Reportes operativos",
    outcome: "Resume la semana en lenguaje de dueño: qué se movió y qué se trabó.",
    tags: ["operaciones", "admin"],
    badge: "Incluye en diagnóstico",
    kind: "agent",
  },
  {
    id: "atencion-postventa",
    name: "Atención postventa",
    outcome: "Resuelve reclamos frecuentes y escala solo lo que importa.",
    tags: ["atencion", "ventas"],
    badge: "Incluye en diagnóstico",
    kind: "agent",
  },
  {
    id: "documentos-compliance",
    name: "Documentos y compliance ligero",
    outcome: "Ordena formularios, consentimientos y archivos que hoy viven en drive caótico.",
    tags: ["admin", "operaciones"],
    badge: "Incluye en diagnóstico",
    kind: "agent",
  },
];

export const COMPLEMENTS: CatalogItem[] = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    outcome: "Canal donde ya te escriben tus clientes, conectado a los agentes.",
    tags: ["integracion", "atencion"],
    badge: "Incluye en diagnóstico",
    kind: "complement",
  },
  {
    id: "crm-sync",
    name: "CRM sync",
    outcome: "Sincroniza contactos y estados para no duplicar trabajo en planillas.",
    tags: ["integracion", "ventas"],
    badge: "Incluye en diagnóstico",
    kind: "complement",
  },
  {
    id: "facturacion",
    name: "Facturación",
    outcome: "Dispara o recuerda emisión de comprobantes cuando el cobro cierra.",
    tags: ["finanzas", "integracion"],
    badge: "Incluye en diagnóstico",
    kind: "complement",
  },
  {
    id: "multi-sucursal",
    name: "Multi-sucursal",
    outcome: "Misma trama de agentes, reglas por sede o equipo.",
    tags: ["escala", "operaciones"],
    badge: "Incluye en diagnóstico",
    kind: "complement",
  },
  {
    id: "escalamiento-humano",
    name: "Escalamiento humano",
    outcome: "Pasa el hilo a una persona con contexto cuando el bot no alcanza.",
    tags: ["atencion", "operaciones"],
    badge: "Incluye en diagnóstico",
    kind: "complement",
  },
  {
    id: "dashboard-dueno",
    name: "Dashboard dueño",
    outcome: "Vista simple de volumen, tiempos y fugas sin mirar diez tabs.",
    tags: ["admin", "operaciones"],
    badge: "Incluye en diagnóstico",
    kind: "complement",
  },
];

export const PACKS: CatalogItem[] = [
  {
    id: "pack-clinicas",
    name: "Clínicas / salud",
    outcome: "Turnos, recepción y follow-up post consulta sin saturar al mostrador.",
    tags: ["atencion", "operaciones"],
    badge: "Incluye en diagnóstico",
    kind: "pack",
    includes: [
      "Recepción / Inbox",
      "Agenda y turnos",
      "Atención postventa",
      "Documentos y compliance ligero",
    ],
  },
  {
    id: "pack-estudios",
    name: "Estudios profesionales",
    outcome: "Legal o contable: inbox, documentos y cobros sin perseguir al cliente.",
    tags: ["admin", "finanzas"],
    badge: "Incluye en diagnóstico",
    kind: "pack",
    includes: [
      "Recepción / Inbox",
      "Documentos y compliance ligero",
      "Cobros y follow-up",
      "Reportes operativos",
    ],
  },
  {
    id: "pack-comercio",
    name: "Comercio / retail",
    outcome: "Consultas de stock, postventa y cobros que no se pierden en el chat del día.",
    tags: ["ventas", "atencion"],
    badge: "Incluye en diagnóstico",
    kind: "pack",
    includes: [
      "Recepción / Inbox",
      "Cobros y follow-up",
      "Atención postventa",
      "Reportes operativos",
    ],
  },
  {
    id: "pack-campo",
    name: "Servicios de campo",
    outcome: "Agenda de visitas, reportes y cobros para equipos que salen de la oficina.",
    tags: ["operaciones", "finanzas"],
    badge: "Incluye en diagnóstico",
    kind: "pack",
    includes: [
      "Agenda y turnos",
      "Reportes operativos",
      "Cobros y follow-up",
      "Recepción / Inbox",
    ],
  },
  {
    id: "pack-educacion",
    name: "Educación / academias",
    outcome: "Inscripciones, recordatorios y follow-up de pagos de cuotas o cursos.",
    tags: ["atencion", "finanzas"],
    badge: "Incluye en diagnóstico",
    kind: "pack",
    includes: [
      "Agenda y turnos",
      "Cobros y follow-up",
      "Recepción / Inbox",
      "Atención postventa",
    ],
  },
];

export const ALL_CATALOG: CatalogItem[] = [...AGENTS, ...COMPLEMENTS, ...PACKS];

export const AGENT_FILTER_TAGS: { id: FilterTag; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "operaciones", label: "Operaciones" },
  { id: "ventas", label: "Ventas" },
  { id: "finanzas", label: "Finanzas" },
  { id: "atencion", label: "Atención" },
  { id: "admin", label: "Admin" },
];
