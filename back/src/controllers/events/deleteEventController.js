import { generateError } from '../../helpers/generateError.js';
import selectEventByModel from '../../models/events/selectEventByModel.js';
import { getEventByIdModel } from '../../models/events/getEventByIdModel.js';
import { deleteEventByIdModel } from '../../models/events/deleteEventByIdmodel.js';

const deleteEventController = async (req, res, next) => {
    try {
        const { id } = req.params;
        await selectEventByModel(id);
        const event = await getEventByIdModel(id);
        if (Number(req.userId) !== Number(event.register_id)) {
            throw generateError(
                'Estas intentando borrar un evento que no es tuyo',
                403
            );
        }
        await deleteEventByIdModel(id);
        res.send({
            status: 'ok',
            message: `El evento con id ${id} fue borrado `,
        });
    } catch (error) {
        next(error);
    }
};
export { deleteEventController };
