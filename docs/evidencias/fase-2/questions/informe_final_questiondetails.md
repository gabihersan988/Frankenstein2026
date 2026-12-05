# Validación Final Integrada — `QuestionDetails`

Auditoría integrada sin modificaciones sobre:
- `front/src/pages/QuestionsPages/QuestionDetailsPage.jsx`
- `front/src/components/QuestionsComponents/QuestionDetailsInfo.jsx`
- `front/src/forms/ResponseForm/NewResponseForm.jsx`
- `front/src/components/ResponsesComponents/ResponsesListItem.jsx`
- `front/src/forms/VoteForms/AddVoteForm.jsx`
- `front/src/components/Star/Star.jsx`
- `front/src/hooks/QuestionsHook/useQuestion.js`
- `front/src/hooks/ResponsesHook/useResponses.js`

> **Diferenciación de pruebas:** las pruebas funcionales, de red y visuales se han ejecutado en Edge headless con **datos simulados** (interceptación HTTP de `/user`, `/profile/:id`, `/question/:id`, `/responses/:id`, `POST /response/:id`, `POST /responses/:id/votes` y `/uploads/*`). No se ha probado contra el servidor backend ni base de datos real. ESLint y `vite build` sí se han ejecutado sobre el código fuente real.

## 1. ESLint y Build
- **ESLint (8 archivos)**: `0` errores, `0` warnings.
- **Build**: `vite build` correcto en `5.50s` (`444` módulos).

## 2. Coherencia visual, responsive y accesibilidad (Light y Dark)

| Viewport | Tema | Overflow | Enlace volver | Botón estrella | Botón enviar |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Escritorio (`1280 × 900`) | Light | `false` | `20 px` | `28 × 28 px` | `44 px` |
| Escritorio (`1280 × 900`) | Dark | `false` | `20 px` | `28 × 28 px` | `44 px` |
| Tablet (`768 × 1024`) | Light | `false` | `44 px` | `44 × 44 px` | `44 px` |
| Tablet (`768 × 1024`) | Dark | `false` | `44 px` | `44 × 44 px` | `44 px` |
| Móvil (`520 × 844`) | Light | `false` | `44 px` | `44 × 44 px` | `44 px` |
| Móvil (`520 × 844`) | Dark | `false` | `44 px` | `44 × 44 px` | `44 px` |

## 3. Estados funcionales e integridad verificados
- **Carga, encontrada, no encontrada (`/question/999`), bloqueado (`student`) y visitante (`!user`)**: todos verificados y activos en Light y Dark.
- **Visitante**: estrellas deshabilitadas (`starsDisabled: true`) y aviso para iniciar sesión.
- **Error al publicar respuesta**: muestra toast de error (`Error simulado al publicar`) sin perder el texto ni romper el estado.
- **Publicación correcta**: actualiza el listado a `3` respuestas y limpia el formulario.
- **Cambio de pregunta (`/question/101` → `/question/102`)**: limpia respuestas anteriores y muestra el estado vacío de la pregunta `102`.
- **Integridad de red y estado**:
  - **1 único `GET /responses/101`** al cargar la pregunta (cero `GET` redundantes por tarjeta).
  - Doble clic rápido en respuesta `501` + voto en `502` → exactamente `["/responses/501/votes", "/responses/502/votes"]` (sin `POST` duplicados).
  - `responses` se mantiene como array durante todo el flujo.
  - `consoleErrors: []` (0 errores y 0 warnings en consola).

## 4. Incidencias encontradas
- **Ninguna incidencia bloqueante ni regresiva** en los componentes y hooks auditados.

## 5. Capturas en `docs/evidencias/fase-2/questions/`
- `qdetails-final-light-desktop.png` / `qdetails-final-dark-desktop.png`
- `qdetails-final-light-tablet.png` / `qdetails-final-dark-tablet.png`
- `qdetails-final-light-mobile.png` / `qdetails-final-dark-mobile.png`
