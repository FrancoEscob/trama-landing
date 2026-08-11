# Trama — landing lead-gen

Landing de una sola ruta (`/`) para **Trama**: consultoría de alto ticket empaquetada como catálogo de agentes de IA modulares + complementos + packs por industria.

**Tagline:** Agentes de IA modulares que se tejen a tu operación.

KPI: pedido de **diagnóstico / cotización**. Idioma: español LATAM. ICP: dueño de PyME.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS v4 + tokens Visual DNA (neo-brutal)
- shadcn-style UI primitives (Button, Badge)
- motion + lucide-react
- Vitest (filtro de catálogo + validación de form)

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm test
npm run build
```

## Secciones (`/`)

1. Announcement banner (dismissible)
2. Nav + anclas
3. Hero
4. Trust (sin logos falsos)
5. Cómo funciona (`#como-funciona`)
6. Agentes filtrables (`#agentes`)
7. Complementos
8. Packs (`#packs`)
9. Proceso (`#proceso`)
10. Form diagnóstico (`#diagnostico`)
11. Footer

## Seams de test

- `src/lib/catalog/filter.ts` — items + tag → visibles
- `src/lib/form/validate.ts` — valores → errores / canSubmit

## Spec

Canónica en el repo de clase: `vibecoding-clase/docs/issues/0001-trama-landing-spec.md`
