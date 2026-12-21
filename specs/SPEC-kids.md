# SPEC-kids — Pantallas de Niños (`/kids` y `/kids/[slug]`) — OpenDayCare

> **Status:** Implemented
> **Depends on:** SPEC-home-feed
> **Date:** 2026-12-20
> **Objective:** Implementar el listado de niños en `/kids` y el perfil de cada niño en `/kids/[slug]` con fidelidad visual a `references/pantallas/ninos.dc.html` y `references/pantallas/perfil-nino.dc.html`, reutilizando el layout, datos mock y componentes existentes.

## Scope

**In:**

- Ruta `/kids` con cabecera ("GESTIÓN", "Niños", botón "Agregar niño"), buscador que filtra en vivo por nombre, encabezado de sala con contador y grilla de 8 niños.
- Ruta dinámica `/kids/[slug]` con enlace "Volver a Niños", cabecera del niño, botón "Editar", aviso de alergias y notas, ficha (nacimiento, sala, ingreso), botón "Resumen del día" y tarjeta de padres vinculados.
- Slugs en kebab-case derivados del nombre (`mateo-fernandez`, `sofia-mendez`, …). Un slug desconocido devuelve 404 con `notFound()`.
- Perfil completo de los 8 niños en `app/_data/mock.ts`, coherente con las etiquetas del listado (MANÍ, LACTOSA, VINCULAR).
- Navegación: "Niños" apunta a `/kids` y queda activo en `/kids` y en `/kids/[slug]`; "Feed" queda activo en `/`.
- Responsive mobile con el mismo Sidebar y Drawer hamburguesa de `components/layout/`.
- Íconos nuevos en `components/ui/icons.tsx`: buscar, chevron derecha, chevron izquierda y alerta.

**Out of scope (for future specs):**

- Pantallas de "Agregar niño", "Editar niño", "Vincular padre" y "Resumen del día". Sus botones quedan como enlaces estáticos (`href="#"`).
- Persistencia, base de datos, autenticación y API.
- Imágenes de niños: se usa el avatar circular con inicial, igual que el mockup.
- Búsqueda por padres, sala o etiqueta. Solo filtra por nombre.
- Guardar el texto de búsqueda en la URL (`?q=`) o en otro estado persistente.
- Metadatos de página (`metadata`) y títulos de pestaña.
- Otros idiomas. La UI va en español.

## Data model

Se amplía `app/_data/types.ts` y `app/_data/mock.ts`. No se modifica la forma de los tipos existentes.

```ts
export type NavItemId = "feed" | "ninos" | "avisos" | "mi-cuenta";

export type ChildBadgeTone = "diet" | "pending-link";

export interface ChildBadge {
  readonly label: string; // "MANÍ" | "LACTOSA" | "VINCULAR"
  readonly tone: ChildBadgeTone;
}

export type ParentLinkStatus = "activa" | "pendiente";

export interface ParentLink {
  readonly id: string;
  readonly name: string;
  readonly initial: string;
  readonly relationLabel: string; // "Mamá · activa" | "Papá · activo" | "Papá · invitación enviada"
  readonly status: ParentLinkStatus;
  readonly statusLabel: string; // "ACTIVA" | "PENDIENTE"
  readonly avatarBg: string;
  readonly avatarText: string;
}

export interface ChildSummary {
  readonly id: string;
  readonly slug: string;
  readonly fullName: string;
  readonly initial: string;
  readonly ageLabel: string; // "3 años" | "2 años"
  readonly parentsLabel: string; // "2 padres vinculados" | "1 padre vinculado" | "sin padres vinculados"
  readonly avatarBg: string;
  readonly avatarText: string;
  readonly badge: ChildBadge | null;
}

export interface ChildProfile extends ChildSummary {
  readonly classroomLabel: string; // "Soles"
  readonly birthDateLabel: string; // "12 mar 2022"
  readonly joinedAtLabel: string; // "feb 2025"
  readonly allergiesNotes: string | null;
  readonly parents: readonly ParentLink[];
}

export interface KidsPageData {
  readonly teacher: TeacherProfile;
  readonly classroom: ClassroomSummary;
  readonly navItems: readonly NavItem[];
  readonly children: readonly ChildSummary[];
}

export interface ChildProfilePageData {
  readonly teacher: TeacherProfile;
  readonly classroom: ClassroomSummary;
  readonly navItems: readonly NavItem[];
  readonly child: ChildProfile;
}
```

