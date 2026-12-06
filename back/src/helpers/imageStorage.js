import fs from 'node:fs';
import fsPromises from 'node:fs/promises';
import path from 'node:path';
import url from 'node:url';
import { Readable } from 'node:stream';
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { createPathIfNotExists } from './createpath.js';

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
export const LOCAL_UPLOADS_DIR = path.resolve(__dirname, '../../uploads');

const SAFE_IMAGE_FILENAME_RE = /^[A-Za-z0-9_-]+\.(jpg|jpeg|png|webp|gif)$/i;
const TRAVERSAL_PATTERN_RE = /(\.\.|\\|%2e|%2f|%5c|\0)/i;

let cachedClientKey = null;
let cachedClient = null;

/**
 * Normalizes and returns Cloudflare R2 configuration from environment variables.
 */
export const getR2Config = () => {
    const accountId = (process.env.R2_ACCOUNT_ID || '').trim();
    const explicitEndpoint = (process.env.R2_ENDPOINT || '').trim().replace(/\/+$/, '');
    const endpoint =
        explicitEndpoint ||
        (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : '');

    const bucket = (process.env.R2_BUCKET || '').trim();
    const accessKeyId = (process.env.R2_ACCESS_KEY_ID || '').trim();
    const secretAccessKey = (process.env.R2_SECRET_ACCESS_KEY || '').trim();
    const keyPrefix = (process.env.R2_KEY_PREFIX || '').trim().replace(/^\/+|\/+$/g, '');
    const publicUrl = (process.env.MEDIA_PUBLIC_URL || '').trim().replace(/\/+$/, '');
    const forcePathStyle = process.env.R2_FORCE_PATH_STYLE === 'true';

    return {
        endpoint,
        bucket,
        accessKeyId,
        secretAccessKey,
        keyPrefix,
        publicUrl,
        forcePathStyle,
    };
};

/**
 * Returns true when all mandatory R2 credentials and bucket settings are configured.
 */
export const isR2Configured = () => {
    const cfg = getR2Config();
    return Boolean(cfg.endpoint && cfg.bucket && cfg.accessKeyId && cfg.secretAccessKey);
};

const getS3Client = (cfg) => {
    const cacheKey = `${cfg.endpoint}|${cfg.bucket}|${cfg.accessKeyId}|${cfg.forcePathStyle}`;
    if (cachedClient && cachedClientKey === cacheKey) {
        return cachedClient;
    }

    cachedClient = new S3Client({
        region: 'auto',
        endpoint: cfg.endpoint,
        forcePathStyle: cfg.forcePathStyle,
        credentials: {
            accessKeyId: cfg.accessKeyId,
            secretAccessKey: cfg.secretAccessKey,
        },
    });
    cachedClientKey = cacheKey;
    return cachedClient;
};

export const buildObjectKey = (filename, keyPrefix = getR2Config().keyPrefix) =>
    keyPrefix ? `${keyPrefix}/${filename}` : filename;

/**
 * Strictly validates uploaded image filenames to prevent path traversal and injection.
 */
export const isSafeImageFilename = (filename) =>
    typeof filename === 'string' && SAFE_IMAGE_FILENAME_RE.test(filename);

/**
 * Stores a processed JPEG image buffer in Cloudflare R2 (when configured)
 * or falls back to local disk storage (`back/uploads/`).
 */
export const storeImageBuffer = async (filename, buffer, { contentType = 'image/jpeg' } = {}) => {
    if (!isSafeImageFilename(filename)) {
        const err = new Error('Nombre de archivo de imagen inválido');
        err.httpStatus = 400;
        throw err;
    }

    if (isR2Configured()) {
        const cfg = getR2Config();
        const client = getS3Client(cfg);
        await client.send(
            new PutObjectCommand({
                Bucket: cfg.bucket,
                Key: buildObjectKey(filename, cfg.keyPrefix),
                Body: buffer,
                ContentType: contentType,
                CacheControl: 'public, max-age=31536000, immutable',
            })
        );
        return { storage: 'r2', key: buildObjectKey(filename, cfg.keyPrefix) };
    }

    await createPathIfNotExists(LOCAL_UPLOADS_DIR);
    const outputPath = path.join(LOCAL_UPLOADS_DIR, filename);
    await fsPromises.writeFile(outputPath, buffer);
    return { storage: 'local', path: outputPath };
};

const serveLocalFile = (res, filename) => {
    const filePath = path.join(LOCAL_UPLOADS_DIR, filename);
    if (!fs.existsSync(filePath)) {
        return res.status(404).send({ status: 'error', message: 'Imagen no encontrada' });
    }
    return res.sendFile(filename, { root: LOCAL_UPLOADS_DIR }, (err) => {
        if (err && !res.headersSent) {
            res.status(err.statusCode || 404).send({ status: 'error', message: 'Imagen no encontrada' });
        }
    });
};

/**
 * Express middleware mounted on `/uploads` that rejects path traversal,
 * validates `:filename`, and resolves images from R2 (redirect or stream) or local disk.
 */
export const uploadsRequestHandler = async (req, res) => {
    if (TRAVERSAL_PATTERN_RE.test(req.originalUrl || '') || TRAVERSAL_PATTERN_RE.test(req.url || '')) {
        return res.status(400).send({ status: 'error', message: 'Ruta de imagen inválida' });
    }

    const rawPath = (req.path || '').replace(/^\/+/, '');
    if (!rawPath || rawPath.includes('/') || !isSafeImageFilename(rawPath)) {
        return res.status(400).send({ status: 'error', message: 'Nombre de archivo inválido' });
    }

    const filename = rawPath;

    if (isR2Configured()) {
        const cfg = getR2Config();
        const key = buildObjectKey(filename, cfg.keyPrefix);

        if (cfg.publicUrl) {
            res.setHeader('Cache-Control', 'public, max-age=300');
            return res.redirect(302, `${cfg.publicUrl}/${key}`);
        }

        try {
            const client = getS3Client(cfg);
            const result = await client.send(
                new GetObjectCommand({
                    Bucket: cfg.bucket,
                    Key: key,
                })
            );

            res.setHeader('Content-Type', result.ContentType || 'image/jpeg');
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');

            if (result.Body instanceof Readable) {
                return result.Body.pipe(res);
            }
            if (result.Body && typeof result.Body.transformToByteArray === 'function') {
                const bytes = await result.Body.transformToByteArray();
                return res.send(Buffer.from(bytes));
            }
            return res.status(404).send({ status: 'error', message: 'Imagen no encontrada' });
        } catch (err) {
            if (err?.name === 'NoSuchKey' || err?.$metadata?.httpStatusCode === 404) {
                return serveLocalFile(res, filename);
            }
            console.error('Error leyendo imagen desde R2:', err);
            return res.status(502).send({ status: 'error', message: 'Error al recuperar la imagen' });
        }
    }

    return serveLocalFile(res, filename);
};
