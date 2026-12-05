# Validación Integrada Final — Creación de preguntas

Auditoría integrada sin modificaciones sobre:
- `front/src/pages/QuestionsPages/NewQuestionPage.jsx`
- `front/src/forms/QuestionsForms/NewQuestionForm.jsx`
- `front/schemas/questionSchema.js`

> **Diferenciación de pruebas:** ESLint y `vite build` se han ejecutado sobre el código fuente real. Las pruebas funcionales, de red y visuales en Edge headless se han ejecutado con **datos simulados** (`/user`, `POST /newquestion` y `/questions`). No se ha ejecutado contra el servidor backend ni la base de datos real.

## 1. ESLint y Build
- **ESLint (3 archivos)**: `0` errores, `0` warnings.
- **Build**: `vite build` correcto en `5.99s` (`444` módulos).

## 2. Comprobaciones de estructura, visual y responsive

| Viewport | Tema | `<main>` único | Enlace volver | Botón enviar | Footer (`bottom`) | Overflow |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Escritorio (`1280 × 900`) | Light | `1` | `20 px` | `44 px` | `900 px` | `false` |
| Escritorio (`1280 × 900`) | Dark | `1` | `20 px` | `44 px` | `900 px` | `false` |
| Tablet (`768 × 1024`) | Light | `1` | `44 px` | `44 px` | `1024 px` | `false` |
| Tablet (`768 × 1024`) | Dark | `1` | `44 px` | `44 px` | `1024 px` | `false` |
| Móvil (`520 × 844`) | Light | `1` | `44 px` | `44 px` | `0 px` (`hidden md:block`) | `false` |
| Móvil (`520 × 844`) | Dark | `1` | `44 px` | `44 px` | `0 px` (`hidden md:block`) | `false` |

## 3. Validaciones funcionales y accesibilidad
- **Visitante (`!user`)**: `mainCount: 1`, `hasLoginCta: true`, `overflow: false`.
- **Zod**:
  - Vacío: 3 alertas `role="alert"` con `"Mínimo 3 caracteres"`.
  - Mínimo (`"ab"`): `"Mínimo 3 caracteres"`.
  - Máximo (`201` caracteres): `"Máximo 200 caracteres"`.
- **Teclado**: `Tab` desde `#question_title` enfoca `#technology`.
- **Error de envío (`POST /newquestion` → `500`)**: muestra `toast.error('Ha habido un problema al publicar la pregunta')`, conserva los datos en el formulario y permanece en `/questions/newquestion`.
- **Envío válido**: muestra `<Loading label="Publicando pregunta..." />` (`loaderVisible: true`), emite `POST /newquestion` y redirige a `/questions`.

## 4. Incidencias
- **Ninguna incidencia bloqueante ni regresiva** detectada.

## 5. Capturas en `docs/evidencias/fase-2/questions/`
- `nq-final-light-desktop.png` / `nq-final-dark-desktop.png`
- `nq-final-light-tablet.png` / `nq-final-dark-tablet.png`
- `nq-final-light-mobile.png` / `nq-final-dark-mobile.png`
