import { projectSchema } from '../../schemas/projectShema.js';
import updateProjectModel from '../../models/projects/updateProjectModel.js';
import { zodErrorMap } from '../../helpers/zodError.js';
import { saveImageUpload } from '../../helpers/saveImageUpload.js';
import selectUserByIdModel from '../../models/users/selectUserById.js';
import { getProjectById } from '../../models/projects/getProjectById.js';
import { generateError } from '../../helpers/generateError.js';
const updateProjectController = async (req, res, next) => {
    try {
        const { project_id } = req.params;

        const existingProject = await getProjectById(project_id);
        if (!existingProject) {
            throw generateError(
                `El proyecto con id ${project_id} no existe`,
                404
            );
        }
        if (Number(req.userId) !== Number(existingProject.register_id)) {
            throw generateError(
                'No tienes permiso para modificar este proyecto',
                403
            );
        }

        const {
            success,
            data: project,
            error,
        } = projectSchema.safeParse(req.body);
        if (!success) {
            const errors = zodErrorMap(error.issues);
            return res.status(400).send({ error: errors });
        }

        let imageFileName;
        if (req.files && req.files.project_photo) {
            imageFileName = await saveImageUpload(req.files.project_photo, { width: 500 });
        }
        const {
            project_title,
            project_description,
            project_photo,
            project_url,
        } = project;

        const updateProject = await updateProjectModel(
            project_title,
            project_description,
            imageFileName,
            project_url,
            project_id
        );
        //console.log('updateProject:', updateProject);
        //console.log('project:', project);
        //console.log('imageFileName:', imageFileName);
        //console.log('req.userId:', req.userId);

        //Busca el email del usuario desde BBDD
        let email = '';
        const users = await selectUserByIdModel(req.userId);
        if (users != null) {
            //console.log('email: ', users.email);
            email = users.email;
        }

        res.status(201).send({
            status: 'ok',
            message: 'update project in db',
            data: {
                project_title,
                project_description,
                project_photo,
                project_url,
                project_id,
                createdAt: new Date(),
                project_photo: imageFileName,
                userId: req.userId,
                register_id: req.userId,
                email: email,
            },
        });
    } catch (error) {
        next(error);
    }
};
export { updateProjectController };
