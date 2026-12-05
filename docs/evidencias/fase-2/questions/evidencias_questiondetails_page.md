# Evidencias Dual Theme — `QuestionDetailsPage.jsx`

Migración exclusiva de `front/src/pages/QuestionsPages/QuestionDetailsPage.jsx` al sistema Dual Theme (Bloque 1).

> **Limitación de las pruebas:** ejecutadas en Edge headless con **datos de prueba simulados** mediante interceptación de `/question/:id` y `/responses/:id`. Los componentes hijos `QuestionDetailsInfo`, `NewResponseForm` y `ResponsesListItem` permanecen todavía sin migrar para sus bloques respectivos.

## Validación automática (Edge headless)

### 1. Estados y viewports (Light y Dark)

| Escenario | Viewport | Tema | Cabecera `Respuestas` | Superficie `fk-card` | Botón `Volver` `>=44px` | Loader | Overflow |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Carga inicial (`/question/101`) | `1280 × 900` | Light | `—` | `—` | `—` | `true` | `false` |
| Sin respuestas (`/question/101`) | `1280 × 900` | Light | `rgb(17, 24, 20)` (`Respuestas (0)`) | `rgb(255, 255, 255)` | `—` | `false` | `false` |
| Sin respuestas (`/question/101`) | `1280 × 900` | Dark | `rgb(244, 244, 245)` (`Respuestas (0)`) | `rgb(19, 22, 25)` | `—` | `false` | `false` |
| Sin respuestas (`/question/101`) | `768 × 1024` | Light | `rgb(17, 24, 20)` | `rgb(255, 255, 255)` | `—` | `false` | `false` |
| Sin respuestas (`/question/101`) | `768 × 1024` | Dark | `rgb(244, 244, 245)` | `rgb(19, 22, 25)` | `—` | `false` | `false` |
| Sin respuestas (`/question/101`) | `520 × 844` | Light | `rgb(17, 24, 20)` | `rgb(255, 255, 255)` | `—` | `false` | `false` |
| Sin respuestas (`/question/101`) | `520 × 844` | Dark | `rgb(244, 244, 245)` | `rgb(19, 22, 25)` | `—` | `false` | `false` |
| Con respuestas (`/question/102`) | `1280 × 900` | Light | `rgb(17, 24, 20)` (`Respuestas (1)`) | `—` | `—` | `false` | `false` |
| No encontrada (`/question/999`) | `1280 × 900` | Light | `—` | `rgb(255, 255, 255)` | `true` | `false` | `false` |
| No encontrada (`/question/999`) | `1280 × 900` | Dark | `—` | `rgb(19, 22, 25)` | `true` | `false` | `false` |

## Capturas generadas en `docs/evidencias/fase-2/questions/`

- `qdetails-page-empty-light-desktop.png` / `qdetails-page-empty-dark-desktop.png`
- `qdetails-page-empty-light-tablet.png` / `qdetails-page-empty-dark-tablet.png`
- `qdetails-page-empty-light-mobile.png` / `qdetails-page-empty-dark-mobile.png`
- `qdetails-page-notfound-light-desktop.png` / `qdetails-page-notfound-dark-desktop.png`
