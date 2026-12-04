-- Session 06 — PostgreSQL basics and SELECT

-- Setup: a small table of pieces (re-runnable)
DROP TABLE IF EXISTS pieces;

CREATE TABLE pieces (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title TEXT NOT NULL,
  composer TEXT NOT NULL,
  year INTEGER
);

INSERT INTO pieces (title, composer, year) VALUES
  ('Nocturne in E-flat', 'Chopin', 1832),
  ('Clair de lune', 'Debussy', 1905),
  ('Moonlight Sonata', 'Beethoven', 1801),
  ('Gymnopédie No. 1', 'Satie', 1888);

-- 1. Every column, every row
SELECT * FROM pieces;

-- 2. Only some columns
SELECT title, composer FROM pieces;

-- 3. A computed column with an alias
SELECT title, 2026 - year AS age FROM pieces;

-- Prisma equivalent (reading only):
-- SQL:    SELECT * FROM pieces;
-- Prisma: await prisma.piece.findMany();
--
-- SQL:    SELECT title, composer FROM pieces;
-- Prisma: await prisma.piece.findMany({ select: { title: true, composer: true } });
