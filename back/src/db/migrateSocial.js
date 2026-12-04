import getConnection from './getConnection.js';

const migrateSocial = async () => {
    let connection;
    try {
        connection = await getConnection();
        console.log('Creando tablas sociales si no existen...');

        await connection.query(`
            CREATE TABLE IF NOT EXISTS user_follows (
                follow_id SERIAL PRIMARY KEY,
                follower_id INT NOT NULL REFERENCES register(register_id) ON DELETE CASCADE,
                following_id INT NOT NULL REFERENCES register(register_id) ON DELETE CASCADE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                read_at TIMESTAMP NULL,
                CONSTRAINT unique_follow UNIQUE (follower_id, following_id)
            )
        `);
        console.log('✓ Tabla user_follows lista');

        await connection.query(`
            CREATE TABLE IF NOT EXISTS project_likes (
                like_id SERIAL PRIMARY KEY,
                project_id INT NOT NULL REFERENCES projects(project_id) ON DELETE CASCADE,
                register_id INT NOT NULL REFERENCES register(register_id) ON DELETE CASCADE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                CONSTRAINT unique_project_like UNIQUE (project_id, register_id)
            )
        `);
        console.log('✓ Tabla project_likes lista');

        console.log('Migración completada con éxito.');
    } catch (error) {
        console.error('Error durante la migración:', error);
    } finally {
        if (connection) connection.release();
        process.exit(0);
    }
};

migrateSocial();
