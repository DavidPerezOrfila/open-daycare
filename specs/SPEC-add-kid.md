# SPEC-add-kid - Modal «Agregar niño» en la pantalla de niños

> **Status:** Implemented
> **Depends on:** SPEC-kids
> **Date:** 2027-01-01
> **Objective:** Abrir un diálogo modal con formulario al pulsar «Agregar niño» en `/kids`, con campos obligatorios salvo alergias y notas médicas, máscara de fecha `dd/mm/aaaa` y cierre sin persistencia al guardar o cancelar.

## Scope

**In:**

- Conectar el botón «Agregar niño» de `KidsHeader` (hoy `<Link href="#">`) a un diálogo modal en la propia ruta `/kids` (la URL no cambia y «Niños» sigue activo en la navegación).
- Formulario con la estética de `references/pantallas/agregar-nino.dc.html` dentro de un `<dialog>` nativo (cabecera con `Cancelar`, título `Agregar niño` y `Guardar`).
- Campos: Nombre completo (obligatorio), Fecha de nacimiento (obligatoria, con máscara automática `dd/mm/aaaa`), Sala (obligatoria, `<select>` con varias salas hardcodeadas), Alergias (opcional) y Notas médicas (opcional).
- Validación en cliente: nativa (`required`) para obligatorios y personalizada para fecha de calendario real, no futura y con edad entre 0 y 6 años.
- Cierre del modal con `Guardar` (solo si el formulario es válido), con `Cancelar` y con `Escape`; permanece en `/kids` sin modificar los datos mock.
- Responsive en desktop y mobile, textos en español y accesibilidad de diálogo y labels.

**Out of scope (for future specs):**

- Persistencia (backend, `localStorage` o estado global) ni alta real del niño en el listado `/kids`.
- Cambios en el listado `/kids` (tarjetas, búsqueda, pills), en `/kids/[slug]` o en vinculación de padres.
- Rutas nuevas (`/kids/nuevo`) o modales de edición.
- Autenticación, servicios externos o dependencias nuevas.

## Tech Stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4 y Playwright. Se reutiliza `<dialog>` nativo del navegador (`showModal()` / `close()`, `onClose`, `::backdrop`) y validación de formularios nativa con `setCustomValidity`. No se agregan dependencias.

## Commands

- Desarrollo: `npm run dev`
- Lint completo: `npm run lint:all`
- Tipos: `npx tsc --noEmit`
- Build: `npm run build`
- E2E de la feature: `npm run test:e2e -- e2e/kids-add-modal.spec.ts`

## Project Structure

```text
components/kids/add-kid-dialog.tsx    Nuevo componente "use client": botón «Agregar niño» + <dialog> con el formulario
components/kids/kids-header.tsx       Reemplaza el <Link href="#"> por <AddKidDialog />
components/ui/icons.tsx               Icono de chevron solo si no existe ya uno reutilizable
e2e/kids-add-modal.spec.ts            Pruebas e2e del modal, máscara, validación y cierre
specs/SPEC-add-kid.md                 Esta especificación
```

No se tocan `app/_data/types.ts`, `app/_data/mock.ts` ni `app/kids/page.tsx`.

## Modelo de datos

No introduce tipos ni mocks persistentes nuevos. Constantes locales en `components/kids/add-kid-dialog.tsx`:

```ts
const ROOM_OPTIONS = ["Soles", "Lunas", "Estrellas"] as const;
// Estado local del modal: open (boolean) y birthDate (string con formato dd/mm/aaaa).
// El <select> de sala usa "Soles" como valor inicial; alergias y notas médicas son strings sin required.
```

## Code Style

Componente cliente mínimo (`"use client"`), nombres en inglés, UI en español, alias `@/`, clases Tailwind, sin `any` y comentarios solo cuando aporten. Máscara sin librerías en un handler puro y testeable.

```tsx
// Solo dígitos (máx. 8) con "/" tras día y mes: "15032022" -> "15/03/2022"
function formatBirthDateInput(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  return digits
    .replace(/^(\d{2})(\d)/, "$1/$2")
    .replace(/^(\d{2}\/\d{2})(\d)/, "$1/$2");
}
```

El `<dialog>` se controla con `ref` (`showModal()` al abrir y `close()` al guardar válido) y `onClose` sincroniza el estado de React para que `Escape` no desincronice el modal. La validación de fecha escribe el mensaje en español con `input.setCustomValidity(...)` (y lo limpia al editar) para integrarse con la validación nativa de `required`. El botón de envío `Guardar` es `type="submit"`; `Cancelar` es `type="button"`.

## Contrato visual

Valores de `references/pantallas/agregar-nino.dc.html` adaptados a modal sobre `/kids`:

| Elemento           | Valores                                                                                                                                                                                                                                                                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Backdrop y tarjeta | Overlay oscuro semitransparente (`::backdrop` `bg-black/40`); tarjeta centrada `w-full max-w-[520px]`, fondo `#FBF4EC`, borde `#ECE0D0`, `rounded-[24px]`, sombra `0 20px 50px -24px rgba(63,54,46,.35)`                                                                                                                                                |
| Cabecera           | Padding `20px 26px`, borde inferior `#ECE0D0`; `Cancelar` (`#94887B`, peso 700, 15px), título `Agregar niño` (`font-display` Fredoka 600, 18px, `#3F362E`), `Guardar` (`#D9583C`, peso 800, 15px)                                                                                                                                                       |
| Cuerpo y labels    | Padding `24px 26px`; labels en mayúsculas 12px peso 800 tracking `.7px` color `#94887B` (`NOMBRE COMPLETO`, `FECHA DE NACIMIENTO`, `SALA`, `ALERGIAS (ETIQUETAS)`, `NOTAS MÉDICAS`)                                                                                                                                                                     |
| Inputs y select    | Fondo `#fff`, borde `1.5px solid #EADFD0`, `rounded-[14px]`, padding `13px 16px`, texto 15px `#3F362E`, placeholder `#B6A99B`; fecha con placeholder `dd/mm/aaaa` e `inputMode="numeric"`; nombre y fecha en fila de 2 columnas en desktop (`flex-col` en pantallas estrechas) y sala a ancho completo o en la misma fila manteniendo legibilidad móvil |
| Alergias y notas   | Placeholders `Ej. Maní, Lactosa` e `Indicaciones, medicación, contactos…`; `<textarea>` con `min-h-[90px]` y `resize-y`                                                                                                                                                                                                                                 |

## Testing Strategy

Playwright en `e2e/kids-add-modal.spec.ts` (patrón de `e2e/kids-list.spec.ts` y `e2e/auth-activation.spec.ts`), sin tests unitarios nuevos porque el proyecto no tiene runner unitario configurado. Verificar además manualmente desktop (1280x800) y mobile (375x812) con evidencias en `.playwright-mcp/runs/<YYYYMMDD-HHMM>/` si se usan capturas.

## Boundaries

- **Always:** labels asociados con `htmlFor`/`id`, botones con `type` explícito, validar antes de cerrar, ejecutar `npm run lint:all`, `npx tsc --noEmit` y `npm run test:e2e -- e2e/kids-add-modal.spec.ts` al terminar.
- **Ask first:** añadir dependencias, tocar mocks compartidos (`app/_data/`) o cambiar rutas existentes.
- **Never:** modificar `references/`, persistir datos reales, hacer commit de secretos ni editar `Status` de la spec (solo humano).

## Plan de implementación

1. Crear `components/kids/add-kid-dialog.tsx` con el botón «Agregar niño» (mismas clases visuales que el actual enlace de `KidsHeader`), el `<dialog>` accesible con `aria-labelledby`, los 5 campos (sala con `Soles`, `Lunas`, `Estrellas` y valor inicial `Soles`) y los cierres por `Cancelar` y `Escape`. Verificar con `npx tsc --noEmit`.
2. Añadir en el mismo componente la máscara `formatBirthDateInput` y la validación de fecha en `onSubmit` (fecha de calendario válida, no futura y edad de 0 a 6 años) con `setCustomValidity`. Verificar manualmente en `npm run dev` que `31/02/2022` y fechas futuras no permiten guardar y `15032022` se transforma en `15/03/2022`.
3. Sustituir el `<Link href="#">` de `components/kids/kids-header.tsx` por `<AddKidDialog />`. Verificar con `npm run build` que `/kids` compila.
4. Crear `e2e/kids-add-modal.spec.ts` cubriendo los criterios de aceptación y ejecutar `npm run lint:all`, `npx tsc --noEmit` y `npm run test:e2e -- e2e/kids-add-modal.spec.ts`.

## Success Criteria (Criterios de aceptación)

- [x] Al pulsar «Agregar niño» en `/kids` se abre un diálogo modal visible con título «Agregar niño» y la URL sigue siendo `/kids`.
  - Evidencia: Playwright MCP (`.playwright-mcp/runs/20270101-2128/`) muestra `dialog "Agregar niño"` activo con URL `http://localhost:3000/kids`; captura `desktop-1280x800-modal-open.png`. E2E: `abre el diálogo sin cambiar la URL y mantiene Niños activo` (ok).