Estructura de datos y selectores:

- `MOCK_CHILDREN: readonly ChildProfile[]` es la única fuente de los 8 niños.
- `getChildSummaries(): readonly ChildSummary[]` proyecta solo los campos de `ChildSummary` desde `MOCK_CHILDREN`.
- `getChildBySlug(slug: string): ChildProfile | null` y `getChildProfilePageData(slug: string): ChildProfilePageData | null` leen del mismo array.
- `getChildSlugs(): readonly string[]` devuelve los slugs de `MOCK_CHILDREN`.
- `getKidsPageData(): KidsPageData` arma los datos del listado.
- Todos los selectores nuevos devuelven copias, igual que los existentes.
- Los selectores nuevos se exportan también desde `app/_data/index.ts`.

Cambio en el selector existente:

- `getNavigationItems(activeId: NavItemId = "feed"): readonly NavItem[]` marca `active: true` solo en el ítem indicado. `getHomeFeedPageData()` pasa `"feed"`. El ítem `ninos` usa `href: "/kids"`.
- `getCurrentTeacher()`, `getClassroomSummary()` y `getNavigationItems()` se conservan para las páginas nuevas.

Datos mock del listado (idénticos a `references/pantallas/ninos.dc.html`):

| Nombre          | Slug              | Edad   | Padres                | Avatar (fondo/texto)  | Badge                       |
| --------------- | ----------------- | ------ | --------------------- | --------------------- | --------------------------- |
| Mateo Fernández | `mateo-fernandez` | 3 años | 2 padres vinculados   | `#A9D9E8` / `#1F7A93` | `MANÍ` (`diet`)             |
| Sofía Méndez    | `sofia-mendez`    | 2 años | 1 padre vinculado     | `#F4B8CC` / `#C44A7A` | —                           |
| Benjamín Ruiz   | `benjamin-ruiz`   | 3 años | 2 padres vinculados   | `#B9DEC4` / `#3E8B62` | —                           |
| Valentina Soto  | `valentina-soto`  | 2 años | sin padres vinculados | `#F4DC8E` / `#9A7B1E` | `VINCULAR` (`pending-link`) |
| Tomás Díaz      | `tomas-diaz`      | 3 años | 1 padre vinculado     | `#C9B6E8` / `#7B5FC0` | `LACTOSA` (`diet`)          |
| Emma Castro     | `emma-castro`     | 2 años | 1 padre vinculado     | `#F4B8CC` / `#C44A7A` | —                           |
| Lucas Romero    | `lucas-romero`    | 3 años | 1 padre vinculado     | `#A9D9E8` / `#1F7A93` | —                           |
| Olivia Vega     | `olivia-vega`     | 2 años | 1 padre vinculado     | `#B9DEC4` / `#3E8B62` | —                           |

Datos de perfil de los 8 niños (todos con `classroomLabel: "Soles"`):

- **Mateo Fernández:** nacimiento `12 mar 2022`, ingreso `feb 2025`, notas "Alergia al maní. Evitar frutos secos. Lleva inhalador en la mochila.", padres Lucía Fernández (Mamá · activa, `ACTIVA`, `#C9B6E8`/`#FFFFFF`, inicial `L`) y Diego Fernández (Papá · invitación enviada, `PENDIENTE`, `#A9C7E8`/`#FFFFFF`, inicial `D`).
- **Sofía Méndez:** nacimiento `5 ago 2023`, ingreso `mar 2025`, notas `null`, padre Camila Méndez (Mamá · activa, `ACTIVA`, `#C9B6E8`/`#FFFFFF`).
- **Benjamín Ruiz:** nacimiento `20 ene 2022`, ingreso `feb 2025`, notas "Usa pañales. Avisar a la familia si tiene fiebre.", padres Martín Ruiz (Papá · activo, `ACTIVA`) y Paula Ruiz (Mamá · activa, `ACTIVA`).
- **Valentina Soto:** nacimiento `3 nov 2023`, ingreso `mar 2025`, notas `null`, padres `[]`.
- **Tomás Díaz:** nacimiento `17 jun 2022`, ingreso `feb 2025`, notas "Intolerancia a la lactosa. Solo leche sin lactosa.", padre Andrés Díaz (Papá · activo, `ACTIVA`).
- **Emma Castro:** nacimiento `9 sep 2023`, ingreso `mar 2025`, notas `null`, padre Florencia Castro (Mamá · activa, `ACTIVA`).
- **Lucas Romero:** nacimiento `2 abr 2022`, ingreso `feb 2025`, notas `null`, padre Nicolás Romero (Papá · activo, `ACTIVA`).
- **Olivia Vega:** nacimiento `28 jul 2023`, ingreso `mar 2025`, notas "Duerme 30 minutos de siesta. Evitar jugo con azúcar.", padre Valeria Vega (Mamá · activa, `ACTIVA`).

