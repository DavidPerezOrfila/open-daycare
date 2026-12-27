# SPEC-login — Pantalla de inicio de sesión

> **Status:** Implemented
> **Depends on:** —
> **Date:** 2026-12-27
> **Objective:** Implementar `/login` con fidelidad a `references/pantallas/login.dc.html`, sin selector de Personal/Familia, con envío hacia `/` y enlace a la activación de cuenta.

## Scope

**In:**

- Ruta `/login` con panel ilustrado y formulario.
- Email y contraseña vacíos, obligatorios y con labels accesibles.
- Envío del formulario con validación nativa del navegador y navegación a `/`.
- Enlace "Activá tu cuenta" hacia `/activar-cuenta`.
- Enlace estático "¿Olvidaste tu contraseña?".
- Responsive en desktop y mobile.

**Out of scope (for future specs):**

- Selector "Ingreso como", roles Personal/Familia y cualquier lógica asociada.
- Autenticación real, persistencia, backend, cookies o almacenamiento de credenciales.
- Recuperación de contraseña y ruta `/activar-cuenta`.
- Ruta `/familia` y feed de familias.
- Otros idiomas. La UI va en español.

## Tech Stack

Next.js 16.5.3, React 19.3.0, TypeScript, Tailwind CSS 4 y Playwright. Se reutilizan las variables tipográficas globales y `SunIcon`; no se agregan dependencias.

## Commands

- Desarrollo: `npm run dev`
- Lint: `npm run lint:all`
- Tipos: `npx tsc --noEmit`
- Build: `npm run build`
- E2E: `npm run test:e2e -- e2e/auth-login.spec.ts`

## Project Structure

```text
app/login/page.tsx                 Página del login
components/auth/login-layout.tsx   Panel ilustrado y composición responsive
components/auth/login-form.tsx     Formulario cliente con validación y navegación
components/ui/icons.tsx            SunIcon existente
e2e/auth-login.spec.ts             Pruebas de contenido, envío, enlaces y responsive
specs/SPEC-login.md                Esta especificación
```

## Code Style

Server Components por defecto; `"use client"` solo en el formulario. Nombres en inglés, texto visible en español, alias `@/`, clases utilitarias de Tailwind y sin `any`.

```tsx
"use client";

import { useRouter } from "next/navigation";

export function LoginForm() {
  const router = useRouter();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push("/");
      }}
    >
      {/* Campos con label asociado y required. */}
    </form>
  );
}
```

## Contrato visual

Valores tomados de `references/pantallas/login.dc.html`. Tipografías: `Fredoka` para títulos y marca; `Nunito` para el resto.

| Elemento               | Valores                                                                                                                                                    |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fondo                  | `#FBF4EC`; texto principal `#3F362E`                                                                                                                       |
| Desktop                | Grid de dos columnas `1.05fr 1fr`, alto mínimo `100vh`                                                                                                     |
| Panel ilustrado        | Gradiente `155deg`, de `#F6A98E` a `#EC7E62`; padding `56px 60px`; círculos decorativos translúcidos                                                       |
| Marca                  | Caja 46px con radio 14px y `SunIcon` blanco; "OpenDayCare" en Fredoka 21px peso 600                                                                        |
| Titular del panel      | Fredoka 42px peso 600, interlineado 1.12; texto "El día de cada niño, compartido con su familia."                                                          |
| Descripción del panel  | 17px, interlineado 1.6, blanco al 92 %, ancho máximo 430px                                                                                                 |
| Pie del panel          | 14px, blanco al 90 %: "🌿 Guardería Sala Soles"                                                                                                             |
| Formulario             | Ancho máximo 392px, padding lateral 40px, centrado vertical y horizontal                                                                                   |
| Título                 | "Iniciar sesión", Fredoka 30px peso 600, margen inferior 6px                                                                                               |
| Subtítulo              | "Ingresá para ver el día de hoy.", 15px, `#94887B`                                                                                                         |
| Labels                 | 12px, peso 700, tracking 0.7px, mayúsculas, color `#94887B`, margen inferior 8px                                                                           |
| Inputs                 | Fondo blanco `#FFF`, borde 1.5px `#EADFD0`, radio 14px, padding `14px 16px`, texto 15px; foco visible                                                      |
| Botón principal        | Gradiente `linear-gradient(180deg,#F4977E,#EE8164)`, texto blanco 16px peso 800, radio 15px, padding 15px, sombra `0 10px 22px -8px rgba(238,129,100,0.7)` |
| Enlace de recuperación | `#C5503A`, 13.5px, peso 700, alineado a la derecha                                                                                                         |
| Enlaces inferiores     | Texto `#94887B` 14.5px; enlace `#C5503A` peso 800                                                                                                          |
| Mobile                 | Una columna; panel ilustrado compacto arriba y formulario debajo, padding reducido, sin desborde horizontal                                                |

