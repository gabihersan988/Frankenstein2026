import selectResponseByIdModel from '../../models/responses/selectResponseByIdModel.js';
import deleteResponseModel from '../../models/responses/deleteResponsesModel.js';

const deleteResponseController = async (req, res, next) => {
    try {
        const { response_id } = req.params;

        const response = await selectResponseByIdModel(response_id);

        if (!response) {
            throw {
                httpStatus: 404,
                code: 'RESOURCE_NOT_FOUND',
                message: "El recurso requerido 'respuestas' no existe",
            };
        }

        if (Number(response.register_id) !== Number(req.userId)) {
            throw {
                httpStatus: 403,
                code: 'FORBIDDEN',
                message: 'No tienes permiso para eliminar esta respuesta',
            };
        }

        if (response.vote_response_id) {
            throw {
                httpStatus: 400,
                code: 'NOT_VALID_DELETE_RESPONSE',
                message: 'La respuesta tiene votos',
            };
        }

        await deleteResponseModel(response_id);
        res.status(200).send({
            status: 'ok',
            message: 'Respuesta eliminada',
        });
    } catch (err) {
        next(err);
    }
};

export default deleteResponseController;
