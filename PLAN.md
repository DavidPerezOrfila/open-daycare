# PLAN — Arreglos del bucle de verificación

- **Fecha:** 2026-12-19
- **Origen:** auditoría con `loop-design-check` del agente `spec-verifier`, del flujo `/spec-impl` y de `specs/SPEC-home-feed.md`.
- **Estado:** Completado

## Reglas del plan

- Hay un slice por cada arreglo recomendado en la auditoría: cinco slices.
- Cada slice se implementa, se revisa y se mergea por separado. Orden recomendado: 1 → 2 → 3 → 5 → 4. El Slice 4 va después del Slice 5 para no congelar una baseline visual con desviaciones abiertas.
- Gate obligatorio al terminar cada slice: `npm run lint:all`, `npx tsc --noEmit` y, si toca código de la app, `npm run build`.
- Solo un humano marca un slice como terminado y cambia `Status` en los specs. El agente no cierra slices ni acepta su propio trabajo.
- Ningún slice modifica `references/`. Las copias de skills de `.claude/skills/` y `.agents/skills/` se mantienen sincronizadas.
- Si un slice necesita una decisión de producto o de alcance, el agente para y pregunta antes de tocar código o de reescribir el spec.

## Seguimiento

Solo el humano marca `[x]` en esta lista.

- [x] Slice 1 — Separar estado del spec y verificación
- [x] Slice 2 — Quitar al juez la escritura libre de criterios
- [x] Slice 3 — Añadir checks de límites y permisos de lectura de git
- [x] Slice 4 — Evidencia reproducible y baseline visual
- [x] Slice 5 — Resolver las desviaciones abiertas del home feed

## Slice 1 — Separar estado del spec y verificación

**Problema:** `specs/SPEC-home-feed.md` dice `Status: Implemented` y tiene la Task 1 sin cumplir. `/spec-impl` le pide al implementador verificar sus propios criterios y cambiar el estado a `Implemented`, sin pasar obligatoriamente por `spec-verifier`.

**Objetivo:** que `Implemented` signifique "verificado y aceptado", y que la decisión la tome un humano después de leer el informe del verificador.

**Archivos:**

- `.claude/skills/spec-impl/SKILL.md`
- `.agents/skills/spec-impl/SKILL.md`
- `.opencode/agents/spec-verifier.md`
- `AGENTS.md`
- `specs/SPEC-home-feed.md`

**Tareas:**

1. En `spec-impl`, quitar la instrucción de que el implementador verifique los criterios y pase el estado a `Implemented`. Al terminar, debe indicar: ejecuta `/spec-verifier`, revisa el informe y solo el humano cambia `Status`.
2. En `spec-verifier`, añadir una regla fija: nunca cambiar `Status`. Si queda algún check en `[ ]`, el informe debe decir que el spec no está listo para `Implemented`.
3. En `AGENTS.md`, documentar el flujo completo: `/spec` → aprobación humana (`Approved`) → `/spec-impl` → `/spec-verifier` → aceptación humana (`Implemented`).
4. Normalizar `specs/SPEC-home-feed.md`: mientras la Task 1 siga en `[ ]`, su estado no puede ser `Implemented`. El humano decide si vuelve a `Approved` o si primero se corrige el código.
5. Añadir al informe del verificador un recordatorio de que el humano es quien actualiza `Status`.

**Criterios de aceptación:**

- [x] `grep -R "update the spec's state to" .claude/skills/spec-impl .agents/skills/spec-impl` no devuelve nada.
- [x] El prompt de `spec-verifier` prohíbe explícitamente cambiar `Status`.
- [x] `AGENTS.md` describe la aprobación humana después del informe del verificador.
- [x] No existe ningún spec con `Status: Implemented` que tenga tasks en `[ ]`.
- [x] `npm run lint:all` termina con 0 problemas.

**Límites:** el slice no cambia el alcance del home feed ni la redacción de sus tasks; no toca código de la app.

## Slice 2 — Quitar al juez la escritura libre de criterios

**Problema:** `spec-verifier` tiene permiso de escritura sobre `specs/*` y puede cambiar la redacción de las tasks o de los criterios que evalúa. La única defensa es una frase del prompt.

**Objetivo:** que el verificador solo marque checks y añada evidencia. Cualquier cambio de redacción lo propone en el informe y lo aplica un humano.

