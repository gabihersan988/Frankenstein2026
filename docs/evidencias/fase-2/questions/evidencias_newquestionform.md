# Evidencias Dual Theme — `NewQuestionForm.jsx`

Migración exclusiva de `front/src/forms/QuestionsForms/NewQuestionForm.jsx` al sistema Dual Theme.

> **Limitación:** pruebas ejecutadas en Edge headless con **datos simulados** (`/user`, `POST /newquestion` y `/questions`). La persistencia real depende del backend.

## 1. ESLint y Build
- **ESLint (`NewQuestionForm.jsx`)**: `0` errores, `0` warnings.
- **Build**: `vite build` correcto en `5.67s` (`444` módulos).

## 2. Validación automática (Edge headless)

### Visitante sin autenticación
- Light (`1280 × 900`): tarjeta `fk-card`, CTA `Iniciar Sesión` de `44 px`, `overflow: false`.
- Dark (`1280 × 900`): superficie `rgb(19, 22, 25)`, `overflow: false`.

### Formulario autenticado (Light y Dark)

| Viewport | Tema | Labels asociados | Inputs (`fk-input`) | Textarea | Botón enviar | Overflow |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Escritorio (`1280 × 900`) | Light | `true` | `44 px` / `44 px` | `142 px` | `44 px` | `false` |
| Escritorio (`1280 × 900`) | Dark | `true` | `44 px` / `44 px` | `142 px` | `44 px` | `false` |
| Tablet (`768 × 1024`) | Light | `true` | `44 px` / `44 px` | `142 px` | `44 px` | `false` |
| Tablet (`768 × 1024`) | Dark | `true` | `44 px` / `44 px` | `142 px` | `44 px` | `false` |
| Móvil (`520 × 844`) | Light | `true` | `44 px` / `44 px` | `142 px` | `44 px` | `false` |
| Móvil (`520 × 844`) | Dark | `true` | `44 px` / `44 px` | `142 px` | `44 px` | `false` |

### Validación Zod, teclado y envío
- **Campos vacíos**: `role="alert"` (`Mínimo 3 caracteres`) y `aria-invalid="true"` en los 3 campos (`question_title`, `technology`, `question_description`), enlazados por `aria-describedby`.
- **Longitud máxima (> 200 caracteres)**: muestra `Máximo 200 caracteres` en `#question_title-error`.
- **Teclado (`Tab`)**: desde `#question_title` enfoca `#technology`.
- **Envío válido**: muestra `<Loading label="Publicando pregunta..." />` durante la petición, emite `1` `POST /newquestion` y navega a `/questions`.

## 3. Capturas generadas en `docs/evidencias/fase-2/questions/`
- `newquestion-unauth-light-desktop.png` / `newquestion-unauth-dark-desktop.png`
- `newquestion-form-light-desktop.png` / `newquestion-form-dark-desktop.png`
- `newquestion-form-light-tablet.png` / `newquestion-form-dark-tablet.png`
- `newquestion-form-light-mobile.png` / `newquestion-form-dark-mobile.png`
- `newquestion-errors-light-desktop.png` / `newquestion-errors-dark-desktop.png`
