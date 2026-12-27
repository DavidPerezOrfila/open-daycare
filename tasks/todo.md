# Todo — SPEC-login

## Task 1: Implementar `/login` con contrato visual, formulario accesible y responsive

**Description:** Crear la ruta `/login` con el panel ilustrado y el formulario de acceso sin selector de roles, con validación nativa y navegación a `/`.

**Acceptance criteria:**

- [ ] `/login` reproduce el contrato visual de `specs/SPEC-login.md` y no muestra "INGRESO COMO", "Personal" ni "Familia".
- [ ] Email y contraseña están vacíos, tienen labels accesibles, son obligatorios y el envío navega a `/`.
- [ ] "Activá tu cuenta" enlaza a `/activar-cuenta`; recuperación es estático; no hay desborde en 1280px, 375px ni 320px.

**Verification:**

- [ ] `npx tsc --noEmit`
- [ ] Validación manual de campos vacíos y envío en `/login`.

**Dependencies:** ninguna.

**Files likely touched:**

- `app/login/page.tsx`
- `components/auth/login-layout.tsx`
- `components/auth/login-form.tsx`

**Estimated scope:** Medium — 3 archivos.

## Task 2: Cobertura E2E y evidencia visual

**Description:** Añadir pruebas Playwright del contenido, ausencia de roles, validación, navegación, enlaces y responsive, y guardar capturas con manifiesto.

**Acceptance criteria:**

- [ ] Las pruebas cubren contenido, ausencia de roles, validación, navegación, enlaces y viewports.
- [ ] Capturas y manifiesto quedan en `.playwright-mcp/runs/<id>/`.

**Verification:**

- [ ] `npm run test:e2e -- e2e/auth-login.spec.ts`
- [ ] Revisión visual contra `references/pantallas/login.dc.html`.

**Dependencies:** Task 1.

**Files likely touched:**

- `e2e/auth-login.spec.ts`

**Estimated scope:** Small — 1 archivo.

## Checkpoint: Login listo para verificar

- [ ] `npm run lint:all`
- [ ] `npx tsc --noEmit`
- [ ] `npm run build`
- [ ] `npm run test:e2e`
- [ ] Revisar diff y ejecutar `/spec-verifier`; solo un humano cambia `Status`.
