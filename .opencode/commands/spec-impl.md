---
description: Implementa un spec aprobado paso a paso
---

# Implementa el spec indicado

Implementa el spec indicado en `$ARGUMENTS` siguiendo la skill `spec-impl` (`.claude/skills/spec-impl/SKILL.md`). Léela antes de actuar y cumple sus cuatro fases en orden.

Contexto de la sesión:

- Estado de git: !`git status --short`
- Rama actual: !`git branch --show-current`
- Specs disponibles: !`ls specs/ 2>/dev/null || echo "No existe la carpeta specs/"`
- Config de creación de rama: !`cat specs/.spec-config.yml 2>/dev/null || echo "AutoCreateBranch: true (por defecto, sin archivo de config)"`