Convenciones:

- `id` de niño: `child-${slug}` (ej.: `child-mateo-fernandez`). `id` de padre: `parent-${nombre-kebab}` (ej.: `parent-lucia-fernandez`). `initial` es la primera letra del nombre.
- `relationLabel`: "Mamá · activa" para mamá activa, "Papá · activo" para papá activo, "Papá · invitación enviada" para invitación pendiente. El pill usa siempre `statusLabel`, no `relationLabel`.
- `statusLabel` se deriva de `status` con un helper `formatParentStatus`: `"activa"` → `"ACTIVA"`, `"pendiente"` → `"PENDIENTE"`.
- Avatar de padre no detallado en la lista: Mamá → fondo `#C9B6E8`, Papá → fondo `#A9C7E8`, texto `#FFFFFF` en ambos casos.
- `parentsLabel` es un texto fijo del mockup. En la Task 1 se verifica que la cantidad de `parentsLabel` coincida con `parents.length` de cada niño.
- Los textos de edad, padres, fechas y estados se guardan ya formateados en español. No se calculan fechas en tiempo de render.
- Subtítulo del perfil: `${ageLabel} · Sala ${classroomLabel}` (ej.: "3 años · Sala Soles").
- Encabezado del listado: `classroom.name.toUpperCase()` (ej.: "SALA SOLES"). No se escribe la sala como texto fijo.

## Contrato visual

Valores tomados de `references/pantallas/ninos.dc.html` y `references/pantallas/perfil-nino.dc.html`. Tipografías: `Fredoka` para títulos, nombres y números de avatar; `Nunito` para el resto. Fondo general `#F6ECDF` y texto principal `#3F362E`.

### Listado `/kids`

| Elemento             | Valores                                                                                                                                                                      |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Contenedor           | `max-w-[880px]`, padding `34px 40px 80px` en desktop                                                                                                                         |
| Eyebrow "GESTIÓN"    | 12.5px, peso 800, tracking 0.8px, color `#D9583C`                                                                                                                            |
| Título "Niños"       | Fredoka, 30px, peso 600, color `#3F362E`                                                                                                                                     |
| Botón "Agregar niño" | Gradiente `linear-gradient(180deg,#F4977E,#EE8164)`, texto blanco 14.5px peso 800, radio 14px, padding `11px 18px`, sombra `0 8px 18px -8px rgba(238,129,100,0.7)`           |
| Buscador             | Fondo `#FFFDF9`, borde 1px `#ECE0D0`, radio 14px, padding `12px 16px`, texto 15px `#3F362E`, ícono `#B0A290`, placeholder `#B6A99B`                                          |
| Encabezado de sala   | Label 12.5px peso 800, tracking 0.8px, `#3F362E`; contador 13px `#A89A8B`; línea `#E7DAC8`                                                                                   |
| Grilla               | 2 columnas, gap 14px                                                                                                                                                         |
| Tarjeta de niño      | Fondo `#FFFDF9`, borde 1px `#ECE0D0`, radio 18px, padding 16px, sombra `0 4px 14px -12px rgba(120,90,60,0.5)`; hover: borde `#F2A78E` y `translateY(-2px)`, transición 0.15s |
| Avatar en tarjeta    | 48px, Fredoka 19px peso 600, colores de la tabla de datos                                                                                                                    |
| Nombre               | Fredoka 16px peso 600, `#3F362E`                                                                                                                                             |
| Subtítulo            | 13px, `#A89A8B`                                                                                                                                                              |
| Badge                | 11px peso 800, padding `5px 9px`, radio 999px; `diet`: fondo `#FBD8CC`, texto `#D9684A`; `pending-link`: fondo `#F9D2DE`, texto `#C56486`                                    |
| Chevron              | 18px, color `#CBB89F`                                                                                                                                                        |

