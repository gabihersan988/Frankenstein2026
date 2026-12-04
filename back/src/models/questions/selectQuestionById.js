import getConnection from '../../db/getConnection.js';
import { generateError } from '../../helpers/generateError.js';

// select question by id
const selectQuestionById = async (id) => {
    const connection = await getConnection();

    const [result] = await connection.query(
        `SELECT 
          q.question_id,
          q.question_title,
          q.question_description,
          q.technology,
          q.created_at,
          q.modified_at,
          q.user_id,
          SPLIT_PART(reg.email, '@', 1) AS "usernameOfRegister",
          p.profile_name,
          p.profile_lastname,
          p.profile_username,
          p.avatar,
          r.response_id,
          r.response_text,
          v.vote_response_id,
          v.vote_value    
        FROM questions q
        INNER JOIN register reg ON q.user_id = reg.register_id
        LEFT JOIN profile p ON q.user_id = p.register_id
        LEFT JOIN responses r ON r.question_id = q.question_id
        LEFT JOIN votes v ON v.response_id = r.response_id
        WHERE q.question_id = ?;
         `,
        [id]
    );

    if (result.length === 0) {
        throw generateError(`Question con id: ${id} no encontrada`, 404);
    }

    result[0].response_id = Boolean(result[0].response_id);

    return result[0];
};

export default selectQuestionById;
