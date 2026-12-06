# Frankenstein 2.0 — Plan Técnico de Preparación para Despliegue en Render + Neon + Almacenamiento Externo

Fecha: 2026-12-06  
Alcance: Revisión técnica de solo lectura del repositorio `Frankenstein2026` y diseño de preparación para publicar la demo gratuita en arquitectura híbrida (Render Static Site + Render Docker Web Service + Neon PostgreSQL + R2/Cloudinary), con aislamiento estricto respecto a `gabrielahersan.com` y su CMS.

> [!IMPORTANT]
> Este documento es una especificación técnica previa a la implementación. No autoriza ni ejecuta cambios de código, creación de recursos en paneles externos ni despliegue.

---

## 1. Estado real del almacenamiento de imágenes y puntos afectados

### Backend
- **Procesamiento y escritura (`back/src/helpers/saveImageUpload.js`)**:
  - Valida tamaño máximo (`MAX_IMAGE_BYTES = 5 * 1024 * 1024`, 5 MB), píxeles (`25_000_000`), MIME permitido (`jpeg`, `jpg`, `png`, `webp`, `gif`), *magic bytes* y metadatos con `sharp`.
  - Rota, redimensiona (`width` = `500` por defecto o `300` para avatares), convierte a JPEG (`quality: 85`), genera `${nanoid(24)}.jpg` y escribe en disco local `back/uploads/` mediante `.toFile(outputPath)`.
- **Servicio estático (`back/app.js`, líneas 86-88)**:
  - Sirve `app.use('/uploads', express.static('./uploads'))` y `app.use(express.static('./uploads'))`.
- **Controladores que invocan `saveImageUpload`** (6 puntos):
  1. `back/src/controllers/projects/newProjectController.js` (`width: 500`)
  2. `back/src/controllers/projects/updateProjectController.js` (`width: 500`)
  3. `back/src/controllers/profile/profileInsertController.js` (`width: 300`)
  4. `back/src/controllers/profile/profileUpdateController.js` (`width: 300`)
  5. `back/src/controllers/events/newEventController.js` (`width: 500`)
  6. `back/src/controllers/events/updateEventController.js` (`width: 500`)
- **Seed demo (`back/src/db/seedDemo.js`)**:
  - Genera 9 archivos `demo-*.jpg` en `DEMO_UPLOADS_DIR` (por defecto `back/uploads_demo`). En producción deberán existir en el almacenamiento persistente elegido.

### Frontend (`front/src/`)
El frontend construye todas las URLs de medios concatenando `${import.meta.env.VITE_BASE_URL}/uploads/<archivo>` en **13 componentes/páginas (15 referencias)**:
- **Proyectos**: `ProjectPost.jsx` (2), `ProjectPage.jsx` (2), `UpdateProject.jsx` (1).
- **Perfiles y avatares**: `Profile.jsx` (1), `UpdateProfile.jsx` (1).
- **Mensajería y notificaciones**: `ChatModal.jsx` (1), `ConversationsView.jsx` (1), `NotificationBell.jsx` (1).
- **Preguntas y respuestas**: `QuestionCard.jsx` (1), `QuestionDetailsInfo.jsx` (1), `ResponsesListItem.jsx` (1).
- **Comunidad**: `CommunityDirectory.jsx` (1), `ConnectionsList.jsx` (1).

**Impacto en Render Free**: el sistema de archivos del contenedor Docker en Render Free es efímero; cualquier archivo escrito en `./uploads` se pierde al reiniciar, suspender o redesplegar el servicio.

---

## 2. Comparación técnica: Cloudflare R2 vs. Cloudinary para el código actual

| Criterio | Cloudflare R2 (1.ª opción) | Cloudinary (alternativa) |
| :--- | :--- | :--- |
| **Encaje con `saveImageUpload.js`** | **Muy alto.** `sharp` ya procesa, valida, redimensiona y recodifica a JPEG; solo hay que cambiar `.toFile()` por `.toBuffer()` y subir el buffer vía S3 API (`@aws-sdk/client-s3`). | **Medio-alto.** Permite subir buffer vía SDK/HTTP (`cloudinary`), pero duplica capacidades de transformación que ya hace `sharp`. |
| **Control de nombres y compatibilidad `/uploads/:filename`** | Conserva exactamente `<nanoid(24)>.jpg` como clave del objeto (`uploads/<filename>` o `<filename>`), sin alterar columnas de PostgreSQL. | Genera `public_id`/versiones propias salvo que se fuerce `public_id` sin extensión y formato fijo `.jpg`. |
| **Egress / ancho de banda en plan gratuito** | **Sin coste de egress** (10 GB almacenamiento gratis/mes, operaciones clase A/B generosas). | Cuota mensual de créditos compartida entre almacenamiento, transformaciones y ancho de banda. |
| **Dependencias nuevas en `back/package.json`** | `@aws-sdk/client-s3` (ligero y estándar S3). | `cloudinary` (o `fetch` firmado a REST API). |
| **Requisito previo en panel privado** | Verificar si R2 está habilitado en la cuenta Cloudflare y crear bucket exclusivo (`frankenstein-media`) + API Token restringido a ese bucket. | Crear cuenta/entorno o carpeta aislada con API Key/Secret exclusivos (no compartir cuenta/carpeta de Gabriela Hersan si compromete aislamiento). |

