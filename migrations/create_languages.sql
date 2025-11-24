-- Create languages table
CREATE TABLE IF NOT EXISTS languages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    code VARCHAR(20) NOT NULL UNIQUE,
    extension VARCHAR(10) NOT NULL
);

-- Insert default languages
INSERT INTO languages (name, code, extension) VALUES
    ('Python', 'python', '.py'),
    ('JavaScript', 'javascript', '.js'),
    ('C++', 'cpp', '.cpp'),
    ('Java', 'java', '.java'),
    ('Go', 'go', '.go')
ON CONFLICT (code) DO NOTHING;

-- Create index on code for faster lookups
CREATE INDEX idx_languages_code ON languages(code);