### Perfil `/kids/[slug]`

| Elemento                     | Valores                                                                                                                                                                                            |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Contenedor                   | `max-w-[820px]`, padding `34px 40px 80px` en desktop                                                                                                                                               |
| Enlace "Volver a Niños"      | 14px peso 700, color `#94887B`, gap 7px, `href="/kids"`                                                                                                                                            |
| Layout                       | Dos columnas con gap 26px y `flex-wrap`: izquierda `flex-1` con `min-w-[300px]` y gap 18px; derecha `w-[300px]` y gap 14px                                                                         |
| Avatar de cabecera           | 84px, Fredoka 34px peso 600                                                                                                                                                                        |
| Nombre                       | Fredoka 28px peso 600, `#3F362E`                                                                                                                                                                   |
| Subtítulo                    | 15px, `#94887B`                                                                                                                                                                                    |
| Botón "Editar"               | Fondo `#FFFDF9`, borde 1.5px `#ECE0D0`, texto `#6E6359` 14px peso 700, radio 12px, padding `9px 16px`                                                                                              |
| Aviso de alergias            | Fondo `#FBDAD6`, radio 16px, padding `16px 18px`, gap 14px; caja de ícono 40px, radio 11px, fondo `#F4A8A0`, ícono blanco; título `#C5413A` 15px peso 800; texto `#B25249` 14.5px, line-height 1.5 |
| Ficha                        | Fondo `#FFFDF9`, borde 1px `#ECE0D0`, radio 16px; filas con padding `15px 18px` y separador `#F0E6D8`; label `#94887B` 14.5px; valor peso 800 `#3F362E` 14.5px                                     |
| Botón "Resumen del día"      | Fondo `#3F362E`, texto blanco 15px peso 800, radio 14px, padding 13px, ícono `SunIcon` blanco                                                                                                      |
| Tarjeta de padres            | Fondo `#FFFDF9`, borde 1px `#ECE0D0`, radio 16px, padding `16px 18px`; eyebrow "PADRES VINCULADOS" 12.5px peso 800, tracking 0.8px, `#8A7C6D`                                                      |
| Fila de padre                | Avatar 40px, Fredoka 16px peso 600, texto blanco; nombre 14.5px peso 800; subtítulo 12.5px `#A89A8B`; pill 10.5px peso 800, padding `4px 9px`, radio 999px                                         |
| Pill de estado               | `activa`: fondo `#CFEBD8`, texto `#3E9B6C`; `pendiente`: fondo `#F7E7A6`, texto `#9A7B1E`                                                                                                          |
| Enlace "Vincular otro padre" | Círculo 40px con borde punteado 1.5px `#D8CBBA`, ícono plus `#B0A290`; texto `#C5503A` 14.5px peso 800                                                                                             |
| Estado vacío de padres       | Texto "Sin padres vinculados todavía" en 13px, color `#A89A8B`, arriba del enlace "Vincular otro padre"                                                                                            |

## Implementation plan

