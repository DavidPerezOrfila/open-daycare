# Todo — SPEC-account-activation

## Task 1: Implementar `/activar-cuenta` con contrato visual, formulario accesible y responsive

**Description:** Crear la ruta `/activar-cuenta` con encabezado, tarjeta de invitación, código y email precargados, contraseña vacía, consentimiento obligatorio y navegación a `/`.

**Acceptance criteria:**

- [ ] `/activar-cuenta` reproduce el contrato visual de `specs/SPEC-account-activation.md`.
- [ ] Código `7K4P9` y email `lucia.fernandez@gmail.com` están precargados; contraseña vacía y obligatoria.
- [ ] El consentimiento comienza desmarcado y es obligatorio; con datos válidos y consentimiento marcado navega a `/`; "Iniciar sesión" enlaza a `/login`.

**Verification:**

- [ ] `npx tsc --noEmit`
- [ ] Validación manual de contraseña vacía, consentimiento y envío en `/activar-cuenta`.

**Dependencies:** SPEC-login.

**Files likely touched:**

- `app/activar-cuenta/page.tsx`
- `components/auth/activation-form.tsx`
- `components/ui/icons.tsx`

**Estimated scope:** Medium — 3 archivos.

## Task 2: Cobertura E2E y evidencia visual

**Description:** Añadir pruebas Playwright de contenido, valores iniciales, consentimiento, validación, navegación, enlace a login y responsive, y guardar capturas con manifiesto.

**Acceptance criteria:**

- [ ] Las pruebas cubren contenido, consentimiento, validación, navegación, enlaces y viewports.
- [ ] Capturas y manifiesto quedan en `.playwright-mcp/runs/<id>/`.

**Verification:**

- [ ] `npm run test:e2e -- e2e/auth-activation.spec.ts`
- [ ] Revisión visual contra `references/pantallas/activar-cuenta.dc.html`.

**Dependencies:** Task 1.

**Files likely touched:**

- `e2e/auth-activation.spec.ts`

**Estimated scope:** Small — 1 archivo.

## Checkpoint: Activación lista para verificar

- [ ] `npm run lint:all`
- [ ] `npx tsc --noEmit`
- [ ] `npm run build`
- [ ] `npm run test:e2e`
- [ ] Revisar diff y ejecutar `/spec-verifier`; solo un humano cambia `Status`.
