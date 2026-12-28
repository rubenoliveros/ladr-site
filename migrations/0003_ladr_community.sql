-- Esquema base para la comunidad multi-banda de Los Amigos de Rubén (LADR).
-- Ejecutar con `wrangler d1 migrations apply ladr-community --remote` cuando se cree la base D1.

CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  summary TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS members (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  is_core INTEGER NOT NULL DEFAULT 0,
  title TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  joined_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS project_members (
  project_id TEXT NOT NULL,
  member_id TEXT NOT NULL,
  role TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (project_id, member_id),
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
  FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE
);

-- Semilla inicial de directores core (sin instrumentos asignados).
INSERT OR IGNORE INTO members (id, name, is_core, title, status) VALUES
  ('david', 'David', 1, 'Director', 'active'),
  ('maria', 'María', 1, 'Directora', 'active'),
  ('ruben', 'Rubén', 1, 'Director', 'active');