1. **Extender tipos y datos mock.** Agregar los tipos de la sección anterior a `app/_data/types.ts`. Agregar `MOCK_CHILDREN` con los 8 perfiles, el helper `formatParentStatus` y los selectores a `app/_data/mock.ts`. Exportar todo en `app/_data/index.ts`. Actualizar `getNavigationItems(activeId)` y `getHomeFeedPageData()`. Verificar con un chequeo rápido que `parentsLabel` coincide en cantidad con `parents.length` de cada niño. Verificar: `npx tsc --noEmit` y el Feed (`/`) sigue mostrando "Niños" inactivo.
2. **Agregar íconos faltantes.** Sumar `SearchIcon`, `ChevronRightIcon`, `ChevronLeftIcon` y `AlertTriangleIcon` a `components/ui/icons.tsx` con las rutas SVG de los mockups. Reutilizar `PlusIcon` y `SunIcon` ya existentes para "Agregar niño", "Vincular otro padre" y "Resumen del día". Verificar: `npx tsc --noEmit`.
3. **Crear el listado `/kids`.** Crear `app/kids/page.tsx` (Server Component) que consume `getKidsPageData()` y reutiliza `Sidebar` con `navItems` activo en `ninos`. Crear `components/kids/kids-header.tsx` (eyebrow "GESTIÓN", `h1` "Niños", botón "Agregar niño" con `href="#"`) y `components/kids/kid-card.tsx` (enlace a `/kids/${slug}`, avatar 48px, nombre, subtítulo `edad · padres`, badge o chevron). Verificar: `npm run dev` muestra `/kids` con la navegación y los 8 niños.
4. **Agregar búsqueda en vivo.** Crear `components/kids/kids-search.tsx` como Client Component con props `children` y `classroomName`. Contiene el input con `aria-label="Buscar niño"` y placeholder "Buscar niño…", el encabezado de sala `classroomName.toUpperCase()` con contador y la grilla (`grid-cols-1 md:grid-cols-2 gap-3.5`). Normaliza texto y consulta con `normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim()` y filtra por nombre. Con 0 resultados muestra "Sin resultados para «texto»" y no oculta el input. `app/kids/page.tsx` pasa `children` y `classroomName={classroom.name}` al componente. Verificar: escribir "mateo" deja 1 tarjeta y "xyz" muestra el mensaje vacío.
5. **Crear el perfil `/kids/[slug]` (estructura y columna izquierda).** Crear `app/kids/[slug]/page.tsx` con `generateStaticParams()` que devuelve un objeto `{ slug }` por cada `getChildSlugs()` (con Cache Components debe devolver al menos uno), `params: Promise<{ slug: string }>` resuelto con `await`, y `notFound()` si `getChildProfilePageData(slug)` devuelve `null`. Reutilizar `Sidebar` activo en `ninos`. Crear `components/kids/child-header.tsx` (enlace "Volver a Niños" con `href="/kids"`, avatar 84px, nombre, subtítulo `${ageLabel} · Sala ${classroomLabel}`, botón "Editar" con `href="#"`), `components/kids/allergy-notice.tsx` y `components/kids/child-details.tsx`. Verificar: `/kids/mateo-fernandez` coincide con el mockup y `/kids/no-existe` devuelve 404 en dev.
6. **Agregar la columna derecha del perfil.** Crear `components/kids/day-summary-link.tsx` (botón "Resumen del día" con `href="#"` y `SunIcon`) y `components/kids/parents-card.tsx` (eyebrow, filas de padres con pill, estado vacío, enlace "Vincular otro padre" con `href="#"`). La columna derecha renderiza el botón y luego la tarjeta, como elementos hermanos. Verificar: `/kids/mateo-fernandez` muestra Lucía (ACTIVA) y Diego (PENDIENTE); `/kids/valentina-soto` muestra el estado vacío; `/kids/sofia-mendez` no muestra el aviso de alergias.
7. **Responsive y calidad.** Ajustar paddings y columnas para mobile (`px-4 pt-6 pb-14`; perfil en una columna, lado derecho `w-full lg:w-[300px]`). Revisar `/kids` y `/kids/mateo-fernandez` en 1280px, 375px y 320px sin desborde horizontal y guardar las capturas en `.playwright-mcp/`. Correr `npm run lint:all` y `npm run build`. Verificar el 404 con el build de producción (`npm run start`).

## Acceptance criteria

- [x] `/kids` muestra "GESTIÓN", "Niños", el botón "Agregar niño", el buscador "Buscar niño…", "SALA SOLES", "8 niños" y las 8 tarjetas con nombre, edad, padres, avatar y badge/chevron según la tabla de datos.
  - Evidencia: `e2e/kids-list.spec.ts` › "muestra cabecera, buscador, sala y las 8 tarjetas"; captura `.playwright-mcp/runs/20261221-2046/kids-1280x800.png`.
- [x] Cada tarjeta enlaza a `/kids/[slug]` con el slug kebab-case de la tabla y navega al perfil correspondiente.
  - Evidencia: `e2e/kids-list.spec.ts` › "cada tarjeta abre su perfil y Volver a Niños regresa al listado"; `e2e/kids-profile.spec.ts` recorre los 8 perfiles.
