import path from 'node:path';
import url from 'node:url';
import sharp from 'sharp';
import { nanoid } from 'nanoid';
import { createPathIfNotExists } from './createpath.js';

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_INPUT_PIXELS = 25_000_000; // 25 MP cap against decompression bombs

const ALLOWED_MIME_TYPES = new Set([
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/gif',
]);

const ALLOWED_SHARP_FORMATS = new Set(['jpeg', 'png', 'webp', 'gif']);

/**
 * Validates real image magic bytes (JPEG, PNG, GIF, WEBP).
 * Rejects executables, scripts, SVG/XML, and spoofed extensions/MIME types.
 */
const detectImageMagicFormat = (buf) => {
    if (!Buffer.isBuffer(buf) || buf.length < 12) return null;

    // JPEG: FF D8 FF
    if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
        return 'jpeg';
    }
    // PNG: 89 50 4E 47 0D 0A 1A 0A
    if (
        buf[0] === 0x89 &&
        buf[1] === 0x50 &&
        buf[2] === 0x4e &&
        buf[3] === 0x47 &&
        buf[4] === 0x0d &&
        buf[5] === 0x0a &&
        buf[6] === 0x1a &&
        buf[7] === 0x0a
    ) {
        return 'png';
    }
    // GIF: GIF87a / GIF89a
    if (
        buf[0] === 0x47 &&
        buf[1] === 0x49 &&
        buf[2] === 0x46 &&
        buf[3] === 0x38 &&
        (buf[4] === 0x37 || buf[4] === 0x39) &&
        buf[5] === 0x61
    ) {
        return 'gif';
    }
    // WEBP: RIFF....WEBP
    if (
        buf[0] === 0x52 &&
        buf[1] === 0x49 &&
        buf[2] === 0x46 &&
        buf[3] === 0x46 &&
        buf[8] === 0x57 &&
        buf[9] === 0x45 &&
        buf[10] === 0x42 &&
        buf[11] === 0x50
    ) {
        return 'webp';
    }

    return null;
};

const createUploadError = (message, httpStatus = 400) => {
    const err = new Error(message);
    err.httpStatus = httpStatus;
    return err;
};

/**
 * Validates, resizes, re-encodes to JPEG, and saves an uploaded image to /uploads.
 * Returns the generated safe filename (`<nanoid>.jpg`).
 */
export const saveImageUpload = async (file, { width = 500 } = {}) => {
    if (Array.isArray(file)) {
        throw createUploadError('Solo se permite subir un archivo por campo', 400);
    }

    if (!file || !Buffer.isBuffer(file.data) || file.data.length === 0) {
        throw createUploadError('Archivo de imagen vacío o inválido', 400);
    }

    if (file.truncated || file.size > MAX_IMAGE_BYTES || file.data.length > MAX_IMAGE_BYTES) {
        throw createUploadError('El archivo supera el tamaño máximo permitido (5 MB)', 413);
    }

    const declaredMime = String(file.mimetype || '').toLowerCase().trim();
    if (!ALLOWED_MIME_TYPES.has(declaredMime)) {
        throw createUploadError(
            'Formato de archivo no permitido. Usa JPG, PNG, WEBP o GIF.',
            400
        );
    }

    const magicFormat = detectImageMagicFormat(file.data);
    if (!magicFormat) {
        throw createUploadError(
            'El contenido del archivo no corresponde a una imagen válida',
            400
        );
    }

    let metadata;
    let image;
    try {
        image = sharp(file.data, { limitInputPixels: MAX_INPUT_PIXELS });
        metadata = await image.metadata();
    } catch {
        throw createUploadError('No se pudo procesar la imagen subida', 400);
    }

    if (!metadata?.format || !ALLOWED_SHARP_FORMATS.has(metadata.format)) {
        throw createUploadError('Formato de imagen no soportado', 400);
    }

    const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
    const uploadsDir = path.join(__dirname, '../../uploads');
    await createPathIfNotExists(uploadsDir);

    const imageFileName = `${nanoid(24)}.jpg`;
    const outputPath = path.join(uploadsDir, imageFileName);

    try {
        await image
            .rotate()
            .resize(width, null, { withoutEnlargement: true })
            .jpeg({ quality: 85 })
            .toFile(outputPath);
    } catch {
        throw createUploadError('Error al procesar y guardar la imagen', 400);
    }

    return imageFileName;
};
