/*
  # CHEICK HASSAN FOUNDATION Database Schema

  ## Overview
  Creates the core database structure for the Islamic humanitarian foundation website
  including projects, news articles, and testimonials with full multilingual support.

  ## New Tables
  
  ### 1. `projects`
  Stores information about foundation projects (mosques, schools, hospitals, etc.)
  - `id` (uuid, primary key) - Unique identifier
  - `title_en` (text) - Project title in English
  - `title_fr` (text) - Project title in French
  - `title_ar` (text) - Project title in Arabic
  - `description_en` (text) - Project description in English
  - `description_fr` (text) - Project description in French
  - `description_ar` (text) - Project description in Arabic
  - `category` (text) - Project type: mosque, school, hospital, emergency, water_food
  - `country` (text) - Country where project is located
  - `location` (text) - Specific location/city
  - `year_completed` (integer) - Year the project was completed
  - `beneficiaries` (integer) - Number of people impacted
  - `image_url` (text) - Main project image
  - `before_image_url` (text) - Before photo for impact visualization
  - `after_image_url` (text) - After photo for impact visualization
  - `status` (text) - Project status: completed, ongoing, planned
  - `featured` (boolean) - Whether to feature on homepage
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record update timestamp

  ### 2. `news`
  Stores news articles, press releases, and reports
  - `id` (uuid, primary key) - Unique identifier
  - `title_en` (text) - Article title in English
  - `title_fr` (text) - Article title in French
  - `title_ar` (text) - Article title in Arabic
  - `content_en` (text) - Full article content in English
  - `content_fr` (text) - Full article content in French
  - `content_ar` (text) - Full article content in Arabic
  - `excerpt_en` (text) - Short excerpt in English
  - `excerpt_fr` (text) - Short excerpt in French
  - `excerpt_ar` (text) - Short excerpt in Arabic
  - `image_url` (text) - Article featured image
  - `category` (text) - Article type: news, press_release, report
  - `published_date` (date) - Publication date
  - `featured` (boolean) - Whether to feature on homepage
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record update timestamp

  ### 3. `testimonials`
  Stores beneficiary and partner testimonials
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - First name of testimonial author
  - `country` (text) - Country of origin
  - `content_en` (text) - Testimonial content in English
  - `content_fr` (text) - Testimonial content in French
  - `content_ar` (text) - Testimonial content in Arabic
  - `project_id` (uuid) - Reference to related project
  - `video_url` (text) - Optional video testimonial URL
  - `image_url` (text) - Photo of testimonial author
  - `featured` (boolean) - Whether to feature on homepage
  - `created_at` (timestamptz) - Record creation timestamp

  ## Security
  - Enable Row Level Security (RLS) on all tables
  - Public read access for all tables (public-facing website content)
  - Authenticated write access only (for admin panel)

  ## Notes
  - All text content is stored in three languages for full trilingual support
  - Timestamps use timestamptz for proper timezone handling
  - Foreign key relationship between testimonials and projects
*/

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en text NOT NULL,
  title_fr text NOT NULL,
  title_ar text NOT NULL,
  description_en text NOT NULL,
  description_fr text NOT NULL,
  description_ar text NOT NULL,
  category text NOT NULL CHECK (category IN ('mosque', 'school', 'hospital', 'emergency', 'water_food')),
  country text NOT NULL,
  location text NOT NULL,
  year_completed integer,
  beneficiaries integer DEFAULT 0,
  image_url text,
  before_image_url text,
  after_image_url text,
  status text NOT NULL DEFAULT 'completed' CHECK (status IN ('completed', 'ongoing', 'planned')),
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create news table
CREATE TABLE IF NOT EXISTS news (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en text NOT NULL,
  title_fr text NOT NULL,
  title_ar text NOT NULL,
  content_en text NOT NULL,
  content_fr text NOT NULL,
  content_ar text NOT NULL,
  excerpt_en text NOT NULL,
  excerpt_fr text NOT NULL,
  excerpt_ar text NOT NULL,
  image_url text,
  category text NOT NULL DEFAULT 'news' CHECK (category IN ('news', 'press_release', 'report')),
  published_date date DEFAULT CURRENT_DATE,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  country text NOT NULL,
  content_en text NOT NULL,
  content_fr text NOT NULL,
  content_ar text NOT NULL,
  project_id uuid REFERENCES projects(id) ON DELETE SET NULL,
  video_url text,
  image_url text,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Public can view all projects"
  ON projects FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can view all news"
  ON news FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can view all testimonials"
  ON testimonials FOR SELECT
  TO anon
  USING (true);

-- Create policies for authenticated write access
CREATE POLICY "Authenticated users can insert projects"
  ON projects FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update projects"
  ON projects FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete projects"
  ON projects FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert news"
  ON news FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update news"
  ON news FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete news"
  ON news FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert testimonials"
  ON testimonials FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update testimonials"
  ON testimonials FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete testimonials"
  ON testimonials FOR DELETE
  TO authenticated
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_country ON projects(country);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(featured);
CREATE INDEX IF NOT EXISTS idx_news_category ON news(category);
CREATE INDEX IF NOT EXISTS idx_news_published_date ON news(published_date DESC);
CREATE INDEX IF NOT EXISTS idx_news_featured ON news(featured);
CREATE INDEX IF NOT EXISTS idx_testimonials_featured ON testimonials(featured);
CREATE INDEX IF NOT EXISTS idx_testimonials_project_id ON testimonials(project_id);