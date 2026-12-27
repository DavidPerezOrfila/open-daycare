# SPEC-account-activation — Pantalla de activación de cuenta

> **Status:** Implemented
> **Depends on:** SPEC-login
> **Date:** 2026-12-27
> **Objective:** Implementar `/activar-cuenta` con fidelidad a `references/pantallas/activar-cuenta.dc.html`, usando datos mock de la invitación, consentimiento obligatorio y navegación a `/` al activar.

## Scope

**In:**

- Ruta `/activar-cuenta` con el ícono, título, descripción y tarjeta de invitación de Mateo · Sala Soles.
- Código de invitación `7K4P9` y email `lucia.fernandez@gmail.com` precargados.
- Contraseña vacía, obligatoria y con label accesible.
- Checkbox de consentimiento para fotos, desmarcado inicialmente y obligatorio.
- Validación nativa del navegador y envío a `/` al completar el formulario.
- Enlace "Iniciar sesión" a `/login`.
- Responsive en desktop y mobile.

**Out of scope (for future specs):**

- Autenticación real, persistencia, backend, envío de emails o verificación del código.
- Guardar o procesar el consentimiento de fotos.
- Ruta `/familia` y feed de familias.
- Otros idiomas. La UI va en español.

## Tech Stack

Next.js 16.5.3, React 19.3.0, TypeScript, Tailwind CSS 4 y Playwright. Se reutilizan `SunIcon`, el ícono de check a agregar en `components/ui/icons.tsx` y las variables tipográficas globales; no se agregan dependencias.

## Commands

- Desarrollo: `npm run dev`
- Lint: `npm run lint:all`
- Tipos: `npx tsc --noEmit`
- Build: `npm run build`
- E2E: `npm run test:e2e -- e2e/auth-activation.spec.ts`

## Project Structure

```text
app/activar-cuenta/page.tsx            Página de activación
components/auth/activation-form.tsx    Formulario cliente con validación y navegación
components/ui/icons.tsx                CheckIcon nuevo; SunIcon existente
e2e/auth-activation.spec.ts            Pruebas de contenido, consentimiento, envío y responsive
specs/SPEC-account-activation.md       Esta especificación
```

## Code Style

Server Component para la página; `"use client"` solo en el formulario. Nombres en inglés, texto visible en español, alias `@/`, clases utilitarias de Tailwind y sin `any`.

```tsx
"use client";

import { useRouter } from "next/navigation";

export function ActivationForm() {
  const router = useRouter();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push("/");
      }}
    >
      {/* Campos con label asociado, required y checkbox de consentimiento. */}
    </form>
  );
}
```

## Contrato visual

Valores tomados de `references/pantallas/activar-cuenta.dc.html`. Tipografías: `Fredoka` para ícono, títulos y avatar; `Nunito` para el resto.

| Elemento              | Valores                                                                                                                                                                                                                                                                                 |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fondo                 | `#FBF4EC`; texto principal `#3F362E`; contenedor centrado vertical y horizontal                                                                                                                                                                                                         |
| Contenedor            | Ancho máximo `440px`; padding general `40px` en desktop y `24px` en mobile                                                                                                                                                                                                              |
| Ícono superior        | Caja `58px`, radio `18px`, gradiente `155deg` de `#F8C3A8` a `#F2937A`, `SunIcon` blanco de `30px`, sombra `0 12px 26px -10px rgba(238,129,100,0.65)`, margen inferior `22px`                                                                                                           |
| Título                | "Bienvenida a OpenDayCare", Fredoka `32px` peso `600`, interlineado `1.15`, margen inferior `8px`                                                                                                                                                                                       |
| Descripción           | "Te invitaron a seguir el día de tu hijo. Creá tu contraseña para activar la cuenta.", `15.5px`, interlineado `1.55`, `#94887B`, margen inferior `26px`                                                                                                                                 |
| Tarjeta de invitación | Fondo `#FFF`, borde `1.5px` `#EADFD0`, radio `16px`, padding `14px 16px`, gap `14px`, margen inferior `22px`                                                                                                                                                                            |
| Avatar                | Círculo `44px`, fondo `#A9D9E8`, texto `#1F7A93`, Fredoka `19px` peso `600`, inicial `M`                                                                                                                                                                                                |
| Textos de invitación  | Eyebrow "Te invitaron a seguir a" `13px` `#94887B`; nombre "Mateo · Sala Soles" Fredoka `17px` peso `600` `#3F362E`                                                                                                                                                                     |
| Labels                | `12px`, peso `700`, tracking `0.7px`, mayúsculas, `#94887B`, margen inferior `8px`                                                                                                                                                                                                      |
| Input de código       | Prefijado `7K4P9`; Fredoka `18px` peso `700`, tracking `3px`, borde `1.5px` `#EADFD0`, radio `14px`, padding `14px 16px`, margen inferior `18px`                                                                                                                                        |
| Input de email        | Prefijado `lucia.fernandez@gmail.com`; `15px`, mismo borde, radio y padding, margen inferior `18px`                                                                                                                                                                                     |
| Input de contraseña   | Vacío; `15px`, mismo borde, radio y padding, margen inferior `18px`; foco visible                                                                                                                                                                                                       |
| Consentimiento        | Tarjeta fondo `#FBF1D6`, radio `14px`, padding `14px 16px`, margen inferior `24px`, gap `12px`, texto `#8A7234` `14px` interlineado `1.45`; casilla `24px` radio `8px`, borde `1.5px` `#D8C9A5`, fondo blanco; marcada: fondo `#5FB97E` con check blanco `15px`; desmarcada por defecto |
| Botón principal       | Gradiente `linear-gradient(180deg,#F4977E,#EE8164)`, texto blanco `16px` peso `800`, radio `15px`, padding `15px`, sombra `0 10px 22px -8px rgba(238,129,100,0.7)`                                                                                                                      |
| Enlace inferior       | Texto `#94887B` `14.5px`; enlace "Iniciar sesión" `#C5503A` peso `800`, `href="/login"`                                                                                                                                                                                                 |
| Mobile                | Una columna centrada, sin desborde horizontal en `375px` y `320px`                                                                                                                                                                                                                      |

