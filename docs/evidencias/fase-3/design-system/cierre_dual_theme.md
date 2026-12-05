# Cierre Técnico Global — Sistema Dual Theme (Frankenstein 2.0)

**Estado:** DT-1, DT-2 y DT-3 **APROBADAS Y CERRADAS**  
**Ámbito:** Cierre de migración Dual Theme (Light / Dark) en rutas activas de `front/src`  
**Base técnica:** Tokens semánticos y primitivas `.fk-*` en `front/src/index.css` y `front/tailwind.config.js` (`darkMode: 'class'`)  

---

## 1. Resumen Ejecutivo

Con la aprobación de las entregas **DT-1**, **DT-2** y **DT-3** (incluyendo el ajuste de contraste del campo `readOnly` `profile_role` en `UpdateProfile.jsx`), todas las rutas activas definidas en `front/src/App.jsx` operan bajo el sistema **Dual Theme (Light / Dark)** con cumplimiento de contraste **WCAG 2.2 AA** y preservación íntegra de contratos, validaciones, servicios y navegación.

---

## 2. Entregas Aprobadas y Cerradas

### DT-1 — 404 y Proyectos (3 archivos)
- `front/src/pages/NotFoundPage.jsx`: migrado a `fk-card`, `text-brand-text`, `text-ink-primary`, `text-ink-secondary` y `fk-btn-primary`.
- `front/src/pages/CrearPage.jsx`: estado no autenticado migrado a `fk-card`, `text-brand-text`, `text-ink-primary`, `text-ink-secondary` y `fk-btn-primary` (rama autenticada preservada).
- `front/src/pages/ProjectPage.jsx`: completada migración de portada (`bg-elevated`, `border-border-subtle`), cabecera/metadatos (`text-ink-primary`, `text-ink-secondary`), cuerpo de descripción (`fk-surface text-ink-primary`) y acciones de propietario (`fk-btn-secondary`, `fk-btn-danger`).

### DT-2 — Formularios de Proyecto y Modal de Recorte (3 archivos)
- `front/src/components/NewProject.jsx`: migrado a `fk-card`, `fk-label`, `fk-input`, `fk-error-text`, `fk-btn-primary`, dropzone semántica (`bg-elevated` / `hover:bg-surface`) y barra de previsualización Dual Theme.
- `front/src/components/UpdateProject.jsx`: migrado a `fk-card`, `fk-label`, `fk-input`, `fk-error-text`, `fk-btn-primary`, `fk-btn-danger` y barra de previsualización coherente con `NewProject.jsx`.
- `front/src/components/ImageAdjusterModal.jsx`: chrome del modal migrado a `fk-modal-panel`, `bg-surface`, `border-border-subtle`, `text-ink-primary`, `text-ink-secondary`, `fk-btn-ghost`, `fk-btn-secondary` y `fk-btn-primary`. Se conserva intencionalmente el fondo oscuro funcional del `<canvas>` (`#18181b`, `#27272a`, `bg-zinc-950`) para mantener contraste fotográfico durante el recorte.

### DT-3 — Cuenta y Perfil Privado (3 archivos)
- `front/src/pages/CuentaPage.jsx`: migrado estado de error (`fk-card`, `text-status-warning`, `fk-btn-primary`, `fk-btn-secondary`), barra de pestañas accesible (`role="tablist"`, `role="tab"`, `aria-selected`, `border-brand-solid`, `text-brand-text`, `text-ink-secondary`) y estados vacíos (`fk-card`, `bg-elevated`, `fk-btn-primary`).
- `front/src/components/ProfileComponents/NewProfile.jsx`: migrado a `fk-card`, `fk-surface`, `fk-label`, `fk-input`, `fk-error-text`, `fk-btn-secondary` (subida de avatar) y `fk-btn-primary`.
- `front/src/components/ProfileComponents/UpdateProfile.jsx`: migrado a `fk-card`, `fk-surface`, `fk-label`, `fk-input`, `fk-error-text`, `fk-btn-secondary` y `fk-btn-primary`. Incluye ajuste final del campo de solo lectura (`readOnly`) `profile_role` con `bg-canvas text-ink-secondary border-border-subtle cursor-default` para garantizar ratio >= 4.5:1 sin convertirlo en `disabled`.

---

## 3. Validaciones Realizadas

### 3.1 Contraste WCAG 2.2 AA (medido en Edge Headless sobre `vite preview`)

