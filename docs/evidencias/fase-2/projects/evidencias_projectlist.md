# Evidencias Dual Theme — `ProjectList.jsx`

Migración exclusiva de `front/src/components/ProjectList.jsx` al sistema Dual Theme.

> Nota: Las pruebas funcionales se han ejecutado con datos de prueba simulados (`6` proyectos con títulos largos, descripciones extensas y portadas ausentes, además del estado vacío `[]`).

## Validación automática (Edge headless)

### 1. Catálogo (`6` tarjetas)

| Viewport | Tema | Ancho del grid | Tarjetas | Dimensiones de tarjeta | Overflow horizontal |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Escritorio (`1280 × 900`) | Light | `1201 px` | 6 | `384 × 372 px` | `false` |
| Escritorio (`1280 × 900`) | Dark | `1216 px` | 6 | `389 × 375 px` | `false` |
| Tablet (`768 × 1024`) | Light | `705 px` | 6 | `341 × 347 px` | `false` |
| Tablet (`768 × 1024`) | Dark | `705 px` | 6 | `341 × 347 px` | `false` |
| Móvil (`520 × 844`) | Light | `488 px` | 6 | `488 × 406–425 px` | `false` |
| Móvil (`520 × 844`) | Dark | `488 px` | 6 | `488 × 406–425 px` | `false` |

### 2. Estado vacío (`[]`)

| Viewport | Tema | Superficie (`fk-card`) | Título (`h2`) | Descripción (`p`) | CTA (`Publicar nuevo proyecto`) | Overflow |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Escritorio (`1280 × 900`) | Light | `rgb(255, 255, 255)` | `rgb(17, 24, 20)` | `rgb(75, 85, 78)` | `220 × 44 px` | `false` |
| Escritorio (`1280 × 900`) | Dark | `rgb(19, 22, 25)` | `rgb(244, 244, 245)` | `rgb(161, 161, 170)` | `220 × 44 px` | `false` |
| Móvil (`520 × 844`) | Light | `rgb(255, 255, 255)` | `rgb(17, 24, 20)` | `rgb(75, 85, 78)` | `220 × 44 px` | `false` |
| Móvil (`520 × 844`) | Dark | `rgb(19, 22, 25)` | `rgb(244, 244, 245)` | `rgb(161, 161, 170)` | `220 × 44 px` | `false` |

## Capturas generadas en `docs/evidencias/fase-2/projects/`

- `projectlist-light-desktop.png` / `projectlist-dark-desktop.png` (vista completa del catálogo en escritorio)
- `projectlist-light-tablet.png` / `projectlist-dark-tablet.png` (vista completa del catálogo en tablet)
- `projectlist-light-mobile.png` / `projectlist-dark-mobile.png` (vista completa del catálogo en móvil)
- `projectlist-empty-light-desktop.png` / `projectlist-empty-dark-desktop.png` (estado vacío en escritorio)
- `projectlist-empty-light-mobile.png` / `projectlist-empty-dark-mobile.png` (estado vacío en móvil)
