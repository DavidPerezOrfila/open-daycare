# Verificación 20261227-2141

- **Fecha:** 2026-12-27 21:41 (local)
- **Commit SHA:** 334a51c (HEAD; trabajo de login sin commit: app/login/, components/auth/, e2e/auth-login.spec.ts)
- **Next.js:** 16.5.3
- **Playwright:** @playwright/test ^1.66.1

## Comandos

| Comando | Código de salida |
| --- | --- |
| npm run lint:all | 0 |
| npx tsc --noEmit | 0 |
| npm run build | 0 |
| npm run test:e2e -- e2e/auth-login.spec.ts | 0 (7 passed) |

## Viewports y estados

| Estado | Viewport | Captura |
| --- | --- | --- |
| Desktop, login | 1280x800 | .playwright-mcp/runs/20261227-2141/desktop-1280x800-login.png |
| Mobile, login | 375x812 | .playwright-mcp/runs/20261227-2141/mobile-375x812-login.png |
| Mobile pequeño, login | 320x568 | .playwright-mcp/runs/20261227-2141/mobile-320x568-login.png |
| Mockup referencia desktop | 1280x800 | .playwright-mcp/runs/20261227-2141/mockup-desktop-1280x800-v2.png |

## Notas

- Mockup renderizado vía setContent (protocolo file:// bloqueado en el MCP); estados del selector fijados a los valores por defecto del script x-dc.
- "Activá tu cuenta" navega a /activar-cuenta (404 esperado: ruta out of scope del spec).
- Badge "N" de Next.js dev tools visible en las capturas (solo next dev).
- Baseline .playwright-mcp/baselines/home-feed/ no aplica al login; comparación contra el mockup references/pantallas/login.dc.html.
