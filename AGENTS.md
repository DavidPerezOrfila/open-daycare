# AGENTS.md

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Proyecto

`open-daycare`: app de guardería con Next.js 16 (App Router), React 19, Tailwind 4 (Turbopack) y TypeScript.

- Rutas en `app/`; datos mock tipados en `app/_data/`; componentes en `components/{layout,feed,kids,ui}/`.
- Especificaciones en `specs/`. Flujo completo: `/spec` → aprobación humana (`Status: Approved`) → `/spec-impl` → `/spec-verifier` → aceptación humana (`Status: Implemented`). Solo un humano cambia `Status`; los cambios del verificador en `specs/` (checkboxes y líneas de evidencia) se revisan antes del merge. Los slash commands de OpenCode viven en `.opencode/commands/`.
- `references/` son mockups de diseño: no se tocan ni se lintean. La UI va en español.
- Plan de arreglos del bucle de verificación en [PLAN.md](PLAN.md): slices, orden recomendado y criterios de aceptación.
- `next.config.ts` activa `cacheComponents`, `partialPrefetching` y `experimental.agentFeedback`. Antes de escribir código con `fetch`, `params` o caché, leer la guía en `node_modules/next/dist/docs/`.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo en <http://localhost:3000>. |
| `npm run build` | Build de producción. |
| `npm run lint` | ESLint (ignora `references/`). Debe quedar en 0 problemas. |
| `npm run lint:md` | markdownlint-cli2 sobre todos los `.md`. |
| `npm run lint:all` | ESLint + markdownlint. Gate obligatorio al terminar la implementación. |
| `npm run test:e2e` | Pruebas e2e con Playwright (`e2e/`). En local compila y sirve el build de producción en el puerto 3100; en CI reutiliza el build previo. |

Las pruebas e2e usan Playwright. Si faltan los navegadores, ejecuta `npx playwright install chromium` una vez. Los artefactos de las pruebas se guardan en `.playwright-mcp/test-results/`. Los linters se ejecutan al final, nunca por edición.

## Herramientas

- Playwright: capturas, logs y evidencias siempre dentro de `.playwright-mcp/runs/<YYYYMMDD-HHMM>/`, con un `MANIFEST.md` por ejecución. No se escriben capturas sueltas en la raíz de `.playwright-mcp/`.
- Baseline visual: `.playwright-mcp/baselines/home-feed/` (desktop 1280x800, mobile 375x812 con Drawer cerrado y mobile 375x812 con Drawer abierto).
- Playwright MCP: versión exacta en `opencode.json` (`@playwright/mcp@0.0.88`, que depende de `playwright@1.67.0-alpha-2026-12-17`). Para instalar el navegador que corresponde a esa versión: `npx -y playwright@1.67.0-alpha-2026-12-17 install chromium`.
- Context7 para documentación de librerías: `npx ctx7@latest library|docs`.

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