**Archivos:**

- `.opencode/agents/spec-verifier.md`
- `.opencode/commands/spec-verifier.md`
- `AGENTS.md`

**Tareas:**

1. En `spec-verifier`, limitar la edición de specs a dos operaciones: cambiar el estado de un checkbox (`[x]` ↔ `[ ]`) según la evidencia y añadir la línea de evidencia debajo del check.
2. Prohibir cambiar la redacción de Tasks, Acceptance, Scope, Status y las secciones de evidencia existentes.
3. Si un check es ambiguo o incorrecto, el verificador debe escribir en el informe: check actual, redacción propuesta, motivo y evidencia. No lo aplica en el spec.
4. Pedir en el informe final la salida de `git diff -- specs/` para que el humano vea todo cambio hecho por el verificador.
5. En `AGENTS.md`, añadir que los cambios del verificador en `specs/` se revisan antes del merge.

**Criterios de aceptación:**

- [x] El prompt de `spec-verifier` indica que solo puede cambiar el estado de los checkboxes y añadir líneas de evidencia.
- [x] El prompt exige mostrar `git diff -- specs/` en el informe final.
- [x] El comando `/spec-verifier` pide revisar ese diff.
- [x] Una prueba manual con un check ambiguo deja el texto original y una propuesta en el informe, sin editar el criterio.
- [x] `npm run lint:all` termina con 0 problemas.

**Límites:** el verificador conserva la capacidad de marcar `[ ]` cuando un check falla. No se le quita la escritura de checkboxes ni de líneas de evidencia.

## Slice 3 — Añadir checks de límites y permisos de lectura de git

**Problema:** los límites de la sección 7 del spec (LF, sin `any`, no tocar `references/`) no están en `Acceptance`. Además, el verificador no tiene permiso de shell para `git status` ni `git diff`, así que no puede comprobar esos límites por comando.

**Objetivo:** que el verificador compruebe por comando los límites del proyecto y los reporte junto con la evidencia de las tasks.

**Archivos:**

- `.opencode/agents/spec-verifier.md`
- `AGENTS.md`

**Tareas:**

1. Permitir en shell solo lectura de git: `git status *`, `git diff *` y `git log *`. No permitir `git add`, `git commit`, `git push` ni `git checkout`.
2. Añadir a la checklist del verificador estos checks de límites:
   - `references/` sin cambios: `git status --short -- references` y `git diff --name-only -- references` deben quedar vacíos.
   - LF en `app/` y `components/`: `grep -rlU $'\r' app components` debe quedar vacío.
   - Sin `any` explícito en el TypeScript de `app/` y `components/`.
   - Sin dependencias nuevas en `package.json` que el spec no justifique.
3. Escribir en el informe una sección "Límites comprobados" con el comando y el resultado de cada punto.
4. Si el spec tiene una sección de límites propia, añadir sus puntos a la misma sección del informe.

**Criterios de aceptación:**

- [x] El bloque de permisos de `spec-verifier` incluye `shell git status *`, `shell git diff *` y `shell git log *`, y no incluye escritura de git.
- [x] El prompt del verificador contiene los cuatro checks de límites y la sección "Límites comprobados" en el informe.
- [x] En este repo, `git status --short -- references` y `git diff --name-only -- references` devuelven salida vacía.
- [x] `grep -rlU $'\r' app components` devuelve salida vacía.
- [x] `npm run lint:all` termina con 0 problemas.

**Límites:** el verificador no puede hacer commits, merges ni cambios de rama. Los checks de límites no sustituyen a los criterios de aceptación del spec.

## Slice 4 — Evidencia reproducible y baseline visual

**Problema:** `.playwright-mcp/` mezcla artefactos viejos de octubre y noviembre con capturas nuevas. Las capturas están ignoradas por git y no hay manifiesto de comandos con códigos de salida. `opencode.json` usa `@playwright/mcp@latest` sin versión fija. La comparación visual es subjetiva y no tiene baseline a viewports fijos.

**Objetivo:** que cada verificación deje un rastro ordenado, asociado a un commit, con comandos, resultados y capturas. Que la comparación visual use viewports fijos y una baseline aprobada.

**Archivos:**

