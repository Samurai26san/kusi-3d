# Kusi 3D — Tienda de juguetes educativos impresos en 3D (Bolivia)

Sitio estático (HTML + CSS + JS sin build). Público: familias, colegios y kínderes de Bolivia.
Contacto/pedidos por WhatsApp (+591) y formulario que arma el mensaje.

## Estructura

```
index.html          → Página única (hero, catálogo, cómo funciona, colegios, FAQ, contacto)
css/styles.css      → Tokens de diseño en :root + estilos
js/config.js        → Datos de contacto del negocio (EDITAR aquí número/correo)
js/productos.js     → Catálogo (nombre, edad, precio Bs., categoría)
js/pedido.js        → Lógica pura (armar mensaje WhatsApp, validar formulario) — con tests
js/main.js          → DOM: render de catálogo, filtros, lista de pedido, formulario
tests/              → `node --test tests/*.test.js` (node:test integrado, sin dependencias)
vendor/agent-skills → Copia local auditada (solo lectura, ignorada por git)
```

## Comandos

- Ver el sitio: `python3 -m http.server 8765 --bind 127.0.0.1` y abrir http://127.0.0.1:8765 (el 8080 suele estar ocupado)
- Tests unitarios: `node --test tests/*.test.js`
- Prueba de humo en navegador: abrir http://127.0.0.1:8765/tests/smoke.html (todas las líneas deben decir PASS).
  Headless: usar `chrome-headless-shell` de `~/.cache/ms-playwright/` con `--dump-dom` (el `chrome` completo se cuelga).

## Reglas de seguridad (skills)

- No ejecutar `npx`, `npm install` ni descargar paquetes. Sin dependencias npm.
- No copiar `hooks/`, `evals/` ni CI de repos externos. Skills nuevos solo desde copias locales auditadas.
- `.claude/skills/accessibility-engineering/scripts/audit-a11y.sh` usa `npx`: NO ejecutarlo sin permiso explícito.

## Enrutamiento por fase (skills en `.claude/skills/`, agentes en `.claude/agents/`)

| Fase | Cuándo | Skill / agente |
|------|--------|----------------|
| Diseño UI | Cualquier cambio visual, layout, color, tipografía | `ui-ux-pro-max` (reemplaza a `frontend-ui-engineering`) |
| Build | Lógica nueva o bug en `js/pedido.js` | `test-driven-development` (test rojo → verde) |
| Verify | Algo falla, test roto, comportamiento inesperado | `debugging-and-error-recovery` (causa raíz, no parches) |
| Performance / A11y | Antes de publicar o tras cambios grandes de UI | `performance-optimization`, `accessibility-engineering`; agentes `web-performance-auditor`, `accessibility-auditor` |
| Review | Antes de cada commit relevante | agentes `code-reviewer`, `security-auditor` |
| Ship | Commits, versiones, deploy | `git-workflow-and-versioning`, `ci-cd-and-automation`, `shipping-and-launch` |

Checklists compartidas: `.claude/skills/references/` (accessibility, performance, security, definition-of-done, testing).

## Convenciones

- Todo el texto visible en español boliviano; precios en Bs.
- Colores solo vía tokens `--color-*` de `:root`; contraste mínimo 4.5:1; foco visible; `prefers-reduced-motion` respetado.
- Íconos e ilustraciones en SVG inline (sin emojis como íconos).
- Datos del negocio solo en `js/config.js`; nunca credenciales en el repo.
