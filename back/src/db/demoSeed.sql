WITH ins_users AS (
    INSERT INTO register (email, register_password, active) VALUES
        ('demo@frankenstein.dev', $1, true),
        ('elena.vance@frankenstein.dev', $1, true),
        ('marcos.soler@frankenstein.dev', $1, true),
        ('talento@novatech-demo.dev', $1, true)
    RETURNING register_id, email
),
u_demo AS (SELECT register_id FROM ins_users WHERE email = 'demo@frankenstein.dev'),
u_elena AS (SELECT register_id FROM ins_users WHERE email = 'elena.vance@frankenstein.dev'),
u_marcos AS (SELECT register_id FROM ins_users WHERE email = 'marcos.soler@frankenstein.dev'),
u_company AS (SELECT register_id FROM ins_users WHERE email = 'talento@novatech-demo.dev'),
ins_company AS (
    INSERT INTO companies (company_name, register_id)
    SELECT 'NovaTech Demo Lab', register_id FROM u_company
    RETURNING company_id
),
ins_profiles AS (
    INSERT INTO profile (profile_name, profile_lastname, profile_username, profile_role, avatar, register_id, is_company_validated)
    SELECT 'Sofía', 'Demo', 'sofiademo', 'student', $2, register_id, false FROM u_demo
    UNION ALL
    SELECT 'Elena', 'Vance', 'elenavance', 'expert', $3, register_id, false FROM u_elena
    UNION ALL
    SELECT 'Marcos', 'Soler', 'marcossoler', 'expert', $4, register_id, false FROM u_marcos
    UNION ALL
    SELECT 'NovaTech', 'Lab', 'novatechdemo', 'company', $5, register_id, true FROM u_company
    RETURNING profile_id
),
ins_skills AS (
    INSERT INTO skills (skill, description) VALUES
        ('React', 'Interfaces modernas con React y Vite'),
        ('Node.js', 'APIs REST con Express y Node 22'),
        ('PostgreSQL', 'Modelado relacional y consultas SQL'),
        ('Docker', 'Contenedores y despliegue con Compose'),
        ('Seguridad Web', 'JWT, CORS, rate limiting y validación')
    RETURNING idskill, skill
),
ins_expertskills AS (
    INSERT INTO expertskills (idskill, expertuserid)
    SELECT s.idskill, u.register_id FROM ins_skills s, u_elena u WHERE s.skill IN ('React', 'Node.js', 'PostgreSQL')
    UNION ALL
    SELECT s.idskill, u.register_id FROM ins_skills s, u_marcos u WHERE s.skill IN ('PostgreSQL', 'Docker', 'Seguridad Web')
    RETURNING idskill
),
ins_projects AS (
    INSERT INTO projects (project_title, project_description, project_photo, project_url, register_id)
    SELECT 'Frankenstein Monitor', 'Panel ligero para visualizar métricas de APIs Node.js y PostgreSQL en tiempo real.', $6, 'https://github.com/gabihersan988/Frankenstein2026', register_id FROM u_elena
    UNION ALL
    SELECT 'ShieldGate Proxy', 'Plantilla de reverse proxy con Caddy, cabeceras de seguridad y rate limiting.', $7, NULL, register_id FROM u_marcos
    UNION ALL
    SELECT 'Reto Full-Stack NovaTech', 'Proyecto colaborativo abierto para estudiantes y expertos en desarrollo web.', $8, NULL, register_id FROM u_company
    RETURNING project_id, project_title
),
p1 AS (SELECT project_id FROM ins_projects WHERE project_title = 'Frankenstein Monitor'),
p2 AS (SELECT project_id FROM ins_projects WHERE project_title = 'ShieldGate Proxy'),
p3 AS (SELECT project_id FROM ins_projects WHERE project_title = 'Reto Full-Stack NovaTech'),
ins_project_likes AS (
    INSERT INTO project_likes (project_id, register_id)
    SELECT p1.project_id, u_demo.register_id FROM p1, u_demo
    UNION ALL SELECT p1.project_id, u_marcos.register_id FROM p1, u_marcos
    UNION ALL SELECT p2.project_id, u_demo.register_id FROM p2, u_demo
    UNION ALL SELECT p2.project_id, u_elena.register_id FROM p2, u_elena
    UNION ALL SELECT p3.project_id, u_demo.register_id FROM p3, u_demo
    RETURNING like_id
),
ins_questions AS (
    INSERT INTO questions (question_title, question_description, technology, user_id)
    SELECT '¿Cómo configurar trust proxy detrás de Caddy y Nginx?', 'Estoy desplegando Express detrás de un reverse proxy y quiero que req.ip conserve la IP real del cliente.', 'Express / Caddy', register_id FROM u_demo
    UNION ALL
    SELECT '¿Qué índices conviene añadir en PostgreSQL para búsquedas frecuentes?', 'En tablas de preguntas y comunidad con filtros por texto y rol, ¿qué índices recomendáis?', 'PostgreSQL', register_id FROM u_elena
    RETURNING question_id, question_title
),
q1 AS (SELECT question_id FROM ins_questions WHERE question_title LIKE '¿Cómo configurar trust proxy%'),
q2 AS (SELECT question_id FROM ins_questions WHERE question_title LIKE '¿Qué índices conviene añadir%'),
ins_responses AS (
    INSERT INTO responses (response_text, register_id, question_id)
    SELECT 'Si Caddy reenvía directo al backend usa TRUST_PROXY=1; si pasa antes por Nginx usa 2.', u_marcos.register_id, q1.question_id FROM u_marcos, q1
    UNION ALL
    SELECT 'Empieza con índices B-Tree sobre claves foráneas y valora GIN con pg_trgm si crecen las búsquedas parciales.', u_marcos.register_id, q2.question_id FROM u_marcos, q2
    RETURNING response_id, question_id
),
r1 AS (SELECT r.response_id FROM ins_responses r JOIN q1 ON r.question_id = q1.question_id),
r2 AS (SELECT r.response_id FROM ins_responses r JOIN q2 ON r.question_id = q2.question_id),
ins_votes AS (
    INSERT INTO votes (vote_value, register_id, response_id)
    SELECT 1, u_demo.register_id, r1.response_id FROM u_demo, r1
    UNION ALL SELECT 1, u_elena.register_id, r1.response_id FROM u_elena, r1
    UNION ALL SELECT 1, u_elena.register_id, r2.response_id FROM u_elena, r2
    RETURNING vote_response_id
),
ins_events AS (
    INSERT INTO events (event_title, event_description, place, event_url, event_photo, register_id)
    SELECT 'Workshop Docker & PostgreSQL 17', 'Sesión práctica sobre redes aisladas, healthchecks y backups reproducibles.', 'Madrid', NULL, $9, register_id FROM u_marcos
    UNION ALL
    SELECT 'Meetup Seguridad Web Full-Stack', 'Buenas prácticas de JWT, CORS, validación binaria de imágenes y rate limiting.', 'Online', NULL, $10, register_id FROM u_elena
    RETURNING event_id
),
ins_follows AS (
    INSERT INTO user_follows (follower_id, following_id)
    SELECT u_demo.register_id, u_elena.register_id FROM u_demo, u_elena
    UNION ALL SELECT u_elena.register_id, u_demo.register_id FROM u_elena, u_demo
    UNION ALL SELECT u_demo.register_id, u_marcos.register_id FROM u_demo, u_marcos
    RETURNING follow_id
)
INSERT INTO messages (sender_id, receiver_id, message_text)
SELECT u_elena.register_id, u_demo.register_id, '¡Bienvenida a la demo de Frankenstein 2.0! Puedes explorar proyectos, preguntas, eventos y temas Light/Dark.' FROM u_elena, u_demo
UNION ALL
SELECT u_marcos.register_id, u_demo.register_id, 'Si quieres probar los filtros de comunidad o crear una pregunta nueva, esta cuenta demo tiene permisos estándar listos.' FROM u_marcos, u_demo;