- `opencode.json`
- `.opencode/agents/spec-verifier.md`
- `.playwright-mcp/.gitignore`
- `.gitignore`
- `AGENTS.md`
- `specs/SPEC-home-feed.md`

**Tareas:**

1. Fijar una versión exacta y validada de `@playwright/mcp` en `opencode.json`. Quitar `@latest`. Documentar en `AGENTS.md` cómo instalar el navegador que corresponde a esa versión.
2. Cambiar la convención a `.playwright-mcp/runs/<YYYYMMDD-HHMM>/`, una carpeta por ejecución. El verificador no escribe capturas sueltas en la raíz de `.playwright-mcp/`.
3. Añadir a cada ejecución un `MANIFEST.md` con: fecha, SHA del commit, comandos ejecutados y código de salida, versiones de Next.js y Playwright, viewports y estados, y ruta de cada captura.
4. Permitir en git solo los `MANIFEST.md` de cada ejecución y las baselines aprobadas. Ignorar las capturas y los logs de cada ejecución. Mantener todo dentro de `.playwright-mcp/`.
5. Limpiar los artefactos viejos y sueltos de `.playwright-mcp/` (logs de octubre y noviembre, `home.png`, `e2e-*.png`) para que no se confundan con evidencia nueva.
6. Guardar una baseline visual aprobada por un humano en `.playwright-mcp/baselines/home-feed/`: desktop 1280x800, mobile 375x812 con Drawer cerrado y mobile 375x812 con Drawer abierto. El verificador compara contra esa baseline y deja la ruta en el spec y en el manifiesto.
7. Copiar el resumen del manifiesto (SHA, comandos, códigos de salida y carpeta de la ejecución) en la sección de verificación del spec, porque las capturas siguen fuera de git.

**Criterios de aceptación:**

- [x] `opencode.json` fija una versión exacta de `@playwright/mcp`; `grep -n "@latest" opencode.json` no devuelve nada.
- [x] Existe una plantilla de `MANIFEST.md` en `spec-verifier` y cada ejecución crea `.playwright-mcp/runs/<id>/MANIFEST.md`.
- [x] `git check-ignore` marca como ignoradas las capturas y los logs de `runs/`, y no marca como ignorados los `MANIFEST.md`.
- [x] No quedan artefactos viejos sueltos en la raíz de `.playwright-mcp/`.
- [x] Hay baseline aprobada por un humano en `.playwright-mcp/baselines/home-feed/` para los tres estados indicados.
- [x] La sección de verificación de `specs/SPEC-home-feed.md` cita el SHA, la carpeta de ejecución y los códigos de salida.
- [x] `npm run lint:all` termina con 0 problemas.

**Límites:** no se toca `references/`. No se añaden dependencias a `package.json` sin aprobación humana. Las capturas de ejecuciones no se versionan; solo los manifiestos y las baselines aprobadas.

## Slice 5 — Resolver las desviaciones abiertas del home feed

**Problema:** quedan desviaciones entre el spec y el código:

- La Task 1 exige `Nunito italic 400` y el layout solo carga estilo normal.
- La sección 2 dice que el Client Component es solo el contenedor del Drawer, pero `components/layout/sidebar.tsx` es `"use client"` y también renderiza el `<aside>` de escritorio.
- El Drawer no tiene la transición de 200 ms que pide la sección 6.
- `Escape` cierra el Drawer, pero no devuelve el foco al botón hamburguesa. Tampoco hay trampa de foco. Si se pasa de móvil con el Drawer abierto a escritorio, el Drawer sigue montado y el body mantiene el scroll bloqueado.
- `specs/SPEC-home-feed.md` está en `Implemented` con la Task 1 en `[ ]`.

**Objetivo:** cerrar las desviaciones y dejar el spec y el código alineados. Las decisiones que cambian el alcance las toma un humano.

**Archivos:**

- `app/layout.tsx`
- `components/layout/sidebar.tsx`
- `components/layout/mobile-nav.tsx` (nuevo, si se separa la parte cliente)
- `specs/SPEC-home-feed.md`

**Tareas:**

