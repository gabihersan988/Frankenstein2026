# Frankenstein 2.0 — Evidencias Bloque 1: Adaptador de Almacenamiento R2 + Fallback Local

Fecha: 2026-12-06  
Alcance: Implementación del adaptador de almacenamiento externo compatible con Cloudflare R2 (vía API S3) manteniendo fallback local para desarrollo y Docker Compose, sin alterar los 6 controladores, los 13 componentes del frontend ni el esquema PostgreSQL.

---

## 1. Archivos modificados y creados

- `back/package.json` / `back/package-lock.json`: añadida dependencia `@aws-sdk/client-s3`.
- `back/src/helpers/imageStorage.js` *(nuevo)*: módulo de almacenamiento dual (Cloudflare R2 S3 + disco local `back/uploads/`), validación estricta de nombres (`isSafeImageFilename`), protección contra *path traversal* y resolución de `/uploads/:filename` (`uploadsRequestHandler`).
- `back/src/helpers/saveImageUpload.js`: mantiene todas las validaciones previas (5 MB, 25 MP, MIME, *magic bytes*, Sharp JPEG `quality: 85`, `${nanoid(24)}.jpg`) y sustituye `.toFile()` por `.toBuffer()` + `storeImageBuffer()`, conservando el retorno `imageFileName`.
- `back/app.js`: reemplaza `express.static('./uploads')` en `/uploads` por `uploadsRequestHandler`.
- `back/src/db/seedDemo.js`: cuando R2 está configurado, sube también las 9 imágenes demo (`demo-*.jpg`) al bucket mediante `storeImageBuffer()`, manteniendo la generación local en `DEMO_UPLOADS_DIR`.

---

## 2. Decisiones técnicas

1. **Contrato intacto**: `saveImageUpload()` sigue devolviendo `<nanoid(24)>.jpg`, por lo que los 6 controladores (`newProjectController`, `updateProjectController`, `profileInsertController`, `profileUpdateController`, `newEventController`, `updateEventController`) y los 13 componentes del frontend no requieren cambios.
2. **Activación por variables de entorno**: R2 se activa únicamente cuando `R2_ENDPOINT` (o `R2_ACCOUNT_ID`), `R2_BUCKET`, `R2_ACCESS_KEY_ID` y `R2_SECRET_ACCESS_KEY` están definidos. Sin ellas, el backend opera en modo local (`back/uploads/`).
3. **Resolución de `GET /uploads/:filename`**:
   - Rechaza `400` ante cualquier intento de *path traversal* (`..`, `\`, `%2e`, `%2f`, `%5c`, nombres fuera de `^[A-Za-z0-9_-]+\.(jpg|jpeg|png|webp|gif)$`).
   - En modo R2 con `MEDIA_PUBLIC_URL` definida, responde `302 Found` controlado hacia `${MEDIA_PUBLIC_URL}/${key}`.
   - En modo R2 sin `MEDIA_PUBLIC_URL` (bucket privado), hace *streaming* desde R2 (`GetObjectCommand`) con `Cache-Control: public, max-age=31536000, immutable` y fallback a disco local si no existe en el bucket (`404` si no existe en ninguno).

---

## 3. Pruebas ejecutadas y resultados

Pruebas ejecutadas sobre instancia aislada (`demo_pg_test` con `frankenstein_demo`, backend `:3003`) y mock S3 local aislado (`127.0.0.1:9009`, bucket `frankenstein-media`) por no disponer aún de credenciales reales de R2:

1. **Modo fallback local (sin variables R2)**:
   - `seedDemo.js` generó las **9 imágenes demo** en directorio local.
   - Subida de avatar (`PUT /profileupdate` -> `200`), portada de proyecto (`POST /newproject` -> `201`, `PUT /projectupdate/:id` -> `201`) y evento (`POST /newevent` -> `201`, `PUT /eventupdate/:id` -> `201`) guardadas en `back/uploads/` (`5` archivos) y servidas con `200 image/jpeg` vía `GET /uploads/:filename`.
2. **Modo R2 (mock S3 HTTP aislado, sin `MEDIA_PUBLIC_URL`)**:
   - `seedDemo.js` subió las **9 imágenes demo** (`demo-avatar-*.jpg`, `demo-project-*.jpg`, `demo-event-*.jpg`) al bucket mock.
   - Subida de avatar (`PUT /profileupdate` -> `200`), portada de proyecto (`POST /newproject` -> `201`, `PUT /projectupdate/:id` -> `201`) y evento (`POST /newevent` -> `201`, `PUT /eventupdate/:id` -> `201`) con **`0` archivos escritos en disco local**.
   - Lectura de avatar, proyecto y evento por `GET /uploads/:filename`: **`200 image/jpeg`**.
3. **Persistencia tras reinicio del backend**:
   - Reiniciado el proceso `node app.js` manteniendo el mismo almacenamiento mock: `GET /uploads/m4BpygfDBeb7hkiM39ONQMhu.jpg` (avatar subido) y `GET /uploads/demo-project-monitor.jpg` (imagen demo) devolvieron **`200 image/jpeg`**.
4. **Modo R2 con `MEDIA_PUBLIC_URL` definida**:
   - `GET /uploads/demo-project-monitor.jpg` devolvió **`302`** con `Location: https://cdn.example.test/frankenstein/demo-project-monitor.jpg`.
5. **Validaciones y seguridad**:
   - `GET /uploads/../../package.json` -> **`400`**
   - `GET /uploads/%2e%2e%2fpackage.json` -> **`400`**
   - `GET /uploads/script.js` -> **`400`**
   - `GET /uploads/bad$name.jpg` -> **`400`**
   - `GET /uploads/nonexistent123.jpg` -> **`404`**
   - `saveImageUpload` validaciones unitarias: vacío (`400`), >5 MB (`413`), MIME inválido (`400`), *magic bytes* falsos (`400`).
6. **Frontend (`front`)**:
   - `npm run lint` (`--max-warnings 0`): **`0` errores/advertencias**.
   - `npm run build` (`vite build`): **`0` errores** (`dist/` generado correctamente).
7. **Entorno Docker local**:
   - `frankenstein-back`, `frankenstein-front` y `frankenstein-db` permanecen activos e intactos.

---

## 4. Limitaciones pendientes

- **Prueba contra bucket R2 real**: la integración S3 se validó contra un servidor mock S3 local; queda pendiente verificar con las credenciales y el bucket real de Cloudflare R2 cuando se aprovisionen en el panel.
- **Bloques siguientes**: el endurecimiento de `getConnection.js` para Neon y la decisión final sobre correo (Resend vs. modo demo) quedan pendientes de autorización.
