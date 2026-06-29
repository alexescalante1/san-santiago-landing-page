# Capa de Datos (`src/data`)

> **Fuente única de la verdad** de la landing. Aquí viven los datos del festival
> como objetos TypeScript "duros" (sin base de datos, sin red, sin fetch).

## Regla de oro

```
data/  →  ui/      ✅  (la UI consume datos)
ui/    →  data/    ❌  (los datos NUNCA conocen la UI)
```

La dependencia es **unidireccional**. Si algún archivo de `data/` necesita
importar algo de `ui/`, está mal modelado.

## Estructura

```
data/
├── types/        Contratos: interfaces y enums (la "forma" de los datos)
│   ├── enums.ts
│   └── festival.ts          (root + sub-interfaces del dominio)
├── content/      Instancias: los valores reales (invitación 2024), por dominio
│   ├── identity.ts          grupo, lugar, aniversario
│   ├── directiva.ts         presidentes (actual + entrante)
│   ├── prayer.ts            oración (texto literal)
│   ├── letter.ts            carta de invitación (texto literal)
│   ├── schedule.ts          actos previos + 4 días
│   ├── blocks.ts            9 bloques
│   ├── bands.ts             banda principal + grupos + coreógrafo
│   ├── credits.ts           imprenta
│   └── festival.ts          compone todo en FESTIVAL
└── index.ts      Barrel público — ÚNICA puerta de entrada para la UI
```

> Los datos son **de 2024 (prueba)**. Para el año vigente se editan los archivos de
> `content/` (marcados con notas "actualizar"); los ítems no confirmados llevan
> `confirmed:false` o campos opcionales (no se inventan datos).

- **`types/`** = el **esquema**. Lo que valida TypeScript. No contiene valores,
  solo `interface`, `type` y `enum`.
- **`content/`** = los **valores**. Objetos constantes que *cumplen* los tipos de
  `types/`. Aquí se editan los datos del festival.
- **`index.ts`** = el **contrato público**. La UI siempre importa desde `@/data`,
  nunca desde rutas internas como `@/data/content/festival`.

## ✅ Permitido

- Definir `interface` / `type` / `enum` en `types/`.
- Definir objetos constantes tipados en `content/` (`export const FESTIVAL: Festival = …`).
- Reexportar tipos y datos desde `index.ts`.
- Funciones puras de transformación de datos (p. ej. ordenar, filtrar) si son
  agnósticas de la presentación.

## ❌ Prohibido

- Importar cualquier cosa de `src/ui/`.
- JSX, React, componentes, hooks o clases de Tailwind.
- Efectos secundarios, `fetch`, acceso a DOM.
- Fuentes de no-determinismo (`Date.now()`, aleatoriedad) — los datos deben ser
  estables y reproducibles.

## Convenciones

- **Inglés** para tipos, propiedades y enums (`Festival`, `bands`, `BandKind`).
- Un objeto raíz por dominio, tipado explícitamente contra su `interface`.
- La UI consume datos **por props** siempre que sea posible; importar `FESTIVAL`
  directamente se reserva para organisms/pages de nivel alto.

## Cómo agregar datos nuevos

1. Define/extiende la `interface` (y enums) en `types/`.
2. Agrega los valores en `content/`, dejando que TypeScript valide la forma.
3. Reexporta desde `index.ts` si es una nueva entidad.
