import { selectProfileIdCompanyModel } from '../../models/profile/selectProfileIdCompanyModel.js';
import { updateCompanyActiveModel } from '../../models/profile/updateCompanyActiveModel.js';
import selectUserByIdModel from '../../models/users/selectUserById.js';
import { sendEmail } from '../../helpers/sendEmail.js';

const { PORTFRONT } = process.env;

const updateValidateCompanyController = async (req, res, next) => {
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
        await updateCompanyActiveModel(company);

        const subject = `${company_name} ya ha sido validada!`;
        const content = `
         <h1>¡Enhorabuena ${company_name} ya está en la red social Frankenstein!</h1>
         <p>Entra y comparte con toda la comunidad:
        <a href="${PORTFRONT}/">Comencemos</a></p>

        `;

        try {
            await sendEmail(email, subject, content);
        } catch (emailErr) {
            console.warn('Aviso: no se pudo enviar correo de validación de empresa:', emailErr.message);
        }
        return res.send('Empresa validada');
    } catch (error) {
        next(error);
    }
};

export { updateValidateCompanyController };
