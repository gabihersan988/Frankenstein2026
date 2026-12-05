# Evidencias Dual Theme — `Star.jsx`

Migración exclusiva de `front/src/components/Star/Star.jsx` al sistema Dual Theme (Bloque 5).

> **Limitación y observaciones de `AddVoteForm.jsx`:**
> - Pruebas en Edge headless con **datos de prueba simulados** (`/user`, `/profile/:id`, `/question/:id`, `/responses/:id`, `POST /responses/:id/votes`).
> - **Hallazgos en `front/src/forms/VoteForms/AddVoteForm.jsx` (sin modificar en este bloque):**
>   1. `AddVoteForm.jsx` (líneas 43–46) marca `votes`, `user` y `token` como `.isRequired` en `PropTypes`, generando warnings cuando `user === null` o `votes === null`.
>   2. Cuando `!user`, `AddVoteForm.jsx` (líneas 18–26) ignora el clic en `handleAddVote` sin pasar `disabled={!user}` a `<Stars />` ni mostrar aviso al visitante.

## Validación automática (Edge headless)

| Viewport | Tema | Grupo 1 (`votes: 4`) | Grupo 2 (`votes: 0`) | Botón estrella | Icono estrella | Texto (`ink-secondary`) | Overflow |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Escritorio (`1280 × 900`) | Light | 4 marcadas (`4.0 / 5`) | 0 marcadas (`Sin votos`) | `28 × 28 px` | `20 × 20 px` | `rgb(75, 85, 78)` | `false` |
| Escritorio (`1280 × 900`) | Dark | 4 marcadas (`4.0 / 5`) | 0 marcadas (`Sin votos`) | `28 × 28 px` | `20 × 20 px` | `rgb(161, 161, 170)` | `false` |
| Tablet (`768 × 1024`) | Light | 4 marcadas | 0 marcadas | `44 × 44 px` | `20 × 20 px` | `rgb(75, 85, 78)` | `false` |
| Tablet (`768 × 1024`) | Dark | 4 marcadas | 0 marcadas | `44 × 44 px` | `20 × 20 px` | `rgb(161, 161, 170)` | `false` |
| Móvil (`520 × 844`) | Light | 4 marcadas | 0 marcadas | `44 × 44 px` | `20 × 20 px` | `rgb(75, 85, 78)` | `false` |
| Móvil (`520 × 844`) | Dark | 4 marcadas | 0 marcadas | `44 × 44 px` | `20 × 20 px` | `rgb(161, 161, 170)` | `false` |

- **Interacciones**: `Tab` navega a `"Votar con 2 estrellas"`; clic con ratón y toque táctil (`dispatchTouchEvent`) en móvil emiten `POST /responses/:id/votes` (`votePostsEmitted: 2`).

## Capturas generadas en `docs/evidencias/fase-2/questions/`

- `star-light-desktop.png` / `star-dark-desktop.png`
- `star-light-tablet.png` / `star-dark-tablet.png`
- `star-light-mobile.png` / `star-dark-mobile.png`