1. Preguntar al humano por `Nunito italic 400`. Opción A: cargar el estilo italic en `app/layout.tsx` con `style: ["normal", "italic"]`. Opción B: quitar el requisito del spec si el diseño no usa italic. No reescribir el spec sin la decisión humana.
2. Resolver la frontera cliente/servidor. Opción A: separar la topbar y el Drawer móvil en un componente cliente y dejar el `<aside>` de escritorio como Server Component. Opción B: actualizar la sección 2 del spec para declarar que el sidebar completo es cliente. Elegir una opción con aprobación humana.
3. Añadir la transición de entrada y salida del Drawer de 200 ms sin romper el cierre con overlay ni con `Escape`. Si el Drawer queda montado al cerrar, usar `inert` o `aria-hidden` y `pointer-events-none`.
4. Hacer que `Escape` use la misma función `close()` que el botón de cierre, para devolver el foco al botón hamburguesa. Añadir trampa de foco dentro del diálogo. Cerrar el Drawer y restaurar el scroll del body cuando el viewport pase a `md` o más.
5. Repetir `/spec-verifier` sobre `specs/SPEC-home-feed.md`. Si todas las tasks quedan en `[x]`, el humano cambia `Status` a `Implemented`. Si alguna falla, el spec no se marca como implementado.

**Criterios de aceptación:**

- [x] Hay una decisión humana registrada para `Nunito italic 400` (cargar el estilo o quitar el requisito).
- [x] Si se carga el estilo: `document.fonts` incluye `Nunito` con estilo `italic` y peso 400.
- [x] El código y el spec coinciden en qué parte es Client Component, aplicada con la opción aprobada.
- [x] El Drawer se abre y se cierra con una transición de 200 ms.
- [x] `Escape` cierra el Drawer y devuelve el foco al botón hamburguesa. El foco no sale del diálogo mientras está abierto.
- [x] Si el viewport pasa a escritorio con el Drawer abierto, el Drawer se cierra y el body recupera el scroll.
- [x] `/spec-verifier` reporta todas las tasks en `[x]`, sin checks fallidos, y solo entonces el humano cambia `Status` a `Implemented`.
- [x] `npm run lint:all`, `npx tsc --noEmit` y `npm run build` terminan con 0.

**Límites:** no se toca `references/`. No se rediseña el feed ni se añaden rutas, datos o dependencias nuevas.

<!-- markdownlint-disable MD025 -->

# PLAN — Auditoría de código (2026-12-21)

- **Fecha:** 2026-12-21
- **Origen:** auditoría `ponytail-audit` del repositorio completo.
- **Estado:** Completado

## Reglas del plan de auditoría

- Hay un slice por cada recomendación de la auditoría: ocho slices.
- Cada slice se implementa, se revisa y se mergea por separado. Orden recomendado: 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8.
- Gate obligatorio al terminar cada slice: `npm run lint:all`, `npx tsc --noEmit` y, si toca código de la app, `npm run build`; si toca pruebas o configuración de Playwright, `npm run test:e2e`.
- Solo un humano marca un slice como terminado.
- Ningún slice modifica `references/` ni cambia specs de producto.
- Las fixtures de `e2e/fixtures.ts` se conservan como oráculo independiente. No se reemplazan por datos importados del mock.

## Seguimiento de la auditoría

Solo el humano marca `[x]` en esta lista.

- [x] Slice 1 — Fijar la versión de Playwright MCP
- [x] Slice 2 — Cubrir foco, trampa de foco y resize del Drawer
- [x] Slice 3 — Añadir cobertura e2e del home feed
- [x] Slice 4 — Proteger las fixtures independientes contra deriva
- [x] Slice 5 — Usar los colores de avatar del perfil del profesor
- [x] Slice 6 — Anunciar los resultados de búsqueda
- [x] Slice 7 — Evitar el doble build en CI
- [x] Slice 8 — Eliminar el export muerto

## Slice 1 — Fijar la versión de Playwright MCP

**Problema:** `opencode.json` ejecuta `@playwright/mcp@latest`; cada sesión puede bajar y ejecutar una versión distinta sin revisión.

**Objetivo:** fijar una versión exacta y actualizarla solo de forma deliberada.

**Archivos:**

- `opencode.json`

**Tareas:**

1. Reemplazar `@playwright/mcp@latest` por `@playwright/mcp@0.0.88`, versión consultada en npm el 2026-12-21.
2. No añadir la dependencia a `package.json` ni cambiar `skills-lock.json`.

