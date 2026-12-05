# Evidencias Dual Theme — `QuestionCard.jsx`

Migración exclusiva de `front/src/components/QuestionsComponents/QuestionCard.jsx` al sistema Dual Theme.

> Nota: Pruebas funcionales ejecutadas con **datos de prueba simulados** (`4` preguntas: avatar SVG válido, avatar `404` para validar fallback, título largo sin espacios + descripción extensa + nombre de autor largo, y pregunta sin descripción ni avatar). Este componente no renderiza botones de voto ni contadores de respuesta en su implementación actual.

## Validación automática (Edge headless)

| Viewport | Tema | Superficie (`fk-card-interactive`) | Título (`h3`) | Descripción (`p`) | Avatar SVG | Fallback `404` | Enlace `>=44px` | Overflow |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Escritorio (`1280 × 900`) | Light | `rgb(255, 255, 255)` | `rgb(17, 24, 20)` | `rgb(75, 85, 78)` | `true` | `true` | `true` | `false` |
| Escritorio (`1280 × 900`) | Dark | `rgb(19, 22, 25)` | `rgb(244, 244, 245)` | `rgb(161, 161, 170)` | `true` | `true` | `true` | `false` |
| Tablet (`768 × 1024`) | Light | `rgb(255, 255, 255)` | `rgb(17, 24, 20)` | `rgb(75, 85, 78)` | `true` | `true` | `true` | `false` |
| Tablet (`768 × 1024`) | Dark | `rgb(19, 22, 25)` | `rgb(244, 244, 245)` | `rgb(161, 161, 170)` | `true` | `true` | `true` | `false` |
| Móvil (`520 × 844`) | Light | `rgb(255, 255, 255)` | `rgb(17, 24, 20)` | `rgb(75, 85, 78)` | `true` | `true` | `true` | `false` |
| Móvil (`520 × 844`) | Dark | `rgb(19, 22, 25)` | `rgb(244, 244, 245)` | `rgb(161, 161, 170)` | `true` | `true` | `true` | `false` |

- **Navegación funcional**: al pulsar el enlace de la primera tarjeta se navega correctamente a `/question/101`.

## Capturas generadas en `docs/evidencias/fase-2/questions/`

- `questioncard-light-desktop.png` / `questioncard-dark-desktop.png`
- `questioncard-light-tablet.png` / `questioncard-dark-tablet.png`
- `questioncard-light-mobile.png` / `questioncard-dark-mobile.png`