- [x] El buscador tiene nombre accesible "Buscar niño" y filtra la grilla al escribir, sin acentos ni mayúsculas ("sofia" encuentra a Sofía Méndez).
  - Evidencia: `e2e/kids-list.spec.ts` › "el buscador filtra por nombre sin acentos ni mayúsculas".
- [x] Con una búsqueda sin coincidencias, la grilla queda vacía y se muestra el mensaje "Sin resultados para «…»".
  - Evidencia: `e2e/kids-list.spec.ts` › "muestra el mensaje vacío sin ocultar el buscador".
- [x] `/kids` y `/kids/[slug]` muestran el ítem "Niños" activo en el Sidebar (`bg-[#FBE3D8]` y texto `#D9583C`), y "Feed" inactivo.
  - Evidencia: `e2e/kids-list.spec.ts` › "marca Niños activo y Feed inactivo en /kids y en un perfil"; capturas `kids-1280x800.png` y `mateo-1280x800.png`.
- [x] Los colores, medidas y tipografías coinciden con la sección "Contrato visual".
  - Evidencia: `e2e/kids-list.spec.ts` › "aplica colores, bordes y tipografía del contrato visual"; revisión visual de `kids-1280x800.png` y `mateo-1280x800.png` contra `references/pantallas/ninos.dc.html` y `references/pantallas/perfil-nino.dc.html`.
- [x] `/kids/mateo-fernandez` reproduce `references/pantallas/perfil-nino.dc.html`: "Volver a Niños", avatar 84px, "Mateo Fernández", "3 años · Sala Soles", botón "Editar", aviso "Alergias y notas" con su texto, ficha con "12 mar 2022", "Soles" y "feb 2025", botón "Resumen del día" y tarjeta "PADRES VINCULADOS" con Lucía (ACTIVA) y Diego (PENDIENTE) y el enlace "Vincular otro padre".
  - Evidencia: `e2e/kids-profile.spec.ts` › "cabecera, aviso de alergias y pills de padres de Mateo"; `verify-report.json` de la ejecución `20261221-2046`; captura `mateo-1280x800.png`.
- [x] El enlace "Volver a Niños" navega a `/kids`.
  - Evidencia: `e2e/kids-list.spec.ts` › "cada tarjeta abre su perfil y Volver a Niños regresa al listado"; `href="/kids"` en `verify-report.json`.
- [x] `/kids/sofia-mendez` muestra "Sofía Méndez", "2 años · Sala Soles", "5 ago 2023", "mar 2025", Camila (ACTIVA), y no muestra el bloque de alergias y notas.
  - Evidencia: `e2e/kids-profile.spec.ts` (perfil de Sofía); `verify-report.json` y captura `sofia-1280x800.png`.
- [x] Los perfiles de los otros 6 niños cargan con sus datos de la tabla y de la lista de perfiles.
  - Evidencia: `e2e/kids-profile.spec.ts` › "muestra sus datos completos" (los 8 niños); `e2e/data-consistency.spec.ts`.
- [x] Un perfil con `allergiesNotes: null` no muestra el bloque de alergias y notas.
  - Evidencia: `e2e/kids-profile.spec.ts`; `verify-report.json` confirma `hasAllergyBlock: false` en Sofía y Valentina.
- [x] Valentina Soto (`sin padres vinculados`) muestra "Sin padres vinculados todavía" y el enlace "Vincular otro padre".
  - Evidencia: `e2e/kids-profile.spec.ts` (perfil de Valentina); `verify-report.json` y captura `valentina-1280x800.png`.
- [x] Los botones "Agregar niño", "Editar", "Resumen del día" y "Vincular otro padre" son enlaces estáticos (`href="#"`) y no abren pantallas nuevas.
  - Evidencia: `e2e/kids-list.spec.ts` › "Agregar niño es un enlace estático que no cambia de página"; `e2e/kids-profile.spec.ts` › "los enlaces estáticos del perfil no cambian de pantalla"; `hrefs` en `verify-report.json`.
- [x] `/kids/slug-inexistente` responde 404 al servir el build de producción (`npm run build` + `npm run start`).
  - Evidencia: `e2e/kids-routing.spec.ts` › "responde 404 en el build de producción"; `status404: 404` en `verify-report.json`.