- [x] Los labels `NOMBRE COMPLETO`, `FECHA DE NACIMIENTO` y `SALA` tienen `required` (o control obligatorio asociado); `ALERGIAS (ETIQUETAS)` y `NOTAS MÉDICAS` no son obligatorios y el `<select>` de sala ofrece `Soles`, `Lunas` y `Estrellas`.
  - Evidencia: `components/kids/add-kid-dialog.tsx` (`required` en fullName/birthDate/room, sin required en allergies/medicalNotes, `ROOM_OPTIONS`); snapshot accesible marca `[required]`; E2E `campos obligatorios, opcionales y salas disponibles` (ok).
- [x] Escribir `15032022` en Fecha de nacimiento deja el valor `15/03/2022` y no permite más de 10 caracteres con formato `dd/mm/aaaa`.
  - Evidencia: verificado en vivo con Playwright (`inputValue: "15/03/2022"`); `maxLength={10}` y `formatBirthDateInput` en el componente. E2E `máscara automática dd/mm/aaaa y límite de 10 caracteres` (ok).
- [x] Enviar con Nombre vacío o Fecha vacía no cierra el diálogo; enviar con `31/02/2022` o una fecha futura tampoco lo cierra y muestra error de validación.
  - Evidencia: E2E `valida obligatorios y fechas inválidas sin cerrar el diálogo` (ok): cubre vacío, `31/02/2022` ("fecha válida"), futura ("futura") y fuera de rango ("0 y 6 años").
- [x] Con Nombre y una Fecha válida, dejando Alergias y Notas médicas vacíos, pulsar `Guardar` cierra el diálogo y se sigue en `/kids` mostrando los 8 niños mock iniciales.
  - Evidencia: E2E `Guardar con nombre y fecha válidos cierra sin persistir y mantiene los 8 niños` (ok): URL `/kids`, 8 enlaces, sin «Martina López» y formulario reiniciado.
- [x] `Cancelar` y la tecla `Escape` cierran el diálogo sin guardar, y al volver a abrirlo tras guardar o cancelar se comporta de forma consistente (formulario reiniciado).
  - Evidencia: verificado en vivo con Playwright (Escape → `dialogOpen: false`, campo fecha `""`); E2E `Cancelar y Escape cierran sin guardar y reinician el formulario` (ok).
- [x] `npm run lint:all`, `npx tsc --noEmit` y `npm run test:e2e -- e2e/kids-add-modal.spec.ts` pasan en verde.
  - Evidencia: `lint:all` 0 issues; `tsc --noEmit` sin errores; `npm run build` OK; E2E 8/8 passed (13.9s).

## Decisiones

- **Sí:** modal sobre `/kids` con `<dialog>` nativo en lugar de ruta `/kids/nuevo`. Pedido explícito del usuario; `showModal()` aporta foco atrapado, `Escape` y backdrop sin dependencias ni lógica manual.
- **Sí:** `Guardar` valida y cierra sin persistir, y la lista mock no cambia. Elegido por el usuario y coherente con «solo front-end» y los mocks hardcodeados; alternativa de estado en memoria o `localStorage` descartada por añadir complejidad innecesaria.
- **Sí:** `<select>` con salas hardcodeadas (`Soles`, `Lunas`, `Estrellas`), `Soles` preseleccionada. Elegido por el usuario; mantiene el campo Sala obligatorio ya cumplido por defecto.
- **Sí:** máscara manual `dd/mm/aaaa` sin librería. El formato fijo español se resuelve con 8 dígitos y dos inserciones de `/`; `input type="date"` se descartó porque no garantiza el formato visible `dd/mm/aaaa`.
- **No:** añadir el niño nuevo a la grid tras guardar. Requeriría convertir los datos de Server Component a estado cliente compartido sin backend que los respalde.

## Riesgos

| Riesgo                                                             | Mitigación                                                                                                                               |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `Escape` cierra el `<dialog>` nativo sin avisar al estado de React | Sincronizar siempre desde `onClose` del `<dialog>`                                                                                       |
| Validación de edad (0–6 años) depende del reloj del sistema        | En tests e2e calcular la fecha de nacimiento válida dinámicamente a partir de la fecha actual                                            |
| Reset al cerrar con `Escape` o clic fuera                          | Reiniciar campos solo en el handler central de cierre del formulario (no cerrar por clic en backdrop salvo que se decida explícitamente) |

## Qué NO entra en esta spec

- Persistencia real ni aparición del niño nuevo en `/kids` o en su perfil.
- Edición de niños existentes, borrado o vinculación de padres.
- Páginas nuevas para el alta o rediseño del listado `/kids`.

## Open Questions

Ninguna tras la ronda de preguntas. Pendiente únicamente de la aprobación humana (`Status: Approved`).
