import jwt from 'jsonwebtoken';
import { selectLoginByEmailModel } from '../../models/users/selectLoginByEmailModel.js';
import {
    getDemoAccountEmail,
    isDemoPublicAccessEnabled,
} from '../../helpers/demoReadOnly.js';
import { generateError } from '../../helpers/generateError.js';

/**
 * Issues a read-only demo JWT without exposing demo credentials in the frontend.
 */
const demoLoginController = async (req, res, next) => {
    try {
        if (!isDemoPublicAccessEnabled()) {
            throw generateError('Acceso demo público no habilitado', 404);
        }

        const demoEmail = getDemoAccountEmail();
        const [demoUser] = await selectLoginByEmailModel(demoEmail);

        if (!demoUser || !demoUser.active) {
            throw generateError('Cuenta demo no disponible', 404);
        }

        const token = jwt.sign(
            {
                id: demoUser.register_id,
                demoReadOnly: true,
            },
            process.env.SECRET,
            {
                algorithm: 'HS256',
                expiresIn: process.env.JWT_EXPIRES_IN || '1d',
            }
        );

        res.send({
            status: 'ok',
            message: 'Sesión demo de solo lectura iniciada',
            data: token,
            isDemoReadOnly: true,
        });
    } catch (error) {
        next(error);
    }
};

export { demoLoginController };