**Criterios de aceptación:**

- [x] `grep -n "@latest" opencode.json` no devuelve nada.
- [x] Un parseo JSON confirma que el comando contiene `@playwright/mcp@0.0.88`.
- [x] `npm run lint:all` termina en 0.

**Límites:** no se instala ni se ejecuta una versión nueva durante este slice.

## Slice 2 — Cubrir foco, trampa de foco y resize del Drawer

**Problema:** `MobileNav` devuelve el foco, lo atrapa y se cierra al pasar a escritorio, pero `e2e/kids-responsive.spec.ts` solo comprueba `aria-expanded` y `aria-hidden`.

**Objetivo:** dejar una prueba de regresión para el comportamiento de teclado y scroll que ya existe.

**Archivos:**

- `e2e/kids-responsive.spec.ts`

**Tareas:**

1. En la prueba de cierre con `Escape`, comprobar que `Abrir menú` recibe el foco.
2. Abrir el Drawer y comprobar que `Tab` desde el último enlace vuelve al primer elemento focusable; comprobar también `Shift+Tab` desde el primero.
3. Abrir el Drawer, cambiar el viewport a 1280px y comprobar `aria-expanded="false"` y que `document.body.style.overflow` deja de ser `hidden`.

**Criterios de aceptación:**

- [x] Las pruebas pasan en `/kids` y en un perfil.
- [x] Eliminar `menuButtonRef.current?.focus()` hace fallar la prueba de `Escape`.
- [x] `npm run test:e2e`, `npm run lint:all`, `npx tsc --noEmit` y `npm run build` terminan en 0.

**Límites:** no se cambia `components/layout/mobile-nav.tsx` salvo que una prueba exponga un bug real.

## Slice 3 — Añadir cobertura e2e del home feed

**Problema:** `e2e/` no cubre `/`; el feed principal solo está protegido por el build y por comprobaciones manuales.

**Objetivo:** detectar regresiones visibles del feed en CI.

**Archivos:**

- `e2e/home-feed.spec.ts` (nuevo)
- `e2e/kids-responsive.spec.ts`

**Tareas:**

1. Crear un smoke test de `/` que compruebe `Buenas, Caro`, las tres publicaciones y las etiquetas `LOGRO`, `ACTIVIDAD`, `ANUNCIO`.
2. Comprobar el enlace `Compartí un momento…` y que `Feed` es el enlace activo.
3. Añadir `/` al bucle de errores de consola de `e2e/kids-responsive.spec.ts`.

**Criterios de aceptación:**

- [x] El nuevo spec falla si desaparece una publicación o cambia una categoría.
- [x] `/` queda incluido en la comprobación de errores de consola.
- [x] `npm run test:e2e`, `npm run lint:all`, `npx tsc --noEmit` y `npm run build` terminan en 0.

**Límites:** no se añaden datos, rutas ni interacciones nuevas al feed.

## Slice 4 — Proteger las fixtures independientes contra deriva

**Problema:** `e2e/fixtures.ts` y `MOCK_CHILDREN` son copias que deben cambiar juntas. Borrar las fixtures debilitaría el oráculo de los tests.

**Objetivo:** conservar fixtures independientes y hacer que cualquier niño nuevo o slug distinto falle en CI hasta actualizar la fixture.

**Archivos:**

- `e2e/data-consistency.spec.ts` (nuevo)
- `e2e/fixtures.ts`
- `app/_data/mock.ts`

**Tareas:**

1. Importar `getChildSummaries` desde `../app/_data/mock` y `CHILDREN` desde `./fixtures`.
2. Añadir un test que compare cantidad de niños y la lista de slugs en el mismo orden.
3. No reemplazar las fixtures existentes por datos mock ni importar `e2e/` desde código de producción.

**Criterios de aceptación:**

- [x] El test pasa con los ocho niños actuales.
- [x] Añadir un niño solo a `MOCK_CHILDREN` hace fallar el test.
- [x] `npm run test:e2e`, `npm run lint:all`, `npx tsc --noEmit` y `npm run build` terminan en 0.

**Límites:** no se elimina la duplicación intencional de datos esperados.

## Slice 5 — Usar los colores de avatar del perfil del profesor

