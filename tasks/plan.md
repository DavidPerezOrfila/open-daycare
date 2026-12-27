# Implementation Plan: Login (`login`)

## Overview

Construir la pantalla pública `/login` con el panel ilustrado y el formulario de acceso sin selector de roles. El envío valida con el navegador y navega al feed `/`; el enlace de activación apunta a `/activar-cuenta` para la capability siguiente.

## Architecture Decisions

- `app/login/page.tsx`, `components/auth/login-layout.tsx` y el panel ilustrado son Server Components.
- Solo `components/auth/login-form.tsx` es Client Component para usar `useRouter` al enviar.
- No se envían credenciales por URL ni se persisten; los inputs son no controlados y usan validación nativa.
- Se reutilizan `SunIcon` y las variables `--font-fredoka` / `--font-nunito`.

## Task List

### Phase 1: Pantalla de login

- [ ] Task 1: Implementar `/login` con contrato visual, formulario accesible y responsive.

### Phase 2: Evidencia y verificación

- [ ] Task 2: Añadir cobertura E2E y capturar evidencia visual.
- [ ] Checkpoint: Lint, TypeScript, build y E2E pasan; `/spec-verifier` revisa el spec.

## Risks and Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| El enlace a `/activar-cuenta` devuelve 404 hasta implementar la segunda capability | Medio | Verificar solo el `href` en esta rama |
| Diferencias visuales en mobile | Bajo | Capturas en 375px y 320px contra el mockup |
| Uso innecesario de cliente | Bajo | Aislar `"use client"` únicamente en el formulario |

## Open Questions

Ninguna.
