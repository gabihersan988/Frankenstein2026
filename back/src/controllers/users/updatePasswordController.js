import 'dotenv/config';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import getConnection from '../../db/getConnection.js';
import selectUserByIdModel from '../../models/users/selectUserById.js';

const updatePasswordController = async (req, res, next) => {
    try {
        const connection = await getConnection();
        const { id, token } = req.params;

        if (!token) {
            return res.status(401).send({
                status: 'error',
                message: 'Token de recuperación requerido',
            });
        }

        const user = await selectUserByIdModel(id);
        if (!user) {
            return res.status(404).send({
                status: 'error',
                message: 'Usuario no encontrado',
            });
        }

        const secret = (process.env.SECRET || '') + user.register_password;
        let payload;
        try {
            payload = jwt.verify(token, secret);
        } catch {
            return res.status(401).send({
                status: 'error',
                message: 'Token de recuperación inválido o expirado',
            });
        }

        if (Number(payload.id) !== Number(id) || payload.email !== user.email) {
            return res.status(403).send({
                status: 'error',
                message: 'El token no corresponde a este usuario',
            });
        }

        const { password, password2 } = req.body;

        if (!password || password !== password2) {
            return res.status(400).send({
                status: 'error',
                message: 'Las contraseñas no coinciden',
            });
        }

        const saltRounds = 10;
        const hashedPassword = bcrypt.hashSync(password, saltRounds);

        await connection.query(
            `UPDATE register SET register_password = ? WHERE register_id = ?`,
            [hashedPassword, id]
        );

        res.send({
            status: 'ok',
            message: 'Contraseña actualizada con éxito',
        });
    } catch (err) {
        next(err);
    }
};

export default updatePasswordController;