**Conclusión**: **Cloudflare R2** encaja mejor con la arquitectura actual de `sharp` y mantiene intacto el modelo de nombres `<nanoid(24)>.jpg`. **Cloudinary** queda como respaldo válido si el panel de Cloudflare no tuviera R2 disponible sin método de pago.

---

## 3. Propuesta de adaptación conservando compatibilidad con las rutas existentes

Para evitar modificar los 13 componentes del frontend y el esquema de PostgreSQL:

1. **Mantener el contrato de base de datos y API**: `saveImageUpload()` sigue devolviendo el nombre de archivo seguro (`<nanoid(24)>.jpg`), y los controladores siguen guardando ese nombre en `avatar`, `project_photo` y `event_photo`.
2. **Abstracción de almacenamiento en `saveImageUpload.js`**:
   - Reemplazar `.toFile(outputPath)` por `.toBuffer()`.
   - Si existe configuración de almacenamiento externo (`R2_ENDPOINT`, `R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`), subir el buffer JPEG con `ContentType: 'image/jpeg'` y `CacheControl: 'public, max-age=31536000, immutable'`.
   - Si no hay almacenamiento externo configurado (entorno local / Docker Compose), mantener el fallback actual escribiendo en `back/uploads/`.
3. **Resolución de `GET /uploads/:filename` en `back/app.js`**:
   - Mantener `express.static('./uploads')` para archivos locales si existen.
   - Si se usa almacenamiento externo:
     - **Con dominio público R2/CDN (`MEDIA_PUBLIC_URL`)**: responder `302 Found` hacia `${MEDIA_PUBLIC_URL}/${filename}` (evita transferir bytes de imagen a través de Render Free).
     - **Con bucket privado**: hacer *streaming* controlado desde R2 mediante `GetObjectCommand` validando estrictamente que `:filename` cumpla `^[A-Za-z0-9_-]+\.jpg$` (prevención de *path traversal*).
4. **Carga inicial de las 9 imágenes demo**: subir los 9 archivos generados por `seedDemo.js` al bucket exclusivo `frankenstein-media` (o generarlos y subirlos mediante un script único idempotente).

---

## 4. Estado real del envío de correo y propuesta (Resend API vs. Modo Demo)

- **Estado actual (`back/src/helpers/sendEmail.js`)**:
  - Usa Nodemailer SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`). Si faltan credenciales o falla el SMTP, registra el contenido en consola y devuelve `{ simulated: true }` sin lanzar excepción.
  - Se invoca en 5 puntos: `registerNewUserController.js`, `forgotPasswordController.js`, `updateValidateCompanyController.js`, `deleteRejectProfileCompanyController.js` e `insertProfileByModel.js` (notificación a `ADMIN_EMAIL`).
  - El frontend ya muestra avisos de modo demo en `RegisterPage.jsx` y `ForgotPasswordPage.jsx` cuando `VITE_DEMO_EMAIL` está definida.
- **Restricción de Render**: Render bloquea el tráfico SMTP saliente en los puertos `25`, `465` y `587`, por lo que `sendEmail.js` caería siempre en el fallback de consola aunque se configurara SMTP.

### Opciones
- **Opción A — Integrar Resend por API HTTP (si se desea registro/recuperación real)**:
  - Añadir soporte en `sendEmail.js` cuando exista `RESEND_API_KEY` (y `RESEND_FROM`) usando `fetch('https://api.resend.com/emails', ...)` sobre HTTPS (`443`), sin añadir dependencias npm.
  - Requiere cuenta/API key propia de Frankenstein y dominio verificado en Resend (nunca reutilizar la clave ni el dominio remitente de Gabriela Hersan).
- **Opción B — Mantener modo demo sin envío real (recomendada si el objetivo es demo inmediata sin nuevo dominio/API)**:
  - Conservar `VITE_DEMO_EMAIL` definida en el build del frontend para mostrar los avisos en `/register` y `/forgot-password` dirigiendo al acceso demo.
  - En backend, evitar respuestas que prometan un correo real cuando no haya proveedor HTTP configurado (por ejemplo, devolver un mensaje coherente con entorno demo o desactivar el envío simulado en producción sin Resend), sin romper el acceso por `POST /login` de la cuenta demo.

---

## 5. Variables de entorno necesarias

### A. Frontend (Render Static Site — variables de build)
- `VITE_BASE_URL`: URL pública del backend Docker en Render (ej. `https://<frankenstein-back>.onrender.com`, sin barra final).
- `VITE_DEMO_EMAIL`: correo de la cuenta demo pública (`demo@frankenstein.dev`).
- `VITE_DEMO_PASSWORD`: contraseña desechable de la cuenta demo pública. *(Nota: toda variable `VITE_*` queda embebida en el bundle compilado `dist/`.)*

