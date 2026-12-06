import jwt from 'jsonwebtoken';
import { generateError } from '../helpers/generateError.js';
import {
    isBlockedDemoWriteRequest,
    isDemoAccountUserId,
} from '../helpers/demoReadOnly.js';

const authUser = async (req, res, next) => {
    try {
        const { authorization } = req.headers;

        if (!authorization || authorization === 'null' || authorization === 'undefined') {
            throw generateError('Falta cabecera de autorización', 401);
        }
        // Comprobamos que el token sea correcto
        let token;
        try {
            token = jwt.verify(authorization, process.env.SECRET, {
                algorithms: ['HS256'],
            });
        } catch {
            throw generateError('token no válido', 401);
        }

        // Metemos la id del token en la request para usarla en el controlador
        req.userId = token.id;
        req.isDemoReadOnly =
            Boolean(token.demoReadOnly) || (await isDemoAccountUserId(token.id));

        if (req.isDemoReadOnly && isBlockedDemoWriteRequest(req)) {
            return res.status(403).send({
                status: 'error',
                code: 'DEMO_READ_ONLY',
                message:
                    'Modo demo de solo lectura: las acciones de creación, edición y borrado están deshabilitadas.',
            });
        }

        next();
    } catch (error) {
        next(error);
    }
};
export default authUser;
