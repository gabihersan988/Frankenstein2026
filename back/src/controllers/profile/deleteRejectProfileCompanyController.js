import { selectProfileIdCompanyModel } from '../../models/profile/selectProfileIdCompanyModel.js';
import { deleteProfileCompanyModel } from '../../models/profile/deleteProfileCompanyModel.js';
import selectUserByIdModel from '../../models/users/selectUserById.js';
import { sendEmail } from '../../helpers/sendEmail.js';

const { PORTFRONT } = process.env;

const deleteRejectProfileCompanyController = async (req, res, next) => {
    const { id } = req.params;

    try {
        const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
        const requester = await selectUserByIdModel(req.userId);
        if (!adminEmail || !requester || requester.email?.trim().toLowerCase() !== adminEmail) {
            return res.status(403).send({
                status: 'error',
                message: 'Acceso denegado: se requieren permisos de administrador',
            });
        }

        const [company] = await selectProfileIdCompanyModel(id);
        if (!company) {
            return res.status(404).send({
                status: 'error',
                message: 'Empresa no encontrada',
            });
        }

        const { email, company_name } = company;
        await deleteProfileCompanyModel(id);

        const subject = `${company_name} ha sido rechazada!`;
        const content = `
         <h1>¡${company_name} no podrá estar en Frankenstein!</h1>
         <p>Despues de nuestro porceso de validación su empresa ha sido rechazada para estar dentro de nuestra red solcial, lo lamentamos mucho pero nuestros procesos de admisión son muy rigurosos. Podrá hacer un perfil con otro rol. 
         <p>Entra y comparte con toda la comunidad:
        <a href="${PORTFRONT}/">Disfrute de nuestra web</a></p>

        `;

        try {
            await sendEmail(email, subject, content);
        } catch (emailErr) {
            console.warn('Aviso: no se pudo enviar correo de rechazo de empresa:', emailErr.message);
        }
        return res.send('Perfil Eliminado');
    } catch (error) {
        next(error);
    }
};

export { deleteRejectProfileCompanyController };
