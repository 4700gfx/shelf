-- 1. Accounts
CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  display_name  TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Books (shared by everyone)
CREATE TABLE books (
  id              SERIAL PRIMARY KEY,
  ol_key          TEXT NOT NULL UNIQUE,
  title           TEXT NOT NULL,
  author          TEXT,
  cover_id        INTEGER,
  page_count      INTEGER,
  first_published INTEGER
);

-- 3. Which user has which book, and its status
CREATE TABLE shelf_items (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  book_id     INTEGER NOT NULL REFERENCES books(id),
  status      TEXT NOT NULL CHECK (status IN ('want_to_read','reading','finished','did_not_finish')),
  added_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  started_at  TIMESTAMPTZ,
  finished_at TIMESTAMPTZ,
  UNIQUE (user_id, book_id)
);

-- 4. Each sitting of reading
CREATE TABLE reading_sessions (
  id            SERIAL PRIMARY KEY,
  shelf_item_id INTEGER NOT NULL REFERENCES shelf_items(id) ON DELETE CASCADE,
  read_on       DATE NOT NULL DEFAULT CURRENT_DATE,
  start_page    INTEGER NOT NULL CHECK (start_page >= 0),
  end_page      INTEGER NOT NULL,
  minutes       INTEGER CHECK (minutes > 0),
  note          TEXT,
  CHECK (end_page > start_page)
);

-- 5. One review per book on a shelf
CREATE TABLE reviews (
  id            SERIAL PRIMARY KEY,
  shelf_item_id INTEGER NOT NULL UNIQUE REFERENCES shelf_items(id) ON DELETE CASCADE,
  rating        INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  body          TEXT,
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Speed-ups for common searches
CREATE INDEX ON shelf_items (user_id, status);
CREATE INDEX ON reading_sessions (shelf_item_id, read_on);