### B. Backend (Render Web Service Docker)
- **Servidor y red**: `PORT` (inyectada automáticamente por Render), `TRUST_PROXY=1`, `PORTFRONT` (URL del Static Site), `CORS_ORIGINS` (lista separada por comas de orígenes permitidos de Frankenstein).
- **Seguridad y JWT**: `SECRET` (clave aleatoria exclusiva, ≥ 32-64 bytes), `JWT_EXPIRES_IN=1d`.
- **Base de datos (Neon)**: `DATABASE_URL` (connection string SSL hacia proyecto/BD independiente de Frankenstein), opcional `PGSSLMODE` (no desactivar en Neon).
- **Almacenamiento externo (R2)**: `STORAGE_DRIVER=r2` (o detección automática), `R2_ACCOUNT_ID` / `R2_ENDPOINT`, `R2_BUCKET=frankenstein-media`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `MEDIA_PUBLIC_URL` (si el bucket expone lectura pública). *(Si se usara Cloudinary: `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.)*
- **Correo (según opción)**:
  - Opción A (Resend): `RESEND_API_KEY`, `RESEND_FROM`, `ADMIN_EMAIL`.
  - Opción B (modo demo): omitir credenciales SMTP/Resend.

---

## 6. Configuración de Frontend, Backend, CORS y Health Checks

- **Frontend (Render Static Site)**:
  - Root directory: `front`
  - Build command: `npm ci && npm run build`
  - Publish directory: `dist`
  - Rewrite rule obligatoria (SPA): `/*` -> `/index.html` (`Rewrite`) para que rutas como `/projects`, `/project/:id`, `/community`, `/questions`, `/login` no devuelvan `404` al recargar.
- **Backend (Render Web Service — Docker)**:
  - Root directory: `back`
  - Dockerfile: `back/Dockerfile` (`FROM node:22-slim`, `CMD ["node", "app.js"]`, respeta `process.env.PORT`).
  - Health Check Path: `/health` (`GET /health` ya devuelve `200 { status: 'ok' }`).
- **CORS y cabeceras (`back/app.js`)**:
  - Configurar `PORTFRONT` y `CORS_ORIGINS` con la URL exacta `https://<frankenstein-front>.onrender.com` (sin `/` final).
  - `trust proxy` ya queda en `1` por defecto, necesario tras el proxy inverso de Render para que `express-rate-limit` identifique la IP real del cliente.
- **Base de datos Neon (`back/src/db/getConnection.js`)**:
  - `DATABASE_URL` activa SSL automáticamente cuando el host no es local.
  - **Observación importante**: `pg.Pool` actualmente no registra `pool.on('error', ...)` ni configura `connectionTimeoutMillis` / `idleTimeoutMillis`. Ante la suspensión por inactividad de Neon (*scale-to-zero*), conviene añadir un listener `pool.on('error', ...)` y un timeout de conexión razonable (ej. `10000 ms`) para tolerar el *cold start* de Neon sin derribar el proceso Node.

---

## 7. Revisión del archivo Postman y credenciales de ejemplo

- **Estado de `back/postman/frank-0507.postman_collection.json`**:
  - Revisado en el `HEAD` actual: ya fue saneado en el commit `9a10dc4` (`chore(security): remove hardcoded credentials from infra, db fallback, and postman`).
  - Contiene únicamente marcadores de posición (`{{auth_token}}`, `{{user_password}}`) y el correo ficticio `usuario@ejemplo.com`, sin JWTs ni contraseñas reales.
  - No requiere correcciones adicionales.

---

## 8. Riesgos técnicos y medidas de aislamiento

1. **Pérdida de archivos en disco efímero de Render Free**: mitigado migrando `saveImageUpload.js` y `/uploads/:filename` a R2/Cloudinary antes de publicar.
2. **Suspensión por inactividad (cold start doble: Render Free + Neon)**:
   - Primer request tras inactividad puede tardar varios segundos en despertar Render y Neon.
   - Mitigación: añadir manejo de errores en `pool.on('error')` y `connectionTimeoutMillis` en `getConnection.js`, además de validar `GET /health` (si `/health` no consulta BD, despierta el contenedor rápido; las rutas de datos despertarán Neon).
3. **Contaminación o impacto sobre `gabrielahersan.com` / Strapi**:
   - Mitigación: proyecto/BD/rol independiente en Neon, bucket R2 exclusivo (`frankenstein-media`), token R2 limitado a ese bucket, `SECRET` JWT propio, servicios Render separados, y verificación previa de cuota gratuita en el workspace de Render (el CMS de Gabriela Hersan comparte el cupo mensual de horas free si se usa el mismo workspace).
4. **Rate limiting en memoria (`express-rate-limit`)**:
   - Válido mientras exista una sola instancia en Render Free. Si en el futuro se escala horizontalmente, requerirá almacén compartido (Redis).
5. **Credenciales demo públicas**:
   - `VITE_DEMO_EMAIL` y `VITE_DEMO_PASSWORD` son públicas en `dist/`; la cuenta demo tiene permisos estándar sin privilegios de administración (verificado en SEC-1..SEC-5).

---

## 9. Orden recomendado de implementación

### Obligatorios antes de desplegar
1. **Confirmar cuotas y recursos en paneles privados**: horas gratuitas disponibles en Render, disponibilidad de proyecto/BD independiente en Neon y habilitación de R2 (o Cloudinary) en Cloudflare.
2. **Implementar adaptador de almacenamiento en `saveImageUpload.js` y `GET /uploads/:filename` en `app.js`** (con fallback local para desarrollo/Docker y soporte R2/Cloudinary para producción).
3. **Endurecer `getConnection.js` para Neon** (`pool.on('error', ...)` y `connectionTimeoutMillis` para tolerar *cold start* / reconexión tras suspensión).
4. **Definir estrategia de correo** (mantener modo demo sin envío real o integrar Resend HTTP API con credenciales propias).
5. **Provisionar servicios aislados y ejecutar `seedDemo.js` + carga de las 9 imágenes demo** en la base Neon de Frankenstein y el bucket exclusivo.

### Opcionales / posteriores
- Dominio personalizado para Frankenstein si se desea en lugar del subdominio `.onrender.com`.
- Almacén compartido (Redis) si alguna vez se abandona la instancia única.
- Revisión manual con lectores de pantalla NVDA/VoiceOver (pendiente documentado de accesibilidad).

---

## 10. Pruebas necesarias para aprobar cada cambio

1. **Almacenamiento de imágenes (R2 / Cloudinary + fallback local)**:
   - Subida de avatar (`300px`) y portada de proyecto (`500px`) en el nuevo entorno: respuesta `200`/`201`, archivo accesible vía `GET /uploads/<nanoid>.jpg`, render correcto en `ProjectPost`, `ProjectPage`, `Profile` y `CommunityDirectory`.
   - Verificación de persistencia tras reinicio/redespliegue del servicio backend en Render (las imágenes siguen cargando).
   - Verificación de que el fallback local en Docker Compose sigue funcionando sin variables R2.
2. **Reconexión Neon PostgreSQL**:
   - Prueba tras periodo de inactividad (*scale-to-zero* de Neon): la primera petición recupera conexión sin caída del proceso Node ni errores 502 permanentes.
3. **Envío de correo**:
   - Si Opción A (Resend): verificar entrega real de registro y recuperación sin timeouts SMTP.
   - Si Opción B (modo demo): verificar avisos visibles en `/register` y `/forgot-password` y funcionamiento de `POST /login` con la cuenta demo.
4. **Smoke test completo post-despliegue (CORS, `/health`, seguridad)**:
   - `GET /health` -> `200 { status: 'ok' }`.
   - `CORS` permitiendo únicamente el dominio del Static Site de Frankenstein y rechazando orígenes externos.
   - Re-ejecución rápida de comprobación de permisos (`401` sin token, `403` no propietario al borrar/editar proyecto) y navegación SPA con recarga directa en rutas internas (`/projects`, `/questions`, `/community`).
