import 'dotenv/config';
import express from 'express';
import morgan from 'morgan';
import fileUpload from 'express-fileupload';
import cors from 'cors';

import routes from './src/routes/index.js';
import { MAX_IMAGE_BYTES } from './src/helpers/saveImageUpload.js';
import { uploadsRequestHandler } from './src/helpers/imageStorage.js';

const { PORT, PORTFRONT, CORS_ORIGINS } = process.env;

const normalizeOrigin = (value) => value.trim().replace(/\/+$/, '');

const allowedOrigins = new Set(
    [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        ...(PORTFRONT ? [PORTFRONT] : []),
        ...(CORS_ORIGINS ? CORS_ORIGINS.split(',') : []),
    ]
        .map(normalizeOrigin)
        .filter(Boolean)
);

const corsOptions = {
    origin: (origin, callback) => {
        if (!origin) {
            return callback(null, true);
        }
        const normalized = normalizeOrigin(origin);
        if (allowedOrigins.has(normalized)) {
            return callback(null, true);
        }
        return callback(null, false);
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['Authorization'],
    credentials: true,
    optionsSuccessStatus: 204,
};

const app = express();

const rawTrustProxy = process.env.TRUST_PROXY;
const trustProxy =
    rawTrustProxy !== undefined && rawTrustProxy !== '' && !Number.isNaN(Number(rawTrustProxy))
        ? Number(rawTrustProxy)
        : 1;
app.set('trust proxy', trustProxy);
app.disable('x-powered-by');
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
});

app.use(express.json({ limit: '2mb' }));

app.use(
    fileUpload({
        limits: {
            fileSize: MAX_IMAGE_BYTES,
            files: 2,
        },
        abortOnLimit: true,
        limitHandler: (req, res) => {
            res.status(413).send({
                status: 'error',
                message: 'El archivo supera el tamaño máximo permitido (5 MB)',
            });
        },
    })
);

app.use(cors(corsOptions));

app.use(morgan('dev'));

app.use(express.urlencoded({ extended: false }));
app.set('view engine', 'ejs');

app.use('/uploads', uploadsRequestHandler);
app.use(express.static('./uploads'));
app.use(express.static('./public'));
app.get('/health', (req, res) => {
    res.status(200).send({ status: 'ok' });
});
app.use(routes);

app.use((req, res) => {
    res.status(404).send({
        status: 'error',
        message: 'Not found',
    });
});

app.use((error, req, res, next) => {
    console.error(error);
    res.status(error.httpStatus || 500).send({
        status: 'error',
        message: error.message,
    });
});

app.listen(PORT, () => {
    console.log(`Escuchando puerto http://localhost:${PORT} 🌠`);
});
