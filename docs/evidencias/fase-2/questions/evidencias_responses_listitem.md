# Evidencias Dual Theme — `ResponsesListItem.jsx`

Migración exclusiva de `front/src/components/ResponsesComponents/ResponsesListItem.jsx` al sistema Dual Theme (Bloque 4).

> **Limitación y alcance de las pruebas:** ejecutadas en Edge headless con **datos de prueba simulados** (`/user`, `/profile/:id`, `/question/:id`, `/responses/:id`, `POST /responses/:id/votes` y `/uploads/*`). La persistencia real en base de datos depende del backend real.
> Nota: Se mantiene intacta la conexión con `useResponses(response.response_id)` y `<AddVoteForm />` (cuya mutación local `setResponses({ ...responses, votes: votesAvg })` en `useResponses.js` y estilos heredados de `Star.jsx` quedan fuera del alcance de este bloque).

## Validación automática (Edge headless)

| Viewport | Tema | Tarjeta (`fk-card`) | Texto (`ink-secondary`) | Avatar SVG (`1ª`) | Fallback `404` (`2ª`) | `Sin votos` (`2ª`) | Enlace autor | Overflow |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Escritorio (`1280 × 900`) | Light | `rgb(255, 255, 255)` | `rgb(75, 85, 78)` | `true` | `true` | `true` | `36 px` | `false` |
| Escritorio (`1280 × 900`) | Dark | `rgb(19, 22, 25)` | `rgb(161, 161, 170)` | `true` | `true` | `true` | `36 px` | `false` |
| Tablet (`768 × 1024`) | Light | `rgb(255, 255, 255)` | `rgb(75, 85, 78)` | `true` | `true` | `true` | `44 px` | `false` |
| Tablet (`768 × 1024`) | Dark | `rgb(19, 22, 25)` | `rgb(161, 161, 170)` | `true` | `true` | `true` | `44 px` | `false` |
| Móvil (`520 × 844`) | Light | `rgb(255, 255, 255)` | `rgb(75, 85, 78)` | `true` | `true` | `true` | `44 px` | `false` |
| Móvil (`520 × 844`) | Dark | `rgb(19, 22, 25)` | `rgb(161, 161, 170)` | `true` | `true` | `true` | `44 px` | `false` |

- **Visitante (`!user`)**: clic en estrella no emite `POST /votes` (`votePostsEmitted: 0`).
- **Autenticado (`user` + `token`)**: `Tab` desde el enlace del autor enfoca el botón de votación (`BUTTON`); clic en estrella emite `POST /responses/501/votes` (`votePostsEmitted: 1`).

## Capturas generadas en `docs/evidencias/fase-2/questions/`

- `responses-item-light-desktop.png` / `responses-item-dark-desktop.png`
- `responses-item-light-tablet.png` / `responses-item-dark-tablet.png`
- `responses-item-light-mobile.png` / `responses-item-dark-mobile.png`