## Testing Strategy

- Playwright E2E en `e2e/auth-activation.spec.ts`: contenido inicial, valores precargados, contraseña vacía y obligatoria, consentimiento desmarcado y obligatorio, validación nativa, navegación a `/`, enlace a `/login`.
- Viewports: 1280x800, 375x812 y 320x568 sin desborde horizontal.
- Evidencia visual dentro de `.playwright-mcp/runs/<YYYYMMDD-HHMM>/` con su `MANIFEST.md`.
- Gate final: `npm run lint:all`, `npx tsc --noEmit`, `npm run build` y `npm run test:e2e`.

## Boundaries

- **Always:** UI en español, LF, sin `any`, respetar `references/` sin modificarlo y verificar los comandos.
- **Ask first:** dependencias nuevas, cambios en `playwright.config.ts`, autenticación real o persistencia.
- **Never:** almacenar contraseñas, enviar credenciales en la URL, procesar el consentimiento en un servidor, modificar mockups o implementar la ruta `/familia`.

## Success Criteria

- [x] `/activar-cuenta` muestra el ícono, "Bienvenida a OpenDayCare", la descripción y la tarjeta "Mateo · Sala Soles".
  - Evidencia: snapshot de accesibilidad y captura `.playwright-mcp/runs/20261227-2154/desktop-1280x800.png` (1280x800).
- [x] El código `7K4P9` y el email `lucia.fernandez@gmail.com` están precargados; la contraseña comienza vacía y es obligatoria.
  - Evidencia: snapshot r2 en `http://localhost:3000/activar-cuenta`; código en `components/auth/activation-form.tsx` (`defaultValue`, `required`).
- [x] El consentimiento de fotos comienza desmarcado y es obligatorio para activar.
  - Evidencia: envío sin marcar no navega (URL sigue en `/activar-cuenta`); tras marcar, navegación correcta.
- [x] Con los datos válidos y el consentimiento marcado, enviar navega a `/`.
  - Evidencia: clic en "Activar mi cuenta" tras rellenar contraseña y marcar consentimiento → URL `http://localhost:3000/`.
- [x] "Iniciar sesión" enlaza a `/login`.
  - Evidencia: snapshot `link "Iniciar sesión" /url: /login`; clic navega a `http://localhost:3000/login`.
- [x] La pantalla coincide con el mockup en desktop y funciona en 375px y 320px sin desborde.
  - Evidencia: comparación visual con `references/pantallas/activar-cuenta.dc.html` (capturas `mockup-referencia.png`, `mobile-375x812.png`, `mobile-320x568.png`); 320x568: scrollWidth 310 ≤ 320.
- [x] Lint, TypeScript, build y E2E terminan correctamente.
  - Evidencia: `npm run lint:all` 0; `npx tsc --noEmit` 0; `npm run build` 0; `npm run test:e2e -- e2e/auth-activation.spec.ts` 7 passed; `npm run test:e2e` 63 passed.

## Open Questions

Ninguna.
