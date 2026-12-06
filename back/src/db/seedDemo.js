/**
 * Inicialización única de la base de datos de demostración (`frankenstein_demo`).
 * ADVERTENCIA: ejecuta TRUNCATE ... RESTART IDENTITY CASCADE.
 * Úsalo únicamente para inicializar una base de demo vacía; NO lo ejecutes de
 * nuevo sobre una demo en producción que ya contenga datos reales de visitantes.
 */
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import bcrypt from 'bcrypt';
import pg from 'pg';
import sharp from 'sharp';
import { CREATE_TABLES_SQL } from './schema.js';
import { isR2Configured, storeImageBuffer } from '../helpers/imageStorage.js';

const { Pool } = pg;

const REQUIRED_DEMO_DB = 'frankenstein_demo';
const FORBIDDEN_DBS = new Set(['frankenstein', 'frankenstein-db', 'postgres']);

const resolveTargetDbName = () => {
    if (process.env.DATABASE_URL) {
        try {
            const parsed = new URL(process.env.DATABASE_URL);
            return parsed.pathname.replace(/^\/+/, '');
        } catch {
            return '';
        }
    }
    return (process.env.PGDATABASE || '').trim();
};

const createDemoImage = async (uploadsDir, filename, { width, height, bg }) => {
    const outPath = path.join(uploadsDir, filename);
    const buffer = await sharp({
        create: {
            width,
            height,
            channels: 3,
            background: bg,
        },
    })
        .jpeg({ quality: 85 })
        .toBuffer();

    fs.writeFileSync(outPath, buffer);
    if (isR2Configured()) {
        await storeImageBuffer(filename, buffer, { contentType: 'image/jpeg' });
    }
    return filename;
};

const runDemoSeed = async () => {
    if (process.env.ALLOW_DEMO_SEED !== 'true') {
        throw new Error('Operación bloqueada: define ALLOW_DEMO_SEED=true para ejecutar el seed de demostración.');
    }

    const demoPassword = process.env.DEMO_USER_PASSWORD;
    if (!demoPassword || demoPassword.trim().length < 8) {
        throw new Error('Operación bloqueada: define DEMO_USER_PASSWORD (mínimo 8 caracteres) en el entorno.');
    }

    const targetDb = resolveTargetDbName();
    if (!targetDb || FORBIDDEN_DBS.has(targetDb) || targetDb !== REQUIRED_DEMO_DB) {
        throw new Error(
            `Operación bloqueada: la base de datos destino ('${targetDb || 'vacía'}') debe ser exactamente '${REQUIRED_DEMO_DB}'.`
        );
    }

    const poolConfig = process.env.DATABASE_URL
        ? {
              connectionString: process.env.DATABASE_URL,
              connectionTimeoutMillis: 10000,
              ssl:
                  process.env.PGSSLMODE === 'disable' ||
                  process.env.DATABASE_URL.includes('localhost') ||
                  process.env.DATABASE_URL.includes('127.0.0.1')
                      ? false
                      : { rejectUnauthorized: false },
          }
        : {
              host: process.env.PGHOST || '127.0.0.1',
              port: Number(process.env.PGPORT || 5432),
              user: process.env.PGUSER || 'postgres',
              password: process.env.PGPASSWORD || '',
              database: targetDb,
              connectionTimeoutMillis: 10000,
          };

    const pool = new Pool(poolConfig);
    const client = await pool.connect();

    try {
        const dbCheck = await client.query('SELECT current_database() AS db');
        const actualDb = dbCheck.rows[0]?.db;
        if (actualDb !== REQUIRED_DEMO_DB || FORBIDDEN_DBS.has(actualDb)) {
            throw new Error(
                `Operación bloqueada: la conexión apunta a '${actualDb}', se requiere '${REQUIRED_DEMO_DB}'.`
            );
        }

        await client.query(CREATE_TABLES_SQL);

        const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
        const uploadsDir = process.env.DEMO_UPLOADS_DIR
            ? path.resolve(process.env.DEMO_UPLOADS_DIR)
            : path.join(__dirname, '../../uploads_demo');

        fs.mkdirSync(uploadsDir, { recursive: true });

        const [
            avatarDemo,
            avatarElena,
            avatarMarcos,
            avatarCompany,
            projMonitor,
            projShield,
            projNovatech,
            eventDocker,
            eventSecurity,
        ] = await Promise.all([
            createDemoImage(uploadsDir, 'demo-avatar-sofia.jpg', { width: 300, height: 300, bg: { r: 24, g: 119, b: 149 } }),
            createDemoImage(uploadsDir, 'demo-avatar-elena.jpg', { width: 300, height: 300, bg: { r: 16, g: 185, b: 129 } }),
            createDemoImage(uploadsDir, 'demo-avatar-marcos.jpg', { width: 300, height: 300, bg: { r: 59, g: 130, b: 246 } }),
            createDemoImage(uploadsDir, 'demo-avatar-novatech.jpg', { width: 300, height: 300, bg: { r: 99, g: 102, b: 241 } }),
            createDemoImage(uploadsDir, 'demo-project-monitor.jpg', { width: 500, height: 320, bg: { r: 15, g: 23, b: 42 } }),
            createDemoImage(uploadsDir, 'demo-project-shieldgate.jpg', { width: 500, height: 320, bg: { r: 20, g: 83, b: 45 } }),
            createDemoImage(uploadsDir, 'demo-project-novatech.jpg', { width: 500, height: 320, bg: { r: 49, g: 46, b: 129 } }),
            createDemoImage(uploadsDir, 'demo-event-docker.jpg', { width: 500, height: 320, bg: { r: 14, g: 116, b: 144 } }),
            createDemoImage(uploadsDir, 'demo-event-security.jpg', { width: 500, height: 320, bg: { r: 88, g: 28, b: 135 } }),
        ]);

        const passwordHash = await bcrypt.hash(demoPassword, 10);
        const sqlPath = path.join(__dirname, 'demoSeed.sql');
        const seedSql = fs.readFileSync(sqlPath, 'utf8');

        await client.query('BEGIN');
        await client.query(`
            TRUNCATE TABLE
                project_likes,
                votes,
                responses,
                questions,
                events,
                projects,
                expertskills,
                skills,
                messages,
                user_follows,
                companies,
                profile,
                register
            RESTART IDENTITY CASCADE
        `);

        await client.query(seedSql, [
            passwordHash,
            avatarDemo,
            avatarElena,
            avatarMarcos,
            avatarCompany,
            projMonitor,
            projShield,
            projNovatech,
            eventDocker,
            eventSecurity,
        ]);

        if (process.env.FORCE_SEED_ERROR === 'true') {
            throw new Error('Error simulado para verificación de rollback transaccional.');
        }

        await client.query('COMMIT');
        console.log(`Seed de demostración aplicado correctamente sobre '${actualDb}'.`);
    } catch (error) {
        await client.query('ROLLBACK').catch(() => {});
        throw error;
    } finally {
        client.release();
        await pool.end();
    }
};

runDemoSeed().catch((err) => {
    console.error('Error en seedDemo:', err.message);
    process.exit(1);
});
