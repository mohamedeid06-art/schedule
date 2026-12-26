-- The study group's page (3 taps on the course code, then a password).
-- Rows: 'auth' (salted hash of the password), 'content:NNN' (the questions, JSON
-- split into parts) and 'pdf:NNN' (the chapter 6 summary, base64 in parts).
-- They are loaded separately: this repository is public, so none of it is here.
CREATE TABLE IF NOT EXISTS vault (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
