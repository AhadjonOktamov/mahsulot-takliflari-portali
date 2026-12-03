CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    role TEXT CHECK(role IN ('user', 'admin')) DEFAULT 'user'
);

CREATE TABLE IF NOT EXISTS ideas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    status TEXT DEFAULT 'Ko''rib chiqilmoqda',
    release_version TEXT DEFAULT NULL,
    merged_into_id INTEGER DEFAULT NULL
);

CREATE TABLE IF NOT EXISTS votes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    idea_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    UNIQUE(idea_id, user_id),
    FOREIGN KEY (idea_id) REFERENCES ideas(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Namoyish ssenariysi uchun boshlang'ich ma'lumotlar
INSERT OR IGNORE INTO users (id, full_name, role) VALUES
(1, 'Alisher', 'user'),
(2, 'Madina', 'user'),
(3, 'Sardor', 'user'),
(4, 'Dilshod', 'user'),
(5, 'Jamoa Admini', 'admin');

INSERT OR IGNORE INTO ideas (id, title, description, status) VALUES
(1, 'Qorong''i rejim (Dark Mode) qo''shish', 'Tungi vaqtda ko''zni charchatmaydigan qorong''i interfeys kerak.', 'Rejalashtirilgan'),
(2, 'Tungi tema / Qorong''i rejim interfeysi', 'Sozlamalarda qorong''i mavzuga o''tish tugmasi bo''lsin.', 'Ko''rib chiqilmoqda');

-- Madina (user_id = 2) ikkala taklifga ham ovoz bergan
INSERT OR IGNORE INTO votes (idea_id, user_id) VALUES
(1, 1), (1, 2), (1, 3),
(2, 2), (2, 4);