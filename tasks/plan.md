# Implementation Plan: Activación de cuenta (`account-activation`)

## Overview

Construir la pantalla `/activar-cuenta` con los datos mock de la invitación de Mateo, el código y email precargados, contraseña vacía obligatoria y consentimiento de fotos obligatorio. El envío valida con el navegador y navega a `/`; el enlace inferior vuelve a `/login`.

## Architecture Decisions

- `app/activar-cuenta/page.tsx` es Server Component y contiene el encabezado, la tarjeta de invitación y el enlace inferior.
- Solo `components/auth/activation-form.tsx` es Client Component para usar `useRouter` al enviar.
- Los inputs son no controlados, usan validación nativa y no envían credenciales por URL ni las persisten.
- El `CheckIcon` se agrega a `components/ui/icons.tsx` y se reutiliza `SunIcon`.
- El checkbox nativo es accesible y está estilizado con `peer` para mostrar el check verde del mockup.

## Task List

### Phase 1: Pantalla de activación

- [ ] Task 1: Implementar `/activar-cuenta` con contrato visual, formulario accesible y responsive.

### Phase 2: Evidencia y verificación

- [ ] Task 2: Añadir cobertura E2E y capturar evidencia visual.
- [ ] Checkpoint: Lint, TypeScript, build y E2E pasan; `/spec-verifier` revisa el spec.

## Risks and Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Checkbox personalizado sin foco visible | Medio | `peer-focus-visible` con anillo y prueba de teclado |
| Diferencias visuales en mobile | Bajo | Capturas en 375px y 320px contra el mockup |
| Uso innecesario de cliente | Bajo | Aislar `"use client"` únicamente en el formulario |

## Open Questions

Ninguna.
