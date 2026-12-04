import getConnection from './getConnection.js';

const migrateMessages = async () => {
    try {
        const connection = await getConnection();
        await connection.query(`
            CREATE TABLE IF NOT EXISTS messages (
                message_id SERIAL PRIMARY KEY,
                sender_id INT NOT NULL REFERENCES register(register_id) ON DELETE CASCADE,
                receiver_id INT NOT NULL REFERENCES register(register_id) ON DELETE CASCADE,
                message_text TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                read_at TIMESTAMP NULL
            )
        `);
        console.log('✓ Tabla messages creada correctamente');
        process.exit(0);
    } catch (err) {
        console.error('Error al crear tabla messages:', err);
        process.exit(1);
    }
};

migrateMessages();
