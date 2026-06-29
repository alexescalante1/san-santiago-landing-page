# Capa de UI (`src/ui`)

> **Presentación pura** (UI/UX) de la landing, organizada con **Atomic Design**.
> Aquí solo vive el *cómo se ve*; el *qué se muestra* viene de la capa de datos.

## Regla de oro

```
data/  →  ui/      ✅  (la UI consume datos desde @/data)
ui/    →  data/    ❌ (la UI no escribe ni define datos de dominio)
```

La UI **nunca** hardcodea datos del festival en el JSX: los recibe por props o
los importa desde `@/data`.

## Atomic Design — niveles

De menor a mayor complejidad. **Cada nivel solo puede usar niveles inferiores.**

```
atoms/        Piezas mínimas e indivisibles. Sin lógica de dominio.
              Ej: Badge, Reveal, GrecaDivider, ThemeToggle, Eyebrow,
              ImagePlaceholder, IconLabel, CornerFrame.
              ↑ usa: nada (solo Tailwind / Motion)

molecules/    Combinación pequeña de atoms con un propósito.
              Ej: InfoCard, ParallaxImage, SectionHeading, PersonCard,
              TimelineItem, BlockCard, MusicalGroupCard, MapCard.
              ↑ usa: atoms

organisms/    Secciones completas y con sentido propio. Pueden consumir datos.
              Ej: Navbar, Hero, Prayer, Presidents, InvitationLetter, Schedule,
              Blocks, Bands, Location, Footer.
              ↑ usa: molecules, atoms, y datos de @/data

templates/    Layout / estructura reutilizable (sin datos reales).
              Ej: Section (ritmo vertical + ancla + reveal).
              ↑ usa: atoms (layout)

pages/        Páginas finales que ensamblan todo. Punto que monta App.
              Ej: LandingPage.
              ↑ usa: organisms, templates

providers/    Infraestructura de presentación (contexto/wrappers), SIN datos de
              dominio. Ej: SmoothScroll (Lenis), ThemeProvider (claro/oscuro).
              Envuelven el árbol en App.
              ↑ usa: librerías de UI (Motion, Lenis)
```

## Theming (claro / oscuro)

- El tema vive en `data-theme` del `<html>` (puesto antes del paint por un script
  en `index.html`, default **oscuro**) y lo controla `providers/ThemeProvider`.
- Componentes usan **tokens semánticos** (`bg-surface`, `bg-surface-2`,
  `text-content`, `text-muted`, `text-accent`, `border-line`) — NUNCA hex crudos
  ni colores fijos de paleta para fondos/textos de página, así adaptan solos.
- Excepción: superficies que SIEMPRE van sobre imagen oscura (p. ej. el Hero)
  pueden usar palette fija clara (`text-gold-50/100`) para contraste constante.
- `useTheme()` (de `@/ui/providers/ThemeProvider`) expone `theme`/`toggleTheme`.
- El atom `ThemeToggle` es "tonto": recibe `theme` + `onToggle` por props.

## Animación (Motion + Lenis)

- **Scroll suave** global vía `providers/SmoothScroll` (Lenis).
- **Entradas al viewport** vía el atom `Reveal` (Motion `whileInView`); usa `delay`
  para escalonar (stagger) elementos hermanos.
- **Parallax** de imágenes vía la molecule `ParallaxImage` (`useScroll`/`useTransform`).
- **Regla de accesibilidad**: TODO componente animado respeta `prefers-reduced-motion`
  (usar `useReducedMotion` de Motion). Si está activo: sin movimiento o fade mínimo.

Regla de dependencia: una flecha solo apunta "hacia abajo". Un atom **no** importa
un molecule; un molecule **no** importa un organism.

## ✅ Permitido

- Importar datos **solo** desde `@/data`.
- Recibir datos por **props tipadas**.
- Clases de utilidad de **Tailwind** con **tokens semánticos** (`bg-surface`,
  `text-content`, `text-muted`, `text-accent`, `border-line`).
- Composición de componentes respetando los niveles atómicos.

## ❌ Prohibido

- Hardcodear datos de dominio en el JSX (nombres, fechas, bandas…). Deben venir
  de `@/data` o por props.
- Importar desde rutas internas de la capa de datos (`@/data/content/...`).
- Que `data/` dependa de la UI.
- Saltarse niveles del Atomic Design (un atom usando un organism).

## Convenciones

- **Un componente por carpeta**: `Componente/Componente.tsx` + `Componente/index.ts`
  (el `index.ts` reexporta para imports limpios).
- **Inglés** para nombres de componentes y props.
- Props siempre tipadas con una `interface ComponentProps`.
- Los **atoms y molecules son "tontos"** (solo props, sin saber del dominio); el
  conocimiento del festival entra recién en **organisms**.

## Cómo agregar una sección nueva (patrón)

1. ¿Necesitas piezas nuevas? Crea los **atoms** que falten.
2. Combínalos en **molecules** reutilizables.
3. Crea el **organism** de la sección; ahí importa `FESTIVAL` desde `@/data`.
4. Monta el organism en la **page** correspondiente.
