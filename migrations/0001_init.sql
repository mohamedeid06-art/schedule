-- Course-team dashboard (admin.mecha30.com) — initial schema.

-- One row per editable thing shown on the student site.
-- collection: guides | quizzes | assignments | links | capsules | drive | announcements
CREATE TABLE items (
  collection TEXT NOT NULL,
  id         TEXT NOT NULL,
  course     TEXT,                 -- course code, NULL for announcements
  position   REAL NOT NULL DEFAULT 0,
  data       TEXT NOT NULL,        -- JSON object, exactly what the site reads
  deleted    INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL,     -- unix ms
  updated_by INTEGER,              -- members.id, NULL for the import from data.js
  PRIMARY KEY (collection, id)
);
CREATE INDEX items_course ON items (course, collection);

-- Every change, kept forever: who changed what, from where, before/after.
CREATE TABLE history (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  collection TEXT NOT NULL,        -- an items collection, or 'members'
  item_id    TEXT NOT NULL,
  course     TEXT,
  action     TEXT NOT NULL,        -- create | update | delete | restore | approve | decline | role | reset
  title      TEXT,                 -- human label of the item at the time
  before     TEXT,                 -- JSON or NULL
  after      TEXT,                 -- JSON or NULL
  member_id  INTEGER,
  member_name TEXT,
  device     TEXT,                 -- phone | laptop
  at         INTEGER NOT NULL
);
CREATE INDEX history_course_at ON history (course, at DESC);
CREATE INDEX history_item ON history (collection, item_id, at DESC);

CREATE TABLE members (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL UNIQUE COLLATE NOCASE,
  pass_hash  TEXT NOT NULL,
  pass_salt  TEXT NOT NULL,
  is_admin   INTEGER NOT NULL DEFAULT 0,
  disabled   INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);

-- A member's place on a course team. status: pending | active. role: editor | leader
CREATE TABLE memberships (
  member_id  INTEGER NOT NULL REFERENCES members(id),
  course     TEXT NOT NULL,
  role       TEXT NOT NULL DEFAULT 'editor',
  status     TEXT NOT NULL DEFAULT 'pending',
  requested_at INTEGER NOT NULL,
  decided_at INTEGER,
  decided_by INTEGER,
  PRIMARY KEY (member_id, course)
);
CREATE INDEX memberships_course ON memberships (course, status);

CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY,
  member_id  INTEGER NOT NULL REFERENCES members(id),
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  device     TEXT
);
CREATE INDEX sessions_member ON sessions (member_id);

-- Password-reset links an admin makes and sends by hand.
CREATE TABLE resets (
  token_hash TEXT PRIMARY KEY,
  member_id  INTEGER NOT NULL REFERENCES members(id),
  created_by INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  used       INTEGER NOT NULL DEFAULT 0
);

-- Failed logins, to slow down password guessing.
CREATE TABLE attempts (
  key        TEXT PRIMARY KEY,
  count      INTEGER NOT NULL,
  window_start INTEGER NOT NULL
);

CREATE TABLE meta (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
INSERT INTO meta (key, value) VALUES ('content_rev', '0');
