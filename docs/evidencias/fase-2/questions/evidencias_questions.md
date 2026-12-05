# Evidencias Dual Theme — `QuestionsPage.jsx`

Migración exclusiva de `front/src/pages/QuestionsPages/QuestionsPage.jsx` al sistema Dual Theme.

> Nota: Pruebas funcionales ejecutadas con **datos de prueba simulados** (`4` preguntas con paginación `currentPage: 1`, `prevPage: null`, `nextPage: 2`, además del estado vacío `[]`).
> Los componentes hijos `SearchQuestionForm.jsx` y `QuestionCard.jsx` permanecen aún en tema oscuro heredado, fuera del alcance de este bloque.

## Validación automática (Edge headless)

### 1. Listado y paginación (`4` preguntas)

| Viewport | Tema | H1 (`Preguntas y Discusiones`) | CTA (`Hacer una Pregunta`) | Anterior (`disabled`) | Siguiente (`enabled`) | Overflow |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Escritorio (`1280 × 900`) | Light | `rgb(17, 24, 20)` | `193 × 44 px` | `111 × 44 px` | `118 × 44 px` | `false` |
| Escritorio (`1280 × 900`) | Dark | `rgb(244, 244, 245)` | `193 × 44 px` | `111 × 44 px` | `118 × 44 px` | `false` |
| Tablet (`768 × 1024`) | Light | `rgb(17, 24, 20)` | `193 × 44 px` | `111 × 44 px` | `118 × 44 px` | `false` |
| Tablet (`768 × 1024`) | Dark | `rgb(244, 244, 245)` | `193 × 44 px` | `111 × 44 px` | `118 × 44 px` | `false` |
| Móvil (`520 × 844`) | Light | `rgb(17, 24, 20)` | `193 × 44 px` | `111 × 44 px` | `118 × 44 px` | `false` |
| Móvil (`520 × 844`) | Dark | `rgb(244, 244, 245)` | `193 × 44 px` | `111 × 44 px` | `118 × 44 px` | `false` |

### 2. Estado vacío (`[]`)

| Viewport | Tema | Superficie (`fk-card`) | Título (`h2`) | CTA (`Formular Pregunta`) | Overflow |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Escritorio (`1280 × 900`) | Light | `rgb(255, 255, 255)` | `rgb(17, 24, 20)` | `187 × 44 px` | `false` |
| Escritorio (`1280 × 900`) | Dark | `rgb(19, 22, 25)` | `rgb(244, 244, 245)` | `187 × 44 px` | `false` |
| Móvil (`520 × 844`) | Light | `rgb(255, 255, 255)` | `rgb(17, 24, 20)` | `187 × 44 px` | `false` |
| Móvil (`520 × 844`) | Dark | `rgb(19, 22, 25)` | `rgb(244, 244, 245)` | `187 × 44 px` | `false` |

## Capturas generadas en `docs/evidencias/fase-2/questions/`

- `questions-light-desktop.png` / `questions-dark-desktop.png`
- `questions-light-tablet.png` / `questions-dark-tablet.png`
- `questions-light-mobile.png` / `questions-dark-mobile.png`
- `questions-empty-light-desktop.png` / `questions-empty-dark-desktop.png`
- `questions-empty-light-mobile.png` / `questions-empty-dark-mobile.png`
