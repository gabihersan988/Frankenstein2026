import pg from 'pg';
import 'dotenv/config';
import { generateError } from '../helpers/generateError.js';
import { CREATE_TABLES_SQL } from './schema.js';

const { Pool } = pg;

const convertPlaceholders = (sql) => {
    let result = '';
    let paramIndex = 0;
    let inSingleQuote = false;
    let inDoubleQuote = false;

    for (let i = 0; i < sql.length; i++) {
        const char = sql[i];
        if (char === "'" && !inDoubleQuote) {
            if (inSingleQuote && sql[i + 1] === "'") {
                result += "''";
                i++;
                continue;
            }
            inSingleQuote = !inSingleQuote;
            result += char;
        } else if (char === '"' && !inSingleQuote) {
            inDoubleQuote = !inDoubleQuote;
            result += char;
        } else if (char === '?' && !inSingleQuote && !inDoubleQuote) {
            paramIndex += 1;
            result += `$${paramIndex}`;
        } else {
            result += char;
        }
    }

    return result;
};

const prepareSql = (sql) => {
    let pgSql = convertPlaceholders(sql.trim());
    const isInsert = /^\s*INSERT\b/i.test(pgSql);
    const hasReturning = /\bRETURNING\b/i.test(pgSql);

    if (isInsert && !hasReturning) {
        pgSql = pgSql.replace(/;\s*$/, '') + ' RETURNING *';
    }

    return pgSql;
};

const parsePoolNumber = (rawValue, fallback) => {
    const parsed = Number(rawValue);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export const createPoolInstance = () => {
    const {
        DATABASE_URL,
        PGHOST,
        PGPORT,
        PGUSER,
        PGPASSWORD,
        PGDATABASE,
        MYSQL_HOST,
        MYSQL_USER,
        MYSQL_PASSWORD,
        MYSQL_DATABASE,
        PGSSLMODE,
        PG_CONNECTION_TIMEOUT_MS,
        PG_IDLE_TIMEOUT_MS,
        PG_POOL_MAX,
    } = process.env;

    const poolOptions = {
        max: parsePoolNumber(PG_POOL_MAX, 10),
        idleTimeoutMillis: parsePoolNumber(PG_IDLE_TIMEOUT_MS, 30000),
        connectionTimeoutMillis: parsePoolNumber(PG_CONNECTION_TIMEOUT_MS, 10000),
    };

    if (DATABASE_URL) {
        const isLocal =
            DATABASE_URL.includes('localhost') ||
            DATABASE_URL.includes('127.0.0.1') ||
            DATABASE_URL.includes('@db:');
        return new Pool({
            ...poolOptions,
            connectionString: DATABASE_URL,
            ssl:
                PGSSLMODE === 'disable' || isLocal
                    ? false
                    : { rejectUnauthorized: false },
        });
    }

    return new Pool({
        ...poolOptions,
        host: PGHOST || MYSQL_HOST || 'localhost',
        port: Number(PGPORT || 5432),
        user: PGUSER || MYSQL_USER || 'postgres',
        password: PGPASSWORD || MYSQL_PASSWORD || '',
        database: PGDATABASE || MYSQL_DATABASE || 'frankenstein',
    });
};

let pool;
let poolPromise;
let wrapper;

const getConnection = async () => {
    try {
        if (!wrapper) {
            if (!poolPromise) {
                poolPromise = (async () => {
                    pool = createPoolInstance();
                    pool.on('error', (err) => {
                        console.error(
                            'Error inesperado en cliente inactivo de PostgreSQL:',
                            err?.message || err
                        );
                    });
                    await pool.query(CREATE_TABLES_SQL);

                    wrapper = {
                        query: async (sql, params = []) => {
                            const pgSql = prepareSql(sql);
                            const res = await pool.query(pgSql, params);
                            const rows = res.rows || [];

                            if (res.command === 'INSERT' && rows[0]) {
                                const firstVal = Object.values(rows[0])[0];
                                rows.insertId = firstVal;
                            }
                            rows.affectedRows = res.rowCount ?? rows.length;

                            return [rows, res];
                        },
                        execute: async (sql, params = []) => {
                            return wrapper.query(sql, params);
                        },
                        release: () => {},
                        end: () => pool.end(),
                    };

                    return wrapper;
                })().catch((err) => {
                    poolPromise = null;
                    throw err;
                });
            }
            await poolPromise;
        }
        return wrapper;
    } catch (err) {
        console.error(err);
        throw generateError(`Conexión fallida ${err.message}`, 502);
    }
};

export default getConnection;
