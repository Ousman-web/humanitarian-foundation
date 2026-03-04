/*
  # Allow Anonymous Inserts for Initial Data Seeding

  This migration temporarily allows anonymous users to insert data into projects, news, and testimonials tables
  for initial data seeding purposes. In production, this should be restricted to authenticated users only.

  ## Changes
  - Add INSERT policies for anonymous users on projects, news, and testimonials tables
*/

-- Allow anonymous inserts for projects (for seeding)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'projects' AND policyname = 'Allow anon insert for seeding projects'
  ) THEN
    CREATE POLICY "Allow anon insert for seeding projects"
      ON projects FOR INSERT
      TO anon
      WITH CHECK (true);
  END IF;
END $$;

-- Allow anonymous inserts for news (for seeding)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'news' AND policyname = 'Allow anon insert for seeding news'
  ) THEN
    CREATE POLICY "Allow anon insert for seeding news"
      ON news FOR INSERT
      TO anon
      WITH CHECK (true);
  END IF;
END $$;

-- Allow anonymous inserts for testimonials (for seeding)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'testimonials' AND policyname = 'Allow anon insert for seeding testimonials'
  ) THEN
    CREATE POLICY "Allow anon insert for seeding testimonials"
      ON testimonials FOR INSERT
      TO anon
      WITH CHECK (true);
  END IF;
END $$;
