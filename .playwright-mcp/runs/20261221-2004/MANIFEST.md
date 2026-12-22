# Verificación 20261221-2004

- **Fecha:** 2026-12-21 20:04
- **Commit SHA:** `f3d4d08`
- **Next.js:** `16.5.3`
- **Playwright:** `^1.66.1`

## Comandos

| Comando | Código de salida |
| --- | --- |
| `npm run lint:all` | 0 |
| `npx tsc --noEmit` | 0 |
| `npm run build` | 0 |
| `npm run test:e2e` | 0 |

## Viewports y estados

| Estado | Viewport | Captura |
| --- | --- | --- |
| Desktop | 1280x800 | `.playwright-mcp/runs/20261221-2004/desktop-1280x800.png` |
| Mobile, Drawer cerrado | 375x812 | `.playwright-mcp/runs/20261221-2004/mobile-375x812-drawer-closed.png` |
| Mobile, Drawer abierto | 375x812 | `.playwright-mcp/runs/20261221-2004/mobile-375x812-drawer-open.png` |

## Baseline visual

- Ruta: `.playwright-mcp/baselines/home-feed/`

## Evidencia adicional

- `document.fonts` registra `Nunito italic 200 1000`, `Nunito normal 200 1000` y `Fredoka normal 300 700`.
- Drawer: `transitionDuration` de `0.2s`; `body` con `overflow: hidden` abierto y `visible` cerrado; `Escape` devuelve el foco a `Abrir menú`; al pasar a 1280x800 con el Drawer abierto, `aria-expanded` pasa a `false` y el body recupera el scroll.
- `/kids`: región viva `role="status"` anuncia `8 niños`.
- Sin errores de consola; sin desborde horizontal en 1280x800 (`scrollWidth === clientWidth`).
- `references/` sin cambios; sin `\r` en `app/` ni `components/`; sin `any` explícito; `package.json` sin cambios.
- Detalle en `.playwright-mcp/runs/20261221-2004/verify-report.json` (ignorado por git).
