import { selectLoginByEmailModel } from '../models/users/selectLoginByEmailModel.js';

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

let cachedDemoEmail = null;
let cachedDemoUserId = null;

export const getDemoAccountEmail = () =>
    (process.env.DEMO_ACCOUNT_EMAIL || '').trim().toLowerCase();

export const isDemoPublicAccessEnabled = () =>
    process.env.DEMO_PUBLIC_ACCESS === 'true' && Boolean(getDemoAccountEmail());

export const isDemoReadOnlyModeEnabled = () =>
    process.env.DEMO_READONLY_MODE === 'true' && Boolean(getDemoAccountEmail());

/**
 * Resolves and caches the `register_id` of the configured demo account.
 */
export const isDemoAccountUserId = async (userId) => {
    if (!isDemoReadOnlyModeEnabled() || !userId) {
        return false;
    }

    const demoEmail = getDemoAccountEmail();
    if (cachedDemoEmail === demoEmail && cachedDemoUserId !== null) {
        return Number(userId) === Number(cachedDemoUserId);
    }

    try {
        const [demoUser] = await selectLoginByEmailModel(demoEmail);
        if (demoUser?.register_id) {
            cachedDemoEmail = demoEmail;
            cachedDemoUserId = demoUser.register_id;
            return Number(userId) === Number(cachedDemoUserId);
        }
    } catch {
        return false;
    }

    return false;
};

/**
 * Returns true if the request is a state-changing or admin operation
 * that must be blocked for read-only demo sessions.
 */
export const isBlockedDemoWriteRequest = (req) => {
    const method = (req.method || 'GET').toUpperCase();
    if (MUTATING_METHODS.has(method)) {
        return true;
    }
    const reqPath = `${req.baseUrl || ''}${req.path || ''}`;
    return reqPath.startsWith('/admin/');
};