**Problema:** `SidebarContent` y `QuickComposer` hardcodean `#F2937A` y blanco, mientras `TeacherProfile.avatarBg` y `avatarText` no se usan.

**Objetivo:** que el avatar del profesor salga de la misma fuente de datos que el resto de avatares.

**Archivos:**

- `components/layout/sidebar-content.tsx`
- `components/feed/quick-composer.tsx`
- `components/ui/avatar.tsx`

**Tareas:**

1. Pasar `style={{ backgroundColor: teacher.avatarBg, color: teacher.avatarText }}` a los dos `Avatar`, siguiendo el patrón de `KidCard` y `ChildHeader`.
2. Eliminar `bgClassName` y `textClassName` de `Avatar` y de su plantilla de clases.
3. Buscar en todo el repositorio que no queden usos de esas props.

**Criterios de aceptación:**

- [x] `grep -R "bgClassName\|textClassName" components app` no devuelve nada.
- [x] Los avatares del sidebar y del composer usan `teacher.avatarBg`/`avatarText`.
- [x] `npm run lint:all`, `npx tsc --noEmit`, `npm run build` y `npm run test:e2e` terminan en 0.

**Límites:** no se cambian los colores del mock ni el diseño visual.

## Slice 6 — Anunciar los resultados de búsqueda

**Problema:** el contador y el mensaje `Sin resultados para «…»` cambian sin región viva; un lector de pantalla no recibe feedback.

**Objetivo:** anunciar el resultado de filtrar sin leer toda la grilla en cada tecla.

**Archivos:**

- `components/kids/kids-search.tsx`
- `e2e/kids-list.spec.ts`

**Tareas:**

1. Añadir un elemento `role="status"` y `aria-live="polite"` visualmente oculto que anuncie `countLabel` o el mensaje de resultado vacío.
2. Mantener el contador y el mensaje visibles actuales sin cambios de texto.
3. Añadir una prueba que compruebe el texto del `status` tras buscar `xyz` y tras borrar la búsqueda.

**Criterios de aceptación:**

- [x] El elemento `status` anuncia `0 niños` o el mensaje vacío cuando no hay coincidencias.
- [x] La grilla no se incluye dentro de la región viva.
- [x] `npm run test:e2e`, `npm run lint:all`, `npx tsc --noEmit` y `npm run build` terminan en 0.

**Límites:** no se cambia la lógica de filtrado ni el diseño.

## Slice 7 — Evitar el doble build en CI

**Problema:** `.github/workflows/ci.yml` ejecuta `npm run build` y después `playwright.config.ts` vuelve a ejecutar `npm run build` en `webServer`.

**Objetivo:** conservar el build local automático y reutilizar el build ya hecho en CI.

**Archivos:**

- `playwright.config.ts`

**Tareas:**

1. Elegir el comando de `webServer` según `process.env.CI`: en CI, `npm run start -- -p 3100`; en local, `npm run build && npm run start -- -p 3100`.
2. Mantener el paso `Build` del workflow como responsable del build en CI.

**Criterios de aceptación:**

- [x] Con `CI` definido, el comando de Playwright no contiene `npm run build`.
- [x] Sin `CI`, el comando local sigue compilando antes de servir.
- [x] `npm run build && CI=1 npm run test:e2e` termina en 0.

**Límites:** no se cambia el workflow ni el puerto 3100.

## Slice 8 — Eliminar el export muerto

**Problema:** `formatParentStatus` se re-exporta desde `app/_data/index.ts`, pero solo `mock.ts` lo usa.

**Objetivo:** quitar superficie pública sin uso.

**Archivos:**

- `app/_data/index.ts`
- `app/_data/mock.ts`

**Tareas:**

1. Retirar `formatParentStatus` de la lista de exports de `app/_data/index.ts`.
2. Retirar `export { formatParentStatus }` del final de `mock.ts`; dejar la función local.
3. Confirmar que ningún test, spec o componente importa ese símbolo.

**Criterios de aceptación:**

- [x] `grep -R "formatParentStatus" app components e2e` solo encuentra la definición y el uso local en `mock.ts`.
- [x] `npm run lint:all`, `npx tsc --noEmit` y `npm run build` terminan en 0.

**Límites:** no se tocan los selectores que `SPEC-kids.md` exige exportar.
