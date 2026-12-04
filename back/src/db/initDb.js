import getConnection from './getConnection.js';
import { CREATE_TABLES_SQL } from './schema.js';

const createTables = async () => {
    try {
        const connection = await getConnection();

        console.log('Borrando tablas...');
        await connection.query(
            'DROP TABLE IF EXISTS project_likes, user_follows, messages, expertskills, skills, companies, votes, responses, projects, events, questions, profile, register CASCADE'
        );

        console.log('Creando tablas en PostgreSQL...');
        await connection.query(CREATE_TABLES_SQL);

        console.log('✓ Tablas creadas correctamente');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

createTables();
