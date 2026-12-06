# Frankenstein 2.0 — Evidencias Bloque 2: Neon PostgreSQL, Configuración de Producción y Guía de Despliegue

Fecha: 2026-12-06  
Alcance: Endurecimiento del pool PostgreSQL para Neon (`scale-to-zero`), preparación de la configuración de producción en Render + Neon + Cloudflare R2 (correo en modo demo sin Resend) y procedimiento completo de despliegue.

---

## 1. Cambios realizados

1. **`back/src/db/getConnection.js`**:
   - Exportado `createPoolInstance` y añadido soporte configurable de parámetros de pool mediante variables de entorno (con valores por defecto seguros para Neon Free / Render Free):
     - `PG_POOL_MAX` -> `10`
     - `PG_IDLE_TIMEOUT_MS` -> `30000` (30 s)
     - `PG_CONNECTION_TIMEOUT_MS` -> `10000` (10 s, tolera *cold start* de Neon)
   - Añadido `pool.on('error', ...)` en `getConnection()` para capturar caídas de clientes inactivos (por suspensión de Neon) sin derribar el proceso Node.js.
   - Mantenida la compatibilidad con `DATABASE_URL` (SSL `{ rejectUnauthorized: false }` en hosts remotos, `ssl: false` en local) y con variables individuales de Docker Compose (`PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE`).
2. **`back/src/db/seedDemo.js`**:
   - Añadido `connectionTimeoutMillis: 10000` en `poolConfig` para tolerar el arranque en frío de Neon al ejecutar el seed contra una base `frankenstein_demo` vacía.
   - Confirmado que ejecuta `CREATE_TABLES_SQL` antes de `TRUNCATE ... RESTART IDENTITY CASCADE`, por lo que funciona de forma idempotente sobre una base Neon vacía y sube las 9 imágenes demo a R2 cuando R2 está configurado.
3. **`render.yaml`** *(nuevo)*:
   - Blueprint de Render con:
     - `frankenstein-back` (`runtime: docker`, `rootDir: back`, `dockerfilePath: ./Dockerfile`, `healthCheckPath: /health`, `TRUST_PROXY=1`, `JWT_EXPIRES_IN=1d`, parámetros de pool y variables secretas/externas con `sync: false`).
     - `frankenstein-front` (`runtime: static`, `rootDir: front`, `buildCommand: npm ci && npm run build`, `staticPublishPath: ./dist`, rewrite SPA `/* -> /index.html`, `VITE_BASE_URL`, `VITE_DEMO_EMAIL`, `VITE_DEMO_PASSWORD` con `sync: false`).
4. **`infra/.env.render.example`** *(nuevo)*:
   - Plantilla de variables para Render, Neon y Cloudflare R2 sin secretos reales.

---

## 2. Decisiones de producto y correo

- **Modo demo sin correo real**: no se integra Resend en esta fase. Se conservan los avisos informativos de demo en `/register` y `/forgot-password` (activos cuando `VITE_DEMO_EMAIL` está definida) y el acceso directo de demo en `/login` mediante `POST /login`.

---

## 3. Validaciones ejecutadas y resultados

1. **Sintaxis backend (`node --check`)**: `app.js`, `getConnection.js`, `seedDemo.js`, `imageStorage.js` y `saveImageUpload.js` -> **0 errores**.
2. **Configuración de pool (`createPoolInstance`)**:
   - Con `DATABASE_URL` remota tipo Neon: `ssl: { rejectUnauthorized: false }`, `max: 10`, `idleTimeoutMillis: 30000`, `connectionTimeoutMillis: 10000`.
   - Con `DATABASE_URL` local (`localhost`): `ssl: false`, `max: 10`, `idleTimeoutMillis: 30000`, `connectionTimeoutMillis: 10000`.
3. **Seed demo idempotente (`demo_pg_test` / `frankenstein_demo`)**:
   - Ejecutado `seedDemo.js` **2 veces consecutivas** -> ambas exit `0` (`"Seed de demostración aplicado correctamente sobre 'frankenstein_demo'."`), generando las **9 imágenes demo**.
4. **Backend temporal (`:3003`)**:
   - `GET /health` -> **`200 { "status": "ok" }`**.
   - `CORS` con `Origin: https://frankenstein-front.onrender.com` -> permitido; `Origin: https://evil.example.com` -> bloqueado (`null`).
   - `POST /login` con `demo@frankenstein.dev` -> **`200`**.
   - Controles **SEC-1..SEC-5** intactos: `DELETE /project/1` por no propietario -> **`403`**, `GET /user` sin token -> **`401`**.
5. **Frontend (`front`)**:
   - `npm run lint` (`--max-warnings 0`): **0 errores/advertencias**.
   - `npm run build`: **`dist/` compilado sin errores**.
6. **Entorno Docker local**:
   - `frankenstein-back`, `frankenstein-front` y `frankenstein-db` siguen activos e intactos; eliminados `demo_pg_test`, procesos y archivos temporales.

---

## 4. Procedimiento de despliegue (Render + Neon + Cloudflare R2)

> [!NOTE]
> Ejecutar estos pasos únicamente cuando se disponga de los paneles privados y credenciales exclusivas para Frankenstein (sin reutilizar recursos de Gabriela Hersan).

1. **Neon PostgreSQL**:
   - Crear un proyecto independiente en Neon (región EU) con base de datos `frankenstein_demo` y rol exclusivo.
   - Copiar la `DATABASE_URL` con `?sslmode=require`.
2. **Cloudflare R2**:
   - Crear el bucket exclusivo `frankenstein-media`.
   - Crear un API Token S3 restringido únicamente al bucket `frankenstein-media` (`R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`) y anotar `R2_ENDPOINT` (`https://<ACCOUNT_ID>.r2.cloudflarestorage.com`).
   - *(Opcional)* Si se habilita acceso público `r2.dev` o dominio propio, anotar `MEDIA_PUBLIC_URL`.
3. **Inicialización del esquema, seed e imágenes demo (una sola vez desde entorno seguro)**:
   - Exportar `ALLOW_DEMO_SEED=true`, `DATABASE_URL="<neon_frankenstein_demo_url>"`, `DEMO_USER_PASSWORD="<password_demo>"`, `R2_ENDPOINT`, `R2_BUCKET=frankenstein-media`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`.
   - Ejecutar `node back/src/db/seedDemo.js` (crea las tablas en Neon, inserta los datos ficticios y sube las 9 `demo-*.jpg` al bucket R2).
4. **Render (Backend Docker + Frontend Static Site)**:
   - Importar `render.yaml` (o crear los dos servicios manualmente apuntando a `back/Dockerfile` y `front/dist` con rewrite `/* -> /index.html`).
   - Completar las variables de entorno en los paneles de Render siguiendo `infra/.env.render.example` (usando un `SECRET` JWT exclusivo).
   - Verificar `GET https://<frankenstein-back>.onrender.com/health` (`200 { status: "ok" }`), carga de imágenes `/uploads/demo-project-monitor.jpg` y acceso demo en el Static Site.
