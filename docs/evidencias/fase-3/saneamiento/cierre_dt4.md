# Cierre Técnico — DT-4: Saneamiento Técnico Global (Frankenstein 2.0)

**Estado:** **COMPLETADA Y APROBADA** (DT-4A, DT-4B, DT-4C y DT-4D cerradas)  
**Ámbito:** `front/src` (código activo, retirada de legacy, React Hooks y React Refresh)  

---

## 1. Resumen Ejecutivo

Tras completar la unificación iconográfica, el cierre Dual Theme (DT-1, DT-2, DT-3), las validaciones E2E contra backend y PostgreSQL reales (E2E-1, E2E-2) y la corrección de autorización en backend (SEC-1), el bloque **DT-4** resuelve la totalidad de errores y warnings reportados por ESLint en el frontend sin alterar contratos ni regresionar funcionalidades.

- **Estado inicial de `npm run lint` (`--max-warnings 0`):** 12 problemas (6 errores, 6 warnings).
- **Estado final de `npm run lint` (`--max-warnings 0`):** **0 errores, 0 warnings**.
- **Build de producción (`npm run build`):** **OK** (`✓ built in 6.07s`, 444 módulos transformados).

---

## 2. Sub-bloques Completados

### DT-4A — Limpieza de variables e imports sin utilizar (4 archivos)
- `front/src/App.jsx`: eliminado import sin uso `ResponsesOfQuestion`.
- `front/src/components/NewProject.jsx`: eliminada variable sin uso `isValid` en `formState`.
- `front/src/components/ProfileComponents/NewProfile.jsx`: eliminado import sin uso `Link`.
- `front/src/components/ProfileComponents/UpdateProfile.jsx`: eliminado `setValue` sin uso en `useForm`.

### DT-4B — Retirada de componentes legacy sin referencias (12 archivos eliminados)
Confirmada previamente la ausencia de referencias estáticas, dinámicas o de configuración en `front/`, `back/` e `infra/`:
- **DT-4B.1:** `front/src/components/Carousel/projectCarousel.jsx` (resolvía error de parsing) y `front/src/components/UI/Buttons/Buttons.jsx` (resolvía `no-unused-vars` de `React`).
- **DT-4B.2:** `front/src/components/HamburgerMenuNoCssTw.jsx` (sustituido por `HeaderMobile.jsx`) y `front/src/components/ProjectProfile.jsx` (sustituido por `ProjectPost.jsx`).
- **DT-4B.3:** `front/src/components/Project.jsx` (sustituido por `ProjectPost.jsx` / `ProjectPage.jsx`) y `front/src/components/ProjectListProfile.jsx` (lógica en `CuentaPage.jsx` / `ProfilePublic.jsx`).
- **DT-4B.4:** `front/src/components/QuestionsComponents/QuestionListItem.jsx` y `front/src/components/QuestionsComponents/QuestionProfile.jsx` (sustituidos por `QuestionCard.jsx`).
- **DT-4B.5:** `front/src/components/QuestionsComponents/QuestionsListProfile.jsx` (lógica en `CuentaPage.jsx` / `ProfilePublic.jsx`) y `front/src/components/SearchComponents/SearchBar.jsx` (sustituido por `UI/SearchBar.jsx`).
- **DT-4B.6:** `front/src/components/UI/Button.jsx` (sustituido por `.fk-btn-*`) y `front/src/components/UI/ProjectsCard.jsx` (sustituido por `ProjectPost.jsx` / `ProjectPage.jsx`).
- **Conservados explícitamente:** `front/src/components/ErrorBoundaryWithClass.jsx` (utilidad reutilizable) y `front/src/components/UI/Buttons/Buttons.css`. *(Quedan únicamente 2 archivos no alcanzados desde `main.jsx`: `ErrorBoundaryWithClass.jsx` y `forms/SearchBar/SearchBarForm.jsx`).*

### DT-4C — Estabilización de React Hooks (`react-hooks/exhaustive-deps`, 3 archivos)
- **DT-4C.1 (`front/src/components/ProfileComponents/UpdateProfile.jsx`):** estabilizada la referencia de `profile` con `useMemo` (`[location.state?.profile, fetchedProfile]`). Verificado en Edge Headless contra backend real: precarga correcta de datos y `1` única petición `GET /profile/2`.
- **DT-4C.2 (`front/src/components/Notifications/NotificationBell.jsx`):** estabilizado `loadNotifications` con `useCallback(..., [token, user])` y actualizado `useEffect` a `[token, user, loadNotifications]`. Verificado en Edge Headless contra backend real: apertura, estado vacío, cierre con `Escape` (foco restaurado) y clic fuera, sin bucles.
- **DT-4C.3 (`front/src/components/Social/CommunityDirectory.jsx`):** estabilizado `loadMembers` con `useCallback(..., [token])` y actualizado `useEffect` a `[loadMembers]`. Verificado en Edge Headless contra backend real: `1` única petición `GET /community`, filtrado funcional, Light/Dark y responsive sin desbordamientos.

### DT-4D — Separación de contextos para React Refresh (`react-refresh/only-export-components`)
- **DT-4D.1 (`AuthContext.jsx` + `AuthProvider.jsx` + `main.jsx`):** movido `AuthProviderComponent` a `front/src/context/AuthProvider.jsx`; `AuthContext.jsx` exporta únicamente `AuthContext` (los 26 consumidores permanecen intactos) y `main.jsx` apunta a `./context/AuthProvider.jsx`. Verificado en Edge Headless contra backend real: login, recarga con persistencia (`1` `GET /user`), logout y acceso sin sesión a `/crear`.
- **DT-4D.2 (`ThemeContext.jsx` + `ThemeProvider.jsx` + `main.jsx`):** movido `ThemeProvider` a `front/src/context/ThemeProvider.jsx`; `ThemeContext.jsx` exporta únicamente `ThemeContext` y `useTheme` (`Header.jsx` y `ThemeSelector.jsx` permanecen intactos) y `main.jsx` apunta a `./context/ThemeProvider.jsx`. Verificado en Edge Headless: Light, Dark, persistencia tras recarga y `prefers-color-scheme` en modo `system`.

---

## 3. Validaciones Globales Finales
- **ESLint global (`npm run lint`):** **0 errores, 0 warnings** (`--max-warnings 0`).
- **Build de producción (`npm run build`):** **OK** (`✓ built in 6.07s`, 444 módulos).
- **Consola / página en Edge Headless:** **0 errores** en todas las verificaciones realizadas.
- **Estado de código:** sin commits ni push; sin nuevas dependencias añadidas.
