# Spec & Plan: Home Feed (`/`) — OpenDayCare

## Estado de Aprobación

- **Status:** `Implemented`

### Checklist de Revisión (completar al aprobar)

- [x] Objetivo y alcance correctos
- [x] Stack y estructura de carpetas correctos
- [x] Comportamiento responsive / Drawer hamburguesa definido correctamente
- [x] Criterios de éxito medibles y correctos
- [x] Sin "Open Questions" pendientes

## 1. Objective

Implementar la pantalla principal de la maestra (`references/pantallas/feed.dc.html`) en la ruta `/` de `open-daycare`, logrando fidelidad visual 1:1 en desktop con Tailwind CSS v4, soporte **responsive** con menú **Drawer hamburguesa** en mobile, arquitectura modular de componentes en `components/` y una capa estructurada de datos ficticios en `app/_data/mock.ts` (sin autenticación ni base de datos por ahora).

## 2. Tech Stack

- **Framework:** Next.js 16.4.3 (App Router, `cacheComponents: true`)
- **UI:** React 19.3.0 (Server Components por defecto; Client Component solo en el contenedor interactivo del Drawer móvil)
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/turbopack`) + `next/font/google` (`Fredoka` y `Nunito`)
- **Lenguaje:** TypeScript 5 (strict mode, sin `any`, estructuras inmutables)

## 3. Commands

- **Dev:** `npm run dev`
- **Build:** `npm run build`
- **Lint:** `npm run lint`
- **Typecheck:** `npx tsc --noEmit`

## 4. Project Structure

```text
app/
  _data/
    types.ts                   → Contratos e interfaces de dominio (Teacher, ClassroomSummary, FeedPost, PostCategory, NavItem)
    mock.ts                    → Datos ficticios normalizados + selectores de acceso (getCurrentTeacher, getClassroomSummary, getFeedPosts, getNavigationItems)
    index.ts                   → Barrel export para importar desde "@/app/_data"
  globals.css                  → Configuración de Tailwind v4 (@theme inline con Fredoka y Nunito) y estilos de scrollbar
  layout.tsx                   → Carga de Google Fonts (Fredoka, Nunito) y estructura raíz en español (<html lang="es">)
  page.tsx                     → Vista principal del Feed (/) que consume los selectores de "@/app/_data"

components/
  layout/
    sidebar.tsx                → Server Component: Sidebar fijo en desktop (248px) y montaje del menú móvil
    sidebar-content.tsx        → Contenido compartido del sidebar (marca, botón de nueva publicación, navegación y perfil)
    brand.tsx                  → Marca OpenDayCare · Sala Soles reutilizable
    mobile-nav.tsx             → Client Component: topbar móvil, botón hamburguesa y Drawer lateral con transición, foco y `Escape`
    nav-item.tsx               → Enlace de navegación reutilizable con variante activa/inactiva
  feed/
    feed-header.tsx            → Encabezado ("GUARDERÍA · SALA SOLES", "Buenas, Caro", "12 niños · martes 17 jun")
    quick-composer.tsx         → Caja rápida "Compartí un momento…" con avatar e ícono de cámara
    post-card.tsx              → Tarjeta de publicación (cabecera, destinatario, texto, foto opcional dashed, likes, comentarios, botón Editar)
    post-badge.tsx             → Pill de categoría (LOGRO, ACTIVIDAD, ANUNCIO) con paleta visual mapeada
  ui/
    avatar.tsx                 → Avatar circular reutilizable (inicial con colores personalizados o ícono SVG)
    icons.tsx                  → Íconos SVG del diseño centralizados y tipados
```

## 5. Data Access Architecture (`app/_data/`)

### `app/_data/types.ts`

```ts
export type PostCategory = "logro" | "actividad" | "anuncio";

export type NavIconName = "home" | "users" | "bell" | "user";

export interface TeacherProfile {
  readonly id: string;
  readonly firstName: string;
  readonly fullName: string;
  readonly initial: string;
  readonly roleLabel: string;
  readonly avatarBg: string;
  readonly avatarText: string;
}

export interface ClassroomSummary {
  readonly id: string;
  readonly badgeLabel: string;
  readonly name: string;
  readonly childrenCount: number;
  readonly dateLabel: string;
}

export interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly icon: NavIconName;
  readonly active?: boolean;
}

export interface FeedPost {
  readonly id: string;
  readonly authorName: string;
  readonly authorInitial?: string;
  readonly authorIcon?: "megaphone";
  readonly avatarBg: string;
  readonly avatarText: string;
  readonly timeLabel: string;
  readonly publishedByLabel: string;
  readonly category: PostCategory;
  readonly recipientLabel: string;
  readonly content: string;
  readonly photoCaption?: string;
  readonly likesCount: number;
  readonly commentsCount: number;
}
```

### `app/_data/mock.ts`

- Almacena las constantes inmutables (`MOCK_TEACHER`, `MOCK_CLASSROOM`, `MOCK_NAV_ITEMS`, `MOCK_FEED_POSTS`) con los textos, horas y colores exactos de `references/pantallas/feed.dc.html`.
- Expone funciones selectoras limpias:
  - `getCurrentTeacher(): TeacherProfile`
  - `getClassroomSummary(): ClassroomSummary`
  - `getNavigationItems(): readonly NavItem[]`
  - `getFeedPosts(): readonly FeedPost[]`
  - `getHomeFeedPageData()` (agregador conveniente para `app/page.tsx`)

## 6. Design & Responsive Specification

### Paleta de Colores y Tokens Fieles al Mockup

- **Fondo general:** `bg-[#F6ECDF]`
- **Texto principal:** `text-[#3F362E]`
- **Superficie tarjetas / sidebar:** `bg-[#FFFDF9]` con borde `border-[#ECE0D0]`
- **Acento terracota / primario:**
  - Gradiente botón principal: `bg-[linear-gradient(180deg,#F4977E,#EE8164)]` con sombra `shadow-[0_8px_18px_-8px_rgba(238,129,100,0.75)]`
  - Gradiente logo: `bg-[linear-gradient(155deg,#F8C3A8,#F2937A)]`
  - Item activo nav: `bg-[#FBE3D8] text-[#D9583C]`
- **Badges de categoría (`PostBadge`):**
  - `logro`: fondo `bg-[#CFEBD8]`, punto `bg-[#3E9B6C]`, texto `text-[#3E9B6C]` (`LOGRO`)
  - `actividad`: fondo `bg-[#C7E7F1]`, punto `bg-[#2E89A6]`, texto `text-[#2E89A6]` (`ACTIVIDAD`)
  - `anuncio`: fondo `bg-[#CCD8F4]`, punto `bg-[#4E72C8]`, texto `text-[#4E72C8]` (`ANUNCIO`)

### Comportamiento Responsive y Drawer Hamburguesa

1. **Desktop (`md` / `>= 768px`):**
   - Layout horizontal `flex min-h-screen bg-[#F6ECDF]`.
   - `<aside>` lateral izquierdo fijo de `w-[248px] shrink-0 sticky top-0 h-screen` visible (`hidden md:flex`).
   - `<main>` con scroll independiente (`md:h-screen md:overflow-y-auto`) y contenedor centrado `max-w-[760px] mx-auto px-[40px] pt-[34px] pb-[80px]`.
2. **Mobile (`< 768px`):**
   - **Header superior móvil (`md:hidden`):** Barra sticky superior con fondo `#FFFDF9`, borde inferior `#ECE0D0`, logo `OpenDayCare · Sala Soles` y botón **hamburguesa** (`aria-label="Abrir menú"`).
   - **Drawer lateral (`md:hidden`):**
     - Overlay oscuro semitransparente (`fixed inset-0 z-40 bg-[#3F362E]/40 backdrop-blur-[1px]`) que cierra el drawer al hacer clic.
     - Panel deslizante izquierdo (`fixed inset-y-0 left-0 z-50 w-[248px] bg-[#FFFDF9] border-r border-[#ECE0D0] p-[24px_16px] flex flex-col transition-transform duration-200`) con botón de cierre (`X`), el mismo contenido del sidebar y soporte para cerrar con tecla `Escape`.
   - **Espaciados adaptados:** Contenedor principal con `px-4 pt-6 pb-14`, tarjetas con `p-4 sm:px-[22px] sm:py-[20px]` y cabeceras flexibles para evitar desbordes horizontales en pantallas de `320px–375px`.

## 7. Boundaries

- **Always do:** Mantener finales de línea LF, tipos estrictos sin `any`, valores de estilo idénticos a `feed.dc.html` y componentes desacoplados de los datos mediante `app/_data`.
- **Ask first:** Instalar dependencias externas o crear páginas fuera de `/`.
- **Never do:** Modificar archivos en `references/` o agregar lógica de mutación/base de datos que no fue solicitada.

## 8. Tasks Breakdown

- [x] **Task 1: Configurar fuentes (`Fredoka` y `Nunito`) y estilos globales**
  - **Files:** `app/layout.tsx`, `app/globals.css`
  - **Acceptance:** `Fredoka` (400–700) y `Nunito` (400–800, italic 400) cargadas con `next/font/google`, registradas como `--font-fredoka` y `--font-nunito` en `@theme inline`, scrollbar estilizado y fondo `#F6ECDF`.
  - **Verify:** `npx tsc --noEmit`
  - **Resultado verificación (2026-12-18):** ❌ Falta `Nunito` italic 400: `app/layout.tsx` no declara `style: ["normal", "italic"]` y `document.fonts` en el navegador solo carga `Nunito` 200–1000 normal y `Fredoka` 300–700 normal (CSS generado en `.next/static/chunks/*.css`). El resto se cumple: `@theme inline` mapea `--font-sans`/`--font-display` a `--font-nunito`/`--font-fredoka`, fondo `#F6ECDF` y scrollbar estilizado.
  - **Resultado verificación (2026-12-20):** ❌ Sigue faltando `Nunito` italic 400. `app/layout.tsx` no declara `style`, y `document.fonts` en la app servida con `npm run start -- -p 3100` solo registra `Nunito` normal 200–1000 y `Fredoka` normal 300–700. Evidencia: `.playwright-mcp/verify-report.json`.
  - **Resultado verificación (2026-12-20, corregido):** ✅ `app/layout.tsx` declara `style: ["normal", "italic"]` en `Nunito`; `document.fonts` incluye `Nunito italic 200 1000` (fuente variable, cubre el peso 400) y `Nunito normal`. Evidencia: `.playwright-mcp/verify2-report.json`.

- [x] **Task 2: Crear capa modular de datos ficticios (`app/_data/`)**
  - **Files:** `app/_data/types.ts`, `app/_data/mock.ts`, `app/_data/index.ts`
  - **Acceptance:** Tipos exportados e inmutables; `mock.ts` contiene los datos exactos de Caro Giménez, Sala Soles, navegación y las 3 publicaciones (`Mateo - LOGRO`, `Mateo - ACTIVIDAD` con foto, `Anuncio general - ANUNCIO`) junto con selectores de acceso.
  - **Verify:** `npx tsc --noEmit`

- [x] **Task 3: Crear componentes base UI (`components/ui/`)**
  - **Files:** `components/ui/icons.tsx`, `components/ui/avatar.tsx`
  - **Acceptance:** Todos los SVGs del mockup (sol, plus, home, niños, campana, usuario, logout, cámara, imagen, corazón, comentario, megáfono, hamburguesa, cerrar) tipados y reutilizables; componente `Avatar` soporta inicial o ícono.
  - **Verify:** `npx tsc --noEmit`

- [x] **Task 4: Crear Sidebar Desktop + Drawer Hamburguesa Mobile (`components/layout/`)**
  - **Files:** `components/layout/nav-item.tsx`, `components/layout/sidebar.tsx`, `components/layout/sidebar-content.tsx`, `components/layout/brand.tsx`, `components/layout/mobile-nav.tsx`
  - **Acceptance:** En desktop se muestra el `<aside>` de `248px` idéntico al mockup; en mobile se muestra la barra superior con botón hamburguesa que abre/cierra el Drawer lateral con overlay.
  - **Verify:** `npx tsc --noEmit`

- [x] **Task 5: Crear componentes del Feed y ensamblar `app/page.tsx`**
  - **Files:** `components/feed/post-badge.tsx`, `components/feed/feed-header.tsx`, `components/feed/quick-composer.tsx`, `components/feed/post-card.tsx`, `app/page.tsx`
  - **Acceptance:** `app/page.tsx` obtiene los datos desde `@/app/_data` y renderiza el layout completo; los botones/enlaces son estáticos (`href="#"` o `<button type="button">`) sin errores.
  - **Verify:** `npx tsc --noEmit` y `npm run build`

- [x] **Task 6: Verificación visual y de calidad**
  - **Files:** Capturas en `.playwright-mcp/`
  - **Acceptance:** `npm run build` exitoso, sin errores de ESLint en `app/` ni `components/`, y validación visual en desktop (`1280x800`) y mobile (`375x812` con Drawer cerrado y abierto).
  - **Verify:** `npm run build`, `npm run lint` y Playwright MCP.

## 9. Verificación Independiente (spec-verifier, 2026-12-18)

Verificación con evidencia real sobre el código actual y el build de producción servido localmente (`npm run build` + `npm run start -- -p 3100`). Capturas nuevas en `.playwright-mcp/verify-*.png`.

- **Comandos:** `npx tsc --noEmit` → exit 0; `npm run lint` → exit 0; `npm run build` → exit 0 (Next.js 16.4.3, `/` prerenderizada como estática).
- **Task 1:** ❌ Ver nota de la tarea: falta `Nunito` italic 400. El patrón `next/font/google` con `variable` en `<html lang="es">` y `@theme inline` coincide con la documentación de Next.js 16 (Context7, `/vercel/next.js`).
- **Task 2:** ✅ `app/_data/types.ts` coincide con el spec (tipos `readonly`); `mock.ts` contiene Caro Giménez, Sala Soles, 4 ítems de navegación y las 3 publicaciones exactas; selectores y barrel `index.ts` correctos.
- **Task 3:** ✅ Los 14 íconos del mockup en `components/ui/icons.tsx`, tipados y reutilizables; `Avatar` soporta inicial e ícono.
- **Task 4:** ✅ Desktop 1280x800: `<aside>` de 248px visible y topbar oculto. Mobile 375x812: topbar con hamburguesa; Drawer de 248x812 en `x=0`, overlay 375x812 (`z-40` bajo el Drawer `z-50`), `Escape` y clic en overlay cierran, scroll del body bloqueado mientras está abierto y `aria-expanded` correcto. Evidencia: `verify-desktop-1280x800.png`, `verify-mobile-375x812-closed.png`, `verify-mobile-375x812-drawer.png` y mediciones DOM con Playwright.
  - **Observación:** el panel del Drawer no aplica `transition-transform duration-200` (se monta/desmonta con `isOpen &&` en `components/layout/sidebar.tsx`), así que aparece y desaparece sin animación deslizante; el resto del diseño de la sección 6 coincide.
- **Task 5:** ✅ `app/page.tsx` consume `@/app/_data` y renderiza el layout completo; enlaces y botones estáticos (`href="#"` o `type="button"`).
- **Task 6:** ✅ `npm run build` y `npm run lint` exitosos; validación visual con Playwright real y revisión de capturas con visión (el MCP de Playwright no estaba expuesto en la sesión). Comparación con `references/pantallas/feed.dc.html` y `references/screenshots/feed.png`: colores, tipografía, medidas, iconos y textos coinciden en desktop. Sin desborde horizontal a 320, 375 y 1280px; 0 errores o avisos de consola. Evidencia: `.playwright-mcp/verify-desktop-1280x800.png`, `verify-mobile-375x812-closed.png`, `verify-mobile-375x812-drawer.png`, `verify-mobile-320x568-closed.png`, `verify-mobile-320x568-drawer.png`.
- **Líneas LF:** todos los archivos de `app/` y `components/` verificados sin CR (LF).

## 10. Verificación Independiente (spec-verifier, 2026-12-20)

Verificación con evidencia real sobre el commit `eb72d7f`. Dependencias instaladas con `npm install`; app de producción servida con `npm run build` + `npm run start -- -p 3100` y revisada con Chrome headless mediante `playwright-core` (script `.playwright-mcp/verify.js`). Capturas nuevas en `.playwright-mcp/verify-*.png` y mediciones en `.playwright-mcp/verify-report.json`.

- **Comandos:** `npx tsc --noEmit` → exit 0 (tras `npm run build`; antes del build falla con `TS2304: Cannot find name 'LayoutProps'` porque el tipo lo genera Next.js en `.next/types`); `npm run lint` → exit 0; `npm run lint:md` → exit 0; `npm run build` → exit 0 (Next.js 16.4.3, `/` prerenderizada como estática).
- **Context7:** `npx ctx7@latest docs /vercel/next.js` confirma que `next/font/google` acepta `style: ['normal', 'italic']` y `variable`; el patrón de `app/layout.tsx` es correcto salvo que no declara `style`.
- **Task 1:** ❌ `Nunito` italic 400 sigue ausente (`document.fonts` solo registra `Nunito` normal 200–1000 y `Fredoka` normal 300–700). El resto se cumple: `@theme inline`, fondo `#F6ECDF`, scrollbar y fuentes aplicadas (`body` usa `Nunito`, `h1` usa `Fredoka`).
- **Task 2:** ✅ `app/_data/types.ts`, `mock.ts` e `index.ts` conservan los datos exactos del mockup y los selectores `getCurrentTeacher`, `getClassroomSummary`, `getNavigationItems`, `getFeedPosts` y `getHomeFeedPageData`.
- **Task 3:** ✅ Los 14 íconos de `components/ui/icons.tsx` están exportados y tipados; `Avatar` acepta inicial o ícono.
- **Task 4:** ✅ Desktop 1280x800: `<aside>` de 248×800 visible, `header` móvil oculto y `main` con `overflow-y: auto`. Mobile 375x812 y 320x568: topbar con botón `Abrir menú` (`aria-expanded` correcto), Drawer de 248px en `x=0`, overlay de 375×812 con `z-40` bajo el Drawer `z-50`, cierre por overlay y por `Escape`, scroll del body bloqueado mientras está abierto y sin desborde horizontal (`scrollWidth === clientWidth`).
- **Task 5:** ✅ `app/page.tsx` consume `@/app/_data`, renderiza los 3 posts y los enlaces/botones son estáticos.
- **Task 6:** ✅ `npm run build`, `npm run lint` y `npm run lint:md` exitosos; 0 errores o avisos de consola. Revisión visual de `.playwright-mcp/verify-desktop-1280x800.png` contra `references/screenshots/feed.png` y `references/pantallas/feed.dc.html`: colores, tipografía, medidas, íconos y textos coinciden. Revisadas también `verify-mobile-375x812-closed.png`, `verify-mobile-375x812-drawer.png`, `verify-mobile-320x568-closed.png` y `verify-mobile-320x568-drawer.png`.
- **Desviaciones abiertas (secciones 2 y 6, sin criterio de aceptación propio en las tasks):**
  - El Drawer no tiene transición de 200 ms: `transitionProperty` calcula `all 0s` y el panel se monta/desmonta con `isOpen &&`.
  - `Escape` cierra el Drawer pero no devuelve el foco al botón hamburguesa; al pulsar `Tab` el foco sale del diálogo y pasa al contenido del feed (no hay trampa de foco).
  - Si el viewport pasa a 1280px con el Drawer abierto, el Drawer sigue montado (oculto por CSS) y el `body` mantiene `overflow: hidden`.
  - `components/layout/sidebar.tsx` es `"use client"` y también renderiza el `<aside>` de escritorio, mientras que la sección 2 dice que el Client Component es solo el contenedor del Drawer.
- **Líneas LF:** `grep -rlU $'\r' app components` no devuelve archivos de código (solo `app/favicon.ico`, binario). `references/` sin cambios (`git status --short -- references` y `git diff --name-only -- references` vacíos). Sin `any` explícito en `app/` ni `components/`.
- **Estado:** el spec no está listo para `Implemented` mientras la Task 1 siga en `[ ]`. El `Status` actual (`Implemented`) no coincide con las tasks; lo actualiza un humano.

## 11. Verificación Independiente tras correcciones (spec-verifier, 2026-12-20)

Se corrigieron las desviaciones de la sección 10 y se repitió la verificación sobre la app de producción (`npm run build` + `npm run start -- -p 3100`) con Chrome headless. Evidencia: `.playwright-mcp/verify2-report.json` y capturas `.playwright-mcp/verify2-*.png`.

- **Comandos:** `npm run lint` → exit 0; `npm run build` → exit 0; `npx tsc --noEmit` → exit 0; `npm run lint:all` → exit 0.
- **Task 1:** ✅ `Nunito` italic. Evidencia: `document.fonts` registra `Nunito italic 200 1000` y `Nunito normal 200 1000`; `Fredoka normal 300 700`; `body` usa `Nunito` y `h1` usa `Fredoka`. `@theme inline`, fondo `#F6ECDF` y scrollbar se mantienen.
- **Tasks 2–6:** ✅ Sin regresiones. Desktop 1280x800 con `<aside>` de 248×800 y cabecera móvil oculta; 3 publicaciones; 0 errores de consola; sin desborde horizontal a 320, 375 y 1280px; revisión visual de `verify2-desktop-1280x800.png`, `verify2-mobile-375x812-closed.png`, `verify2-mobile-375x812-drawer.png` y `verify2-mobile-320x568-drawer.png` comparable con `references/screenshots/feed.png`.
- **Sección 2 (frontera cliente/servidor):** ✅ `components/layout/sidebar.tsx` es Server Component; `components/layout/mobile-nav.tsx` es el único Client Component de navegación.
- **Sección 6 (Drawer):** ✅ Transición de `transform` con `0.2s` en el panel y `opacity 0.2s` en el overlay; `Escape` cierra, devuelve el foco al botón `Abrir menú` y restaura el scroll; `Tab` y `Shift+Tab` mantienen el foco dentro del diálogo (12 pulsaciones comprobadas); al pasar a 1280px con el Drawer abierto, `aria-expanded` pasa a `false` y `body` recupera `overflow: visible`; el overlay y el botón `Cerrar menú` cierran el Drawer; `aria-hidden` e `inert` ocultan el panel cerrado.
- **Límites:** `references/` sin cambios; sin `\r` en `app/` ni `components/` (solo `app/favicon.ico`, binario); sin `any` explícito; `package.json` sin dependencias nuevas.
- **Estado:** todas las tasks quedan en `[x]`. El `Status` del spec lo confirma o cambia un humano según el flujo del proyecto.

## 12. Verificación Independiente (spec-verifier, 2026-12-21)

Verificación sobre el commit `f3d4d08`, con el build de producción servido en `http://localhost:3100`. Ejecución registrada en `.playwright-mcp/runs/20261221-2004/MANIFEST.md`.

- **Comandos:** `npm run lint:all` → exit 0; `npx tsc --noEmit` → exit 0; `npm run build` → exit 0; `npm run test:e2e` → exit 0 (49 pruebas).
- **Evidencia visual:** capturas de la ejecución en `.playwright-mcp/runs/20261221-2004/` (`desktop-1280x800.png`, `mobile-375x812-drawer-closed.png`, `mobile-375x812-drawer-open.png`), comparadas con la baseline `.playwright-mcp/baselines/home-feed/` y `references/screenshots/feed.png`; 0 errores de consola y sin desborde horizontal en 1280x800.
- **Task 1:** ✅ `Nunito italic 200 1000` y `Nunito normal 200 1000` presentes en `document.fonts`, junto con `Fredoka normal 300 700`.
- **Tasks 2–6:** ✅ Sin regresiones; el Drawer mantiene transición de `0.2s`, cierre con `Escape` devolviendo el foco a `Abrir menú`, scroll restaurado y cierre al pasar a escritorio.
- **Sección 2 (frontera cliente/servidor):** ✅ `components/layout/sidebar.tsx` es Server Component; `components/layout/mobile-nav.tsx` es el único Client Component de navegación.
- **Sección 6 (Drawer):** ✅ `transitionDuration` de `0.2s`; `body` con `overflow: hidden` abierto y `visible` cerrado; `Escape` devuelve el foco a `Abrir menú`; al pasar a 1280x800 con el Drawer abierto, `aria-expanded` pasa a `false` y el body recupera el scroll.
- **Límites:** `references/` sin cambios (`git status --short -- references` y `git diff --name-only -- references` vacíos); sin `\r` en `app/` ni `components/`; sin `any` explícito; `package.json` sin dependencias nuevas.
- **Estado:** todas las tasks quedan en `[x]`. Solo un humano actualiza `Status`; el spec no tiene checks pendientes.
