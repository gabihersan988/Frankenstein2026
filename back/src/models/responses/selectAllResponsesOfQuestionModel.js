import getConnection from '../../db/getConnection.js';

const selectAllResponsesOfQuestionIdModel = async (question_id) => {
    const connection = await getConnection();

    const [responses] = await connection.query(
        `SELECT 
            r.response_id,
            r.response_text,
            r.register_id,
            r.question_id,
            SPLIT_PART(reg.email, '@', 1) AS "usernameOfRegister",
            p.profile_name,
            p.profile_lastname,
            p.profile_username,
            p.avatar,
            AVG(COALESCE(v.vote_value, 0)) AS votes,
            r.created_at
        FROM responses r 
        LEFT JOIN register reg ON r.register_id = reg.register_id
        LEFT JOIN profile p ON r.register_id = p.register_id
        LEFT JOIN votes v ON r.response_id = v.response_id  
        WHERE r.question_id = ?
        GROUP BY r.response_id, reg.email, p.profile_name, p.profile_lastname, p.profile_username, p.avatar
        ORDER BY r.created_at DESC;
    `,
        [question_id]
    );
    for (const response of responses) {
        response.votes = Number(response.votes);
    }

    return responses;
};

export default selectAllResponsesOfQuestionIdModel;
