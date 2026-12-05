# Evidencias Dual Theme — `ProjectPost.jsx`

Migración y refinamiento de `front/src/components/ProjectPost.jsx` al sistema Dual Theme.

> Nota: Pruebas funcionales ejecutadas con **datos de prueba simulados** (`6` proyectos: portada válida SVG, imagen rota `404` para validar fallback, ausencia de portada, título largo sin espacios y descripción extensa).

## Validación automática (Edge headless)

| Viewport | Tema | Tarjetas | Portada SVG | Fallback `404` | Título (`h2`) | Descripción (`p`) | Like (`tablet/móvil >=44px`) | Autor (`tablet/móvil >=44px`) | Overflow |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Escritorio (`1280 × 900`) | Light | 6 | `true` | `Proyecto sin portada` | `rgb(17, 24, 20)` | `rgb(75, 85, 78)` | `55 × 30 px` | `45 × 16 px` | `false` |
| Escritorio (`1280 × 900`) | Dark | 6 | `true` | `Proyecto sin portada` | `rgb(244, 244, 245)` | `rgb(161, 161, 170)` | `55 × 30 px` | `45 × 16 px` | `false` |
| Tablet (`768 × 1024`) | Light | 6 | `true` | `Proyecto sin portada` | `rgb(17, 24, 20)` | `rgb(75, 85, 78)` | `55 × 44 px` | `45 × 44 px` | `false` |
| Tablet (`768 × 1024`) | Dark | 6 | `true` | `Proyecto sin portada` | `rgb(244, 244, 245)` | `rgb(161, 161, 170)` | `55 × 44 px` | `45 × 44 px` | `false` |
| Móvil (`520 × 844`) | Light | 6 | `true` | `Proyecto sin portada` | `rgb(17, 24, 20)` | `rgb(75, 85, 78)` | `55 × 44 px` | `45 × 44 px` | `false` |
| Móvil (`520 × 844`) | Dark | 6 | `true` | `Proyecto sin portada` | `rgb(244, 244, 245)` | `rgb(161, 161, 170)` | `55 × 44 px` | `45 × 44 px` | `false` |

## Capturas generadas en `docs/evidencias/fase-2/projects/`

- `projectpost-light-desktop.png` / `projectpost-dark-desktop.png`
- `projectpost-light-tablet.png` / `projectpost-dark-tablet.png`
- `projectpost-light-mobile.png` / `projectpost-dark-mobile.png`
