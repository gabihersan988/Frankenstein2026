import { eventSchema } from '../../schemas/eventSchema.js';
import { updateEventModel } from '../../models/events/updateEventModel.js';
import selectEventByModel from '../../models/events/selectEventByModel.js';
import { getEventByIdModel } from '../../models/events/getEventByIdModel.js';
import { zodErrorMap } from '../../helpers/zodError.js';
import { saveImageUpload } from '../../helpers/saveImageUpload.js';
const updateEventController = async (req, res, next) => {
    try {
        const { event_id } = req.params;

        await selectEventByModel(event_id);
        const existingEvent = await getEventByIdModel(event_id);

        if (Number(existingEvent.register_id) !== Number(req.userId)) {
            throw {
                httpStatus: 403,
                code: 'FORBIDDEN',
                message: 'No tienes permiso para actualizar este evento',
            };
        }

        const { success, data: event, error } = eventSchema.safeParse(req.body);
        if (!success) {
            const errors = zodErrorMap(error.issues);
            return res.status(400).send({ error: errors });
        }

        let imageFileName;
        if (req.files && req.files.event_photo) {
            imageFileName = await saveImageUpload(req.files.event_photo, { width: 500 });
        }
        const {
            event_title,
            event_description,
            place,
            event_photo,
            event_url,
        } = event;

        const updateEvent = await updateEventModel(
            event_title,
            event_description,
            place,
            imageFileName,
            event_url,
            event_id
        );

        res.status(201).send({
            status: 'ok',
            message: 'update event in db',
            data: {
                event: {
                    event_title,
                    event_description,
                    place,
                    event_photo,
                    event_url,
                    event_id,
                    createdAt: new Date(),
                },
            },
        });
    } catch (error) {
        next(error);
    }
};
export { updateEventController };
