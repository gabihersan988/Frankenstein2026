import { profileSchema } from '../../schemas/profileSchema .js';
import { zodErrorMap } from '../../helpers/zodError.js';
import { saveImageUpload } from '../../helpers/saveImageUpload.js';
import { insertProfileByModel } from '../../models/profile/insertProfileByModel.js';

import { getProfileByIdModel } from '../../models/profile/getProfileByIdModel.js';
import { validateProfileRole } from '../../models/profile/insertProfileByModel.js';
// import newCompanyController from '../company/newCompanyController.js';
// import { generateError } from '../../helpers/generateError.js';
const profileInsertController = async (req, res, next) => {
    const { success, data: profile, error } = profileSchema.safeParse(req.body);
    if (!success) {
        const errors = zodErrorMap(error.issues);
        return res.status(400).send({ error: errors });
    }

    try {
        let imageFileName;
        if (req.files && req.files.avatar) {
            imageFileName = await saveImageUpload(req.files.avatar, { width: 300 });
        }

        const {
            profile_name,
            profile_lastname,
            profile_username,
            birthdate,
            profile_role,
            company_name,
        } = profile;

        const profileExists = await getProfileByIdModel(req.userId);

        if (profileExists) {
            return res.status(400).send({
                httpStatus: '400',
                code: 'PROFILE_ALREADY_EXISTS',
                message: 'Ya existe un perfil asociado a este registro',
            });
        }
        console.log('profile_role: ' + profile_role);
        const msgCompany = await validateProfileRole(
            profile_role,
            company_name,
            req.userId
        );
        const profile_id = await insertProfileByModel(
            imageFileName,
            profile_name,
            profile_lastname,
            profile_username,
            birthdate,
            profile_role,
            company_name,
            req.userId
        );

        res.send({
            httpStatus: '201',
            code: 'PROFILE_CREATED',

            data: {
                profile_id,
            },

            // message: msgCompany,
        });
    } catch (error) {
        next(error);
    }
};

export { profileInsertController };
