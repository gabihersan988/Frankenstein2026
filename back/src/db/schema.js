export const CREATE_TABLES_SQL = `
CREATE TABLE IF NOT EXISTS register (
    register_id SERIAL PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    register_password VARCHAR(100) NOT NULL,
    register_code VARCHAR(36),
    active BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    modified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS companies (
    company_id SERIAL PRIMARY KEY,
    company_name VARCHAR(100) UNIQUE,
    register_id INT NOT NULL REFERENCES register(register_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS profile (
    profile_id SERIAL PRIMARY KEY,
    profile_name VARCHAR(50) NOT NULL,
    profile_lastname VARCHAR(50) NOT NULL,
    profile_username VARCHAR(50),
    birthdate DATE,
    profile_role VARCHAR(20) CHECK (profile_role IN ('expert', 'company', 'student')),
    avatar VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    modified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    register_id INT NOT NULL UNIQUE REFERENCES register(register_id) ON DELETE CASCADE,
    company_id INT DEFAULT NULL,
    is_company_validated BOOLEAN DEFAULT false,
    validate BOOLEAN DEFAULT false
);

CREATE TABLE IF NOT EXISTS questions (
    question_id SERIAL PRIMARY KEY,
    question_title VARCHAR(255) NOT NULL,
    question_description TEXT NOT NULL,
    technology VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    modified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id INT NOT NULL REFERENCES register(register_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS events (
    event_id SERIAL PRIMARY KEY,
    event_title VARCHAR(100) NOT NULL,
    event_description TEXT NOT NULL,
    place VARCHAR(50) NOT NULL,
    event_url VARCHAR(255),
    event_photo VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    modified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    register_id INT NOT NULL REFERENCES register(register_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS projects (
    project_id SERIAL PRIMARY KEY,
    project_title VARCHAR(100) NOT NULL,
    project_description TEXT,
    project_photo VARCHAR(255),
    project_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    modified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    register_id INT REFERENCES register(register_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS responses (
    response_id SERIAL PRIMARY KEY,
    response_text TEXT NOT NULL,
    register_id INT REFERENCES register(register_id) ON DELETE CASCADE,
    question_id INT NOT NULL REFERENCES questions(question_id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(register_id, response_id)
);

CREATE TABLE IF NOT EXISTS votes (
    vote_response_id SERIAL PRIMARY KEY,
    vote_value SMALLINT NOT NULL,
    register_id INT NOT NULL REFERENCES register(register_id) ON DELETE CASCADE,
    response_id INT NOT NULL REFERENCES responses(response_id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS skills (
    idskill SERIAL PRIMARY KEY,
    skill VARCHAR(100) UNIQUE NOT NULL,
    description VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS expertskills (
    idskill INT NOT NULL REFERENCES skills(idskill) ON DELETE CASCADE,
    expertuserid INT NOT NULL REFERENCES register(register_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS messages (
    message_id SERIAL PRIMARY KEY,
    sender_id INT NOT NULL REFERENCES register(register_id) ON DELETE CASCADE,
    receiver_id INT NOT NULL REFERENCES register(register_id) ON DELETE CASCADE,
    message_text TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    read_at TIMESTAMP NULL
);

CREATE TABLE IF NOT EXISTS user_follows (
    follow_id SERIAL PRIMARY KEY,
    follower_id INT NOT NULL REFERENCES register(register_id) ON DELETE CASCADE,
    following_id INT NOT NULL REFERENCES register(register_id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    read_at TIMESTAMP NULL,
    CONSTRAINT unique_follow UNIQUE (follower_id, following_id)
);

CREATE TABLE IF NOT EXISTS project_likes (
    like_id SERIAL PRIMARY KEY,
    project_id INT NOT NULL REFERENCES projects(project_id) ON DELETE CASCADE,
    register_id INT NOT NULL REFERENCES register(register_id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_project_like UNIQUE (project_id, register_id)
);
`;
