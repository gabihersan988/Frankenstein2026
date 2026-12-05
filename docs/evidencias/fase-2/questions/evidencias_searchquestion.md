# Evidencias Dual Theme — `SearchQuestionForm.jsx`

Migración exclusiva de `front/src/forms/QuestionsForms/SearchQuestionForm.jsx` al sistema Dual Theme.

> Nota: Pruebas funcionales ejecutadas con **datos de prueba simulados** (`2` preguntas filtradas por `question_title=Tokens` y `technology=React`, más limpieza de filtros).

## Validación automática (Edge headless)

### 1. Viewports y tokens en Light / Dark

| Viewport | Tema | Superficie (`fk-card`) | Input (`fk-input`) | Labels asociados | Altura inputs | Botón `Buscar` | Overflow |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Escritorio (`1280 × 900`) | Light | `rgb(255, 255, 255)` | `rgb(238, 240, 236)` | `true` | `44 px` | `107 × 44 px` | `false` |
| Escritorio (`1280 × 900`) | Dark | `rgb(19, 22, 25)` | `rgb(27, 32, 36)` | `true` | `44 px` | `107 × 44 px` | `false` |
| Tablet (`768 × 1024`) | Light | `rgb(255, 255, 255)` | `rgb(238, 240, 236)` | `true` | `44 px` | `107 × 44 px` | `false` |
| Tablet (`768 × 1024`) | Dark | `rgb(19, 22, 25)` | `rgb(27, 32, 36)` | `true` | `44 px` | `107 × 44 px` | `false` |
| Móvil (`520 × 844`) | Light | `rgb(255, 255, 255)` | `rgb(238, 240, 236)` | `true` | `44 px` | `458 × 44 px` | `false` |
| Móvil (`520 × 844`) | Dark | `rgb(19, 22, 25)` | `rgb(27, 32, 36)` | `true` | `44 px` | `458 × 44 px` | `false` |

### 2. Prueba funcional de búsqueda, filtrado y limpieza

- Envío con `question_title="Tokens"` y `technology="React"`: petición emitida `.../questions?question_title=Tokens&technology=React`, resultados reducidos de `2` a `1` tarjeta y aparición del botón `Limpiar` (`99 × 44 px`).
- Pulsación de `Limpiar`: vaciado de ambos campos, desaparición del botón `Limpiar` y nueva petición `.../questions?` restaurando las `2` tarjetas.

## Capturas generadas en `docs/evidencias/fase-2/questions/`

- `searchquestion-light-desktop.png` / `searchquestion-dark-desktop.png`
- `searchquestion-light-tablet.png` / `searchquestion-dark-tablet.png`
- `searchquestion-light-mobile.png` / `searchquestion-dark-mobile.png`
- `searchquestion-filtered-light-desktop.png` / `searchquestion-filtered-dark-desktop.png`
