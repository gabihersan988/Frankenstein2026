# Evidencias Dual Theme — `NewResponseForm.jsx`

Migración exclusiva de `front/src/forms/ResponseForm/NewResponseForm.jsx` al sistema Dual Theme (Bloque 3).

> **Limitación y alcance de las pruebas:** ejecutadas en Edge headless con **datos de prueba simulados** mediante interceptación de `/user`, `/profile/:id`, `/question/:id`, `POST /response/:id` y `/responses/:id`. La persistencia real en base de datos depende del backend real.

## Validación automática (Edge headless)

| Escenario | Viewport | Tema | Modo | `<label for="response_text">` | Textarea (`fk-input`) | Botón / CTA | Overflow |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| No autenticado | `1280 × 900` | Light | `unauthenticated` | `—` | `—` | `44 px` | `false` |
| No autenticado | `1280 × 900` | Dark | `unauthenticated` | `—` | `—` | `44 px` | `false` |
| Estudiante sin permiso (`99 != 10`) | `1280 × 900` | Light | `blocked` | `—` | `—` | `—` | `false` |
| Estudiante sin permiso (`99 != 10`) | `1280 × 900` | Dark | `blocked` | `—` | `—` | `—` | `false` |
| Estudiante autor (`10 === 10`) | `1280 × 900` | Dark | `form` | `true` | `rgb(27, 32, 36)` | `disabled: true`, `44 px` | `false` |
| Experto vacío | `1280 × 900` | Light | `form` | `true` | `rgb(238, 240, 236)` | `disabled: true`, `44 px` | `false` |
| Experto vacío | `1280 × 900` | Dark | `form` | `true` | `rgb(27, 32, 36)` | `disabled: true`, `44 px` | `false` |
| Experto vacío | `768 × 1024` | Light | `form` | `true` | `rgb(238, 240, 236)` | `disabled: true`, `44 px` | `false` |
| Experto vacío | `520 × 844` | Dark | `form` | `true` | `rgb(27, 32, 36)` | `disabled: true`, `44 px` | `false` |
| Tras envío (`POST /response/101`) | `1280 × 900` | Light | `form` | `true` | `rgb(238, 240, 236)` | `Respuestas (1)` | `false` |

- **Teclado (`Tab`)**: desde `textarea#response_text` enfoca el botón `submit`.

## Capturas generadas en `docs/evidencias/fase-2/questions/`

- `newresponse-unauth-light-desktop.png` / `newresponse-unauth-dark-desktop.png`
- `newresponse-blocked-light-desktop.png` / `newresponse-blocked-dark-desktop.png`
- `newresponse-form-light-desktop.png` / `newresponse-form-dark-desktop.png`
- `newresponse-form-light-tablet.png` / `newresponse-form-dark-mobile.png`
