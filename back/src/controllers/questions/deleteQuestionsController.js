import selectQuestionById from '../../models/questions/selectQuestionById.js';
import deleteQuestionsModel from '../../models/questions/deleteQuestionsModel.js';

const deleteQuestionsController = async (req, res, next) => {
    try {
        const { question_id } = req.params;

        const questions = await selectQuestionById(question_id);

        if (!questions) {
            throw {
                httpStatus: 404,
                code: 'RESOURCE_NOT_FOUND',
                message: `Question con id: ${question_id} no encontrada`,
            };
        }

        if (Number(questions.user_id) !== Number(req.userId)) {
            throw {
                httpStatus: 403,
                code: 'FORBIDDEN',
                message: 'No tienes permiso para eliminar esta pregunta',
            };
        }

        if (questions.response_id) {
            throw {
                httpStatus: 400,
                code: 'NOT_VALID_DELETE_RESPONSE',
                message: 'La pregunta tiene respuestas',
            };
        }

        await deleteQuestionsModel(question_id);
        res.status(200).send({
            status: 'ok',
            message: 'pregunta eliminada',
        });
    } catch (err) {
        next(err);
    }
};

export default deleteQuestionsController;