- [x] En 320px, 375px y 1280px no hay desborde horizontal y el Drawer hamburguesa sigue funcionando en `/kids` y en un perfil.
  - Evidencia: `e2e/kids-responsive.spec.ts`; `verify-report.json` sin desborde en 1280x800, 375x812 y 320x568; capturas `kids-*.png` y `mateo-*.png`.
- [x] `npm run lint:all` termina en 0 problemas y `npm run build` termina con éxito.
  - Evidencia: `npm run lint:all` → exit 0; `npm run build` → exit 0 (`.playwright-mcp/runs/20261221-2046/MANIFEST.md`).
- [x] La consola del navegador no muestra errores en `/kids`, `/kids/mateo-fernandez` ni `/kids/valentina-soto`.
  - Evidencia: `e2e/kids-responsive.spec.ts` › "no hay errores en /kids ni en los perfiles"; `consoleErrors: []` en `verify-report.json`.

## Decisions

- **Sí:** búsqueda en vivo con un Client Component que recibe la lista y el nombre de la sala desde el Server Component. La lista es chica y no justifica otra ruta ni estado global.
- **Sí:** comprobar que el texto incluye el término normalizado, sin acentos, mayúsculas ni espacios extremos.
- **Sí:** enlaces estáticos (`href="#"`) para "Agregar niño", "Editar", "Resumen del día" y "Vincular otro padre". Las pantallas correspondientes van en otros specs.
- **Sí:** slug kebab-case del nombre con `generateStaticParams()` y `notFound()` para slugs desconocidos. Coincide con el pedido y evita ids mnemonológicos.
- **Sí:** completar el perfil de los 8 niños coherente con el listado. Todos los enlaces de `/kids` deben abrir una página útil.
- **Sí:** ocultar el aviso de alergias cuando `allergiesNotes` es `null`. No inventar un mensaje que el mockup no muestra.
- **Sí:** `MOCK_CHILDREN` como fuente única; el listado proyecta `ChildSummary` y el perfil lee `ChildProfile` del mismo array. Evita que lista y perfil diverjan.
- **Sí:** `statusLabel` derivado de `status` con `formatParentStatus`. Evita pills que contradigan el estado.
- **Sí:** carpeta nueva `components/kids/`. Sigue el mismo patrón que `components/feed/` y agrupa los componentes de estas dos pantallas.
- **No:** `dynamicParams = false`. No está disponible con Cache Components; los slugs desconocidos se atienden con `notFound()`.
- **No:** persistencia ni mutaciones. Los datos siguen en memoria y no se modifica nada en runtime.
- **No:** filtros por padres o etiqueta. El mockup solo muestra un buscador por nombre.
- **No:** `usePathname` para la navegación activa. El selector `getNavigationItems(activeId)` evita convertir el Sidebar en Client Component.

## Risks

| Risk                                                                                 | Mitigation                                                                                                                                                                             |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generateStaticParams` vacío o `dynamicParams` con Cache Components rompen el build. | Devolver siempre los slugs de `MOCK_CHILDREN` (al menos uno) y no usar `dynamicParams`. `params` es una `Promise` y se resuelve con `await`. Probar el 404 con el build de producción. |
| El toolbar de filtros se pierde si la lista se filtra en el Server Component.        | El input y la grilla viven en el mismo Client Component `kids-search.tsx`.                                                                                                             |
| Desborde horizontal en 320px en el perfil con dos columnas.                          | Apilar columnas en mobile y usar `min-w-0` en contenedores flex.                                                                                                                       |
| Cambiar `getNavigationItems` rompe el Feed.                                          | Mantener el parámetro `activeId` con valor por defecto `"feed"` y verificar `/` en la Task 1.                                                                                          |
| Lista y perfil divergen con el tiempo.                                               | `MOCK_CHILDREN` es la única fuente y `getChildSummaries()` proyecta desde ella.                                                                                                        |

## What is **not** in this spec

- Crear o editar niños.
- Vincular padres o enviar invitaciones.
- Pantalla "Resumen del día".
- Persistencia, API o base de datos.
- Subida de fotos reales de niños.
- Guardar la búsqueda en la URL.
- Metadatos y títulos de página.

Cada uno de esos puntos, si se implementa, va en su propio spec.
