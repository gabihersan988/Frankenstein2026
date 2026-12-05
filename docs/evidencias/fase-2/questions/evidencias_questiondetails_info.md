# Evidencias Dual Theme — `QuestionDetailsInfo.jsx`

Migración exclusiva de `front/src/components/QuestionsComponents/QuestionDetailsInfo.jsx` al sistema Dual Theme (Bloque 2).

> **Limitación:** pruebas en Edge headless con **datos de prueba simulados** (pregunta normal con avatar SVG válido y pregunta con título largo sin espacios, URL continua, autor extenso y avatar `404`).

## Validación automática (Edge headless)

| Caso | Viewport | Tema | Tarjeta (`fk-card`) | H1 (`ink-primary`) | Descripción (`bg-elevated`) | Avatar SVG / `404` | Enlaces (`volver` / `autor`) | Overflow |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Normal (`101`) | `1280 × 900` | Light | `rgb(255, 255, 255)` | `rgb(17, 24, 20)` | `rgb(238, 240, 236)` | `hasAvatarImg: true` | `20 px` / `28 px` | `false` |
| Normal (`101`) | `1280 × 900` | Dark | `rgb(19, 22, 25)` | `rgb(244, 244, 245)` | `rgb(27, 32, 36)` | `hasAvatarImg: true` | `20 px` / `28 px` | `false` |
| Largo + `404` (`102`) | `768 × 1024` | Light | `rgb(255, 255, 255)` | `rgb(17, 24, 20)` | `rgb(238, 240, 236)` | Fallback `false` | `44 px` / `44 px` | `false` |
| Largo + `404` (`102`) | `768 × 1024` | Dark | `rgb(19, 22, 25)` | `rgb(244, 244, 245)` | `rgb(27, 32, 36)` | Fallback `false` | `44 px` / `44 px` | `false` |
| Largo + `404` (`102`) | `520 × 844` | Light | `rgb(255, 255, 255)` | `rgb(17, 24, 20)` | `rgb(238, 240, 236)` | Fallback `false` | `44 px` / `44 px` | `false` |
| Largo + `404` (`102`) | `520 × 844` | Dark | `rgb(19, 22, 25)` | `rgb(244, 244, 245)` | `rgb(27, 32, 36)` | Fallback `false` | `44 px` / `44 px` | `false` |

- **Teclado y navegación**: `Tab` desde el enlace de volver enfoca el enlace de autor (`/profilepublic/11`); clic en `Volver al listado de preguntas` navega a `/questions`.

## Capturas generadas en `docs/evidencias/fase-2/questions/`

- `qdetails-info-normal-light-desktop.png` / `qdetails-info-normal-dark-desktop.png`
- `qdetails-info-long-light-tablet.png` / `qdetails-info-long-dark-tablet.png`
- `qdetails-info-long-light-mobile.png` / `qdetails-info-long-dark-mobile.png`