| Bloque / Pantalla | Elementos medidos | Ratio Light | Ratio Dark |
| --- | --- | --- | --- |
| **DT-1 · NotFoundPage** | `Error 404` / `h1` / `p` / `fk-btn-primary` | `7.16` / `18.03` / `7.75` / `7.16` | `9.14` / `16.52` / `7.09` / `7.12` |
| **DT-1 · CrearPage** | `h2` / `p` / `fk-btn-primary` | `18.03` / `7.75` / `7.16` | `16.52` / `7.09` / `7.12` |
| **DT-1 · ProjectPage** | `Volver` / `h1` / `Autor` / `.fk-surface` / `Visitar` / `Editar` / `Eliminar` | `7.21` / `18.03` / `18.03` / `15.72` / `7.16` / `15.72` / `6.29` | `7.60` / `16.52` / `16.52` / `14.94` / `7.12` / `14.94` / `7.24` |
| **DT-2 · NewProject** | `h1` / `label` / `.fk-input` / `.fk-error-text` / `fk-btn-primary` | `18.03` / `18.03` / `15.72` / `6.29` / `7.16` | `16.52` / `16.52` / `14.94` / `6.75` / `7.12` |
| **DT-2 · ImageAdjusterModal** | `h3` / subtítulo / `Zoom` / `Cancelar` / `Aplicar` | `18.03` / `7.75` / `7.75` / `15.72` / `7.16` | `16.52` / `7.09` / `7.09` / `14.94` / `7.12` |
| **DT-2 · UpdateProject** | `h1` / `.fk-input` / `Modificar` / `Eliminar` | `18.03` / `15.72` / `7.16` / `6.29` | `16.52` / `14.94` / `7.12` / `7.24` |
| **DT-3 · CuentaPage** | Tab activa / Tab inactiva / `h3` / `p` / CTA | `6.66` / `7.21` / `18.03` / `7.75` / `7.16` | `9.80` / `7.60` / `16.52` / `7.09` / `7.12` |
| **DT-3 · CuentaPage (Error)** | `h2` / `p` / `Crear perfil` / `Volver` | `18.03` / `7.75` / `7.16` / `15.72` | `16.52` / `7.09` / `7.12` / `14.94` |
| **DT-3 · NewProfile** | `h1` / `label` / `.fk-input` / botón avatar | `18.03` / `18.03` / `15.72` / `15.72` | `16.52` / `16.52` / `14.94` / `14.94` |
| **DT-3 · UpdateProfile** | `Volver` / `h1` / `.fk-input` / `Submit` / `profile_role (readOnly)` | `7.75` / `18.03` / `15.72` / `7.16` / `7.21` | `7.09` / `16.52` / `14.94` / `7.12` / `7.60` |

### 3.2 Funcionalidad, Navegación y Responsive
- **Responsive:** desbordamiento horizontal `overflow: false` en **Desktop (`1280×900`)**, **Tablet (`768×1024`)** y **Mobile (`375×812`)** en las pantallas verificadas de DT-1, DT-2 y DT-3.
- **Preservación funcional:**
  - `NotFoundPage` → navegación a `/`; `CrearPage` → navegación a `/login`.
  - `ProjectPage` → detalle, `LikeButton`, acciones de propietario y estado de error 404.
  - `NewProject` + `ImageAdjusterModal` → validación Zod, carga de imagen, zoom (`115%`), rotación 90°, cambio `Rellenar marco`/`Ajustar entera`, `Restablecer` (`100%`), `Cancelar` y `Aplicar ajuste`.
  - `UpdateProject` → precarga de datos del proyecto.
  - `CuentaPage` → alternancia de pestañas (`Preguntas`, `Conexiones`, `Chat`, `Proyectos`) con `aria-selected="true"` y estado de error 404.
  - `NewProfile` → campo condicional `company_name` al elegir rol `company` y previsualización de avatar.
  - `UpdateProfile` → precarga de perfil y campo `profile_role` confirmado como `readOnly: true`, `disabled: false`.
- **Errores de consola y página en Edge Headless:** `[]` (ninguno).

### 3.3 ESLint y Build
- **ESLint sobre los archivos intervenidos:** 0 errores nuevos en DT-1, DT-2 y DT-3.
- **Build de producción (`npm run build`):** exitoso tras cada bloque (`vite build`, 443 módulos transformados; último build tras el ajuste final en `UpdateProfile.jsx`: `✓ built in 5.79s`).

### 3.4 Limitaciones de las pruebas en navegador
- Las pruebas automatizadas en **Edge Headless** sobre `vite preview` utilizaron respuestas simuladas mediante `Fetch.enable` (CDP) para `/user`, `/profile/*`, `/projects/*`, `/questions` y `/likes`. Estas comprobaciones validan el comportamiento de la UI, contraste y navegación en frontend, y **no sustituyen** una prueba de integración E2E contra el backend y la base de datos reales.

---

## 4. Excepciones, Avisos Preexistentes y Pendientes Conocidos

1. **Canvas oscuro en `ImageAdjusterModal.jsx`:** excepción funcional documentada (`#18181b`, `#27272a`, `bg-zinc-950`) dentro del área de recorte para preservar el contraste con fotografías en ambos temas.
2. **Avisos ESLint preexistentes en los archivos intervenidos (pendientes de saneamiento futuro, sin corregir en DT-1/DT-2/DT-3):**
   - `front/src/components/NewProject.jsx` (línea 27): `'isValid' is assigned a value but never used` (`no-unused-vars`).
   - `front/src/components/ProfileComponents/NewProfile.jsx` (línea 4): `'Link' is defined but never used` (`no-unused-vars`).
   - `front/src/components/ProfileComponents/UpdateProfile.jsx` (línea 21): warning `react-hooks/exhaustive-deps` por la inicialización de `profile`.
   - `front/src/components/ProfileComponents/UpdateProfile.jsx` (línea 30): `'setValue' is assigned a value but never used` (`no-unused-vars`).
3. **Pendientes globales fuera del alcance DT-1/DT-2/DT-3:**
   - Avisos preexistentes en el resto del repositorio detectados por `npm run lint` (12 problemas globales con `--max-warnings 0`, incluyendo `NotificationBell.jsx`, `react-refresh/only-export-components` en contextos y archivos legacy).
   - Componentes legacy / no montados en `App.jsx` con clases hardcodeadas pendientes de archivo o retirada.
   - Ausencia de suite automatizada de pruebas unitarias/integración (Jest/Vitest) en `front/package.json` y `back/package.json`.