No se renderizan "INGRESO COMO", "Personal" ni "Familia". Tampoco se conservan estilos, handlers o emails asociados a esas opciones.

## Testing Strategy

- Playwright E2E en `e2e/auth-login.spec.ts`: contenido, ausencia de roles, campos vacíos y obligatorios, validación, navegación a `/`, enlaces y viewports.
- Viewports: 1280x800, 375x812 y 320x568 sin desborde horizontal.
- Evidencia visual dentro de `.playwright-mcp/runs/<YYYYMMDD-HHMM>/` con su `MANIFEST.md`.
- Gate final: `npm run lint:all`, `npx tsc --noEmit`, `npm run build` y `npm run test:e2e`.

## Boundaries

- **Always:** UI en español, LF, sin `any`, respetar `references/` sin modificarlo y verificar los comandos.
- **Ask first:** dependencias nuevas, cambios en `playwright.config.ts`, autenticación real o persistencia.
- **Never:** almacenar contraseñas, enviar credenciales en la URL, modificar mockups o implementar recuperación de contraseña.

## Success Criteria

- [x] `/login` muestra logo, panel ilustrado, "Iniciar sesión" y "Ingresá para ver el día de hoy."
  - Evidencia: `.playwright-mcp/runs/20261227-2141/desktop-1280x800-login.png` + snapshot DOM de `/login`.
- [x] No existe ningún selector de Personal/Familia ni lógica de roles.
  - Evidencia: grep `Personal|Familia|Ingreso como|rol|role` sin matches en `app/login/` y `components/auth/`; e2e "muestra el panel ilustrado, el formulario vacío y ningún selector de rol" ok.
- [x] Email y contraseña comienzan vacíos, tienen labels accesibles y son obligatorios.
  - Evidencia: evaluate en `/login` (email/pass `""`, `required: true`, labels con `for`/`id`); e2e ok.
- [x] Enviar el formulario navega a `/`.
  - Evidencia: clic en "Iniciar sesión" con campos rellenados → URL `http://localhost:3000/`; envío vacío no navega (validación nativa); e2e "valida los campos y navega a / al enviar" ok.
- [x] "Activá tu cuenta" enlaza a `/activar-cuenta`.
  - Evidencia: `href="/activar-cuenta"` en snapshot; clic navega a `/activar-cuenta` (404 esperado, ruta out of scope).
- [x] "¿Olvidaste tu contraseña?" no navega a una ruta nueva.
  - Evidencia: clic → URL sigue en `/login` (`href="#"` con `preventDefault`).
- [x] La pantalla coincide con el mockup en desktop y funciona en 375px y 320px sin desborde.
  - Evidencia: comparación visual con mockup renderizado a 1280x800 (`.playwright-mcp/runs/20261227-2141/mockup-desktop-1280x800-v2.png`); scrollWidth 366 (375) y 310 (320); capturas `mobile-375x812-login.png` y `mobile-320x568-login.png`; e2e viewports ok.
- [x] Lint, TypeScript, build y E2E terminan correctamente.
  - Evidencia: `npm run lint:all`, `npx tsc --noEmit`, `npm run build` exit 0; `npm run test:e2e -- e2e/auth-login.spec.ts` 7 passed.

## Open Questions

Ninguna.
