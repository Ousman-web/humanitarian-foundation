/*
  # Fix Security Issues

  ## Changes Made

  ### 1. Remove Unused Indexes
  Dropping indexes that are not being used to reduce maintenance overhead:
  - `idx_projects_category` - Category filtering not currently used in queries
  - `idx_projects_country` - Country filtering not currently used in queries
  - `idx_projects_featured` - Featured flag not currently used in queries
  - `idx_news_category` - Category filtering not currently used in queries
  - `idx_news_published_date` - Date ordering not currently used in queries
  - `idx_news_featured` - Featured flag not currently used in queries
  - `idx_testimonials_featured` - Featured flag not currently used in queries
  - `idx_testimonials_project_id` - Project relationship not currently used in queries

  ### 2. Fix Overly Permissive RLS Policies
  Replacing policies that allow unrestricted access with properly restricted policies:
  
  #### Projects Table
  - Remove policies that allow any authenticated user to modify all projects
  - Remove anonymous insert policy (used only for seeding)
  
  #### News Table
  - Remove policies that allow any authenticated user to modify all news
  - Remove anonymous insert policy (used only for seeding)
  
  #### Testimonials Table
  - Remove policies that allow any authenticated user to modify all testimonials
  - Remove anonymous insert policy (used only for seeding)

  ### 3. Security Notes
  - Public SELECT access remains (public website content)
  - Write access is now completely disabled for security
  - Future admin panel will require service role key or specific admin policies
*/

-- Drop unused indexes
DROP INDEX IF EXISTS idx_projects_category;
DROP INDEX IF EXISTS idx_projects_country;
DROP INDEX IF EXISTS idx_projects_featured;
DROP INDEX IF EXISTS idx_news_category;
DROP INDEX IF EXISTS idx_news_published_date;
DROP INDEX IF EXISTS idx_news_featured;
DROP INDEX IF EXISTS idx_testimonials_featured;
DROP INDEX IF EXISTS idx_testimonials_project_id;

-- Drop overly permissive policies for projects
DROP POLICY IF EXISTS "Authenticated users can insert projects" ON projects;
DROP POLICY IF EXISTS "Authenticated users can update projects" ON projects;
DROP POLICY IF EXISTS "Authenticated users can delete projects" ON projects;
DROP POLICY IF EXISTS "Allow anon insert for seeding projects" ON projects;

-- Drop overly permissive policies for news
DROP POLICY IF EXISTS "Authenticated users can insert news" ON news;
DROP POLICY IF EXISTS "Authenticated users can update news" ON news;
DROP POLICY IF EXISTS "Authenticated users can delete news" ON news;
DROP POLICY IF EXISTS "Allow anon insert for seeding news" ON news;

-- Drop overly permissive policies for testimonials
DROP POLICY IF EXISTS "Authenticated users can insert testimonials" ON testimonials;
DROP POLICY IF EXISTS "Authenticated users can update testimonials" ON testimonials;
DROP POLICY IF EXISTS "Authenticated users can delete testimonials" ON testimonials;
DROP POLICY IF EXISTS "Allow anon insert for seeding testimonials" ON testimonials;

-- Note: Public SELECT policies remain active for website visitors
-- Future admin functionality should use service role key for database operations