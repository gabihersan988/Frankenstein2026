# Informe de Validación Integrada — Módulo `Questions`

Auditoría visual y funcional integrada sin modificaciones de código sobre:
- `front/src/pages/QuestionsPages/QuestionsPage.jsx`
- `front/src/forms/QuestionsForms/SearchQuestionForm.jsx`
- `front/src/components/QuestionsComponents/QuestionCard.jsx`

> **Limitación de las pruebas:** Las peticiones a `/questions` y `/uploads/*` se han simulado mediante interceptación HTTP en Edge headless con **datos de prueba simulados** (`4` preguntas en página 1, `1` pregunta en página 2, avatar SVG válido, avatar `404` y casos límite de textos/etiquetas largas). No se ha probado contra el servidor backend real ni con sesión autenticada.

## 1. ESLint y Build
- **ESLint**: `npx.cmd eslint src/pages/QuestionsPages/QuestionsPage.jsx src/forms/QuestionsForms/SearchQuestionForm.jsx src/components/QuestionsComponents/QuestionCard.jsx` → `0` errores, `0` warnings.
- **Build**: `npm.cmd run build` → `vite build` correcto en `5.28s` (`444` módulos).

## 2. Coherencia visual, tokens y responsive (Light y Dark)

| Viewport | Tema | `h1` (`ink-primary`) | `SearchQuestionForm` (`fk-card`) | `QuestionCard` (`fk-card-interactive`) | Badge (`fk-badge-neutral`) | Controles `>=44px` | Overflow |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Escritorio (`1280 × 900`) | Light | `rgb(17, 24, 20)` | `rgb(255, 255, 255)` | `rgb(255, 255, 255)` | `rgb(238, 240, 236)` | `true` | `false` |
| Escritorio (`1280 × 900`) | Dark | `rgb(244, 244, 245)` | `rgb(19, 22, 25)` | `rgb(19, 22, 25)` | `rgb(27, 32, 36)` | `true` | `false` |
| Tablet (`768 × 1024`) | Light | `rgb(17, 24, 20)` | `rgb(255, 255, 255)` | `rgb(255, 255, 255)` | `rgb(238, 240, 236)` | `true` | `false` |
| Tablet (`768 × 1024`) | Dark | `rgb(244, 244, 245)` | `rgb(19, 22, 25)` | `rgb(19, 22, 25)` | `rgb(27, 32, 36)` | `true` | `false` |
| Móvil (`520 × 844`) | Light | `rgb(17, 24, 20)` | `rgb(255, 255, 255)` | `rgb(255, 255, 255)` | `rgb(238, 240, 236)` | `true` | `false` |
| Móvil (`520 × 844`) | Dark | `rgb(244, 244, 245)` | `rgb(19, 22, 25)` | `rgb(19, 22, 25)` | `rgb(27, 32, 36)` | `true` | `false` |

## 3. Pruebas funcionales y accesibilidad
- **Navegación por teclado (`Tab`)**: desde `#question_title` → `#technology` → botón `Buscar`, con foco visible (`focus-visible:ring-focus` / `.fk-input:focus`).
- **Búsqueda sin resultados y limpieza**: al buscar `"InexistenteXYZ"` se muestra el estado vacío (`section[aria-label="Sin preguntas encontradas"]`) tanto en Light como en Dark; al pulsar `Limpiar` se restablece el listado completo.
- **Paginación**: al pulsar `Siguiente` avanza a página 2 (`1` tarjeta y `Anterior` habilitado); al pulsar `Anterior` regresa a página 1.
- **Navegación desde tarjeta**: clic en la primera tarjeta navega correctamente a `/question/101`.
- **Casos límite**: títulos sin espacios, descripciones largas, etiquetas extensas (`ArquitecturaFrontendEmpresarialAvanzada`) y nombres largos truncados correctamente sin desbordamiento (`pageOverflow: false`); avatar `404` cae al fallback de inicial.

## 4. Incidencias u observaciones detectadas (sin modificar código)
1. **Paginación con filtros activos** (`front/src/pages/QuestionsPages/QuestionsPage.jsx`, líneas ~101-135): al pulsar `Anterior` o `Siguiente`, `setSearchParams(new URLSearchParams({ page: nextPage }))` reemplaza los parámetros de búsqueda sin conservar `question_title` o `technology` si hubiera varias páginas de resultados filtrados (comportamiento preexistente, no regresivo).

## 5. Rutas de evidencias en `docs/evidencias/fase-2/questions/`
- `docs/evidencias/fase-2/questions/integrated-light-desktop.png`
- `docs/evidencias/fase-2/questions/integrated-dark-desktop.png`
- `docs/evidencias/fase-2/questions/integrated-light-tablet.png`
- `docs/evidencias/fase-2/questions/integrated-dark-tablet.png`
- `docs/evidencias/fase-2/questions/integrated-light-mobile.png`
- `docs/evidencias/fase-2/questions/integrated-dark-mobile.png`
- `docs/evidencias/fase-2/questions/integrated-empty-light-desktop.png`
- `docs/evidencias/fase-2/questions/integrated-empty-dark-desktop.png`
- `docs/evidencias/fase-2/questions/informe_validacion_integrada.md`
