const normalizeIp = (ip) => {
    if (!ip) return 'unknown';
    return ip.startsWith('::ffff:') ? ip.slice(7) : ip;
};

/**
 * In-memory fixed-window rate limiter middleware (per client IP).
 * Note: Suitable for single-instance deployments; multi-instance scaling
 * would require a shared store (e.g., Redis).
 */
export const createRateLimiter = ({
    windowMs = 15 * 60 * 1000,
    max = 10,
    message = 'Demasiadas peticiones. Inténtalo de nuevo más tarde.',
    keyPrefix = 'rl',
} = {}) => {
    const store = new Map();

    const cleanupInterval = setInterval(() => {
        const now = Date.now();
        for (const [key, entry] of store.entries()) {
            if (entry.resetAt <= now) {
                store.delete(key);
            }
        }
    }, Math.min(windowMs, 60 * 1000));
    cleanupInterval.unref();

    return (req, res, next) => {
        const now = Date.now();
        const clientIp = normalizeIp(req.ip || req.socket?.remoteAddress);
        const key = `${keyPrefix}:${clientIp}`;

        let entry = store.get(key);
        if (!entry || entry.resetAt <= now) {
            entry = { count: 1, resetAt: now + windowMs };
            store.set(key, entry);
        } else {
            entry.count += 1;
        }

        const remaining = Math.max(0, max - entry.count);
        const resetSeconds = Math.ceil(entry.resetAt / 1000);

        res.setHeader('X-RateLimit-Limit', String(max));
        res.setHeader('X-RateLimit-Remaining', String(remaining));
        res.setHeader('X-RateLimit-Reset', String(resetSeconds));

        if (entry.count > max) {
            const retryAfter = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
            res.setHeader('Retry-After', String(retryAfter));
            return res.status(429).send({
                status: 'error',
                message,
            });
        }

        return next();
    };
};

const WINDOW_15_MIN = 15 * 60 * 1000;

export const loginLimiter = createRateLimiter({
    windowMs: WINDOW_15_MIN,
    max: Number(process.env.RATE_LIMIT_LOGIN_MAX) || 10,
    keyPrefix: 'login',
    message: 'Demasiados intentos de inicio de sesión. Espera unos minutos antes de volver a intentarlo.',
});

export const registerLimiter = createRateLimiter({
    windowMs: WINDOW_15_MIN,
    max: Number(process.env.RATE_LIMIT_REGISTER_MAX) || 5,
    keyPrefix: 'register',
    message: 'Demasiados intentos de registro desde esta IP. Espera unos minutos antes de volver a intentarlo.',
});

export const forgotPasswordLimiter = createRateLimiter({
    windowMs: WINDOW_15_MIN,
    max: Number(process.env.RATE_LIMIT_FORGOT_MAX) || 5,
    keyPrefix: 'forgot-password',
    message: 'Demasiadas solicitudes de recuperación de contraseña. Espera unos minutos antes de volver a intentarlo.',
});

export const resetPasswordLimiter = createRateLimiter({
    windowMs: WINDOW_15_MIN,
    max: Number(process.env.RATE_LIMIT_RESET_MAX) || 10,
    keyPrefix: 'reset-password',
    message: 'Demasiados intentos de restablecimiento de contraseña. Espera unos minutos antes de volver a intentarlo.',
});

export const validateAccountLimiter = createRateLimiter({
    windowMs: WINDOW_15_MIN,
    max: Number(process.env.RATE_LIMIT_VALIDATE_MAX) || 15,
    keyPrefix: 'validate-account',
    message: 'Demasiadas solicitudes de validación de cuenta. Espera unos minutos antes de volver a intentarlo.',
});
