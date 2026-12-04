import getConnection from '../../db/getConnection.js';

const selectAllQuestionsModel = async (
    question_title = '',
    technology = '',
    keyword = '',
    user_id,
    limit,
    offset
) => {
    const connection = await getConnection();

    const [questions] = await connection.query(
        `
             SELECT 
                questions.question_id,
                questions.question_title,
                questions.question_description,
                questions.technology, 
                questions.user_id,
                (questions.user_id = ?) AS owner,
                register.email,
                SPLIT_PART(register.email, '@', 1) AS "usernameOfRegister",
                profile.profile_name,
                profile.profile_lastname,
                profile.profile_username,
                profile.avatar,
                questions.created_at
            FROM questions 
            INNER JOIN register ON questions.user_id = register.register_id  
            LEFT JOIN profile ON questions.user_id = profile.register_id
            WHERE questions.question_title ILIKE ? AND COALESCE(questions.technology, '') ILIKE ? AND questions.question_description ILIKE ?
            ORDER BY questions.created_at DESC
            LIMIT ? OFFSET ?
        `,
        [
            user_id || 0,
            `%${question_title}%`,
            `%${technology}%`,
            `%${keyword}%`,
            limit,
            offset,
        ]
    );

    for (const question of questions) {
        question.owner = Boolean(question.owner);
    }

    return questions;
};

export { selectAllQuestionsModel };
