# Evidencias — Centralización y corrección del sistema de votos

Bloque funcional ejecutado exclusivamente sobre:
- `front/src/hooks/ResponsesHook/useResponses.js`
- `front/src/pages/QuestionsPages/QuestionDetailsPage.jsx`
- `front/src/components/ResponsesComponents/ResponsesListItem.jsx`
- `front/src/forms/VoteForms/AddVoteForm.jsx`

> **Limitación:** pruebas funcionales ejecutadas en Edge headless con **datos de prueba simulados** (`/user`, `/profile/:id`, `/question/:id`, `/responses/:id`, `POST /response/:id` y `POST /responses/:id/votes`). El cálculo real de medias y persistencia en base de datos depende del backend real.

## 1. ESLint y Build
- **ESLint (4 archivos)**: `0` errores, `0` warnings.
- **Build**: `vite build` correcto en `5.49s` (`444` módulos).

## 2. Resultados en Edge headless

### Peticiones de red
- Al abrir `/question/101` con `3` respuestas: **1 única petición** `GET http://localhost:3000/responses/101` (cero `GET` redundantes por tarjeta).

### Votación y estados
- **Visitante (`!user`)**: estrellas con `disabled: true`, `0` peticiones `POST`, `0` warnings de `PropTypes`.
- **Usuario autenticado (`user` + `token`)**:
  - Normalización de votos: `null` → `Sin votos`, `undefined` → `Sin votos`, `"3.5"` → `3.5 / 5`.
  - **Doble clic rápido** en respuesta `501`: emite únicamente **1** `POST /responses/501/votes` gracias a `submittingRef` + `submitting`.
  - **Actualización selectiva del array**: votar en `501` actualiza solo `501` (`5.0 / 5`); votar en `502` actualiza solo `502` (`4.2 / 5`), manteniendo `503` en `3.5 / 5` y conservando `responses` como array.

### Integración
- **Publicar respuesta**: `POST /response/101` refresca el listado a `4` respuestas sin errores.
- **Cambio de pregunta (`/question/101` → `/question/102`)**: limpia y carga únicamente la respuesta de `102` (`2.0 / 5`).
- **Consola del navegador**: `0` errores y `0` warnings (`consoleErrors: []`).
