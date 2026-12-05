import { profileSchema } from '../../schemas/profileSchema .js';
import { updateProfileModel } from '../../models/profile/updateProfileModel.js';
import selectProfileByModel from '../../models/profile/selectProfileByModel.js';
import { zodErrorMap } from '../../helpers/zodError.js';
import { saveImageUpload } from '../../helpers/saveImageUpload.js';

const updateProfileController = async (req, res, next) => {
    try {
        const {
            success,
            data: profile,
            error,
        } = profileSchema.safeParse(req.body);
        if (!success) {
            const errors = zodErrorMap(error.issues);
            return res.status(400).send({ error: errors });
        }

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

        let currentProfile = null;
        try {
            currentProfile = await selectProfileByModel(req.userId);
        } catch (err) {
            if (err?.httpStatus !== 404) {
                throw err;
            }
        }

        const currentRole = currentProfile?.profile_role || 'student';
        if (profile_role !== undefined && profile_role !== currentRole) {
            throw {
                httpStatus: 403,
                code: 'FORBIDDEN',
                message: 'No tienes permiso para modificar el rol del perfil',
            };
        }

        await updateProfileModel(
            profile_name,
            profile_lastname,
            profile_username,
            birthdate,
            imageFileName,
            currentRole,
            company_name,
            req.userId
        );

        const updatedProfile = await selectProfileByModel(req.userId);

        res.status(200).send({
            status: 'ok',
            message: 'Perfil actualizado con éxito',
            data: {
                profile: updatedProfile,
            },
        });
    } catch (error) {
        next(error);
    }
};
export { updateProfileController };

