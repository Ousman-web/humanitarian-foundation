import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Project {
  id: string;
  title_en: string;
  title_fr: string;
  title_ar: string;
  description_en: string;
  description_fr: string;
  description_ar: string;
  category: 'mosque' | 'school' | 'hospital' | 'emergency' | 'water_food';
  country: string;
  location: string;
  year_completed?: number;
  beneficiaries: number;
  image_url?: string;
  before_image_url?: string;
  after_image_url?: string;
  status: 'completed' | 'ongoing' | 'planned';
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface News {
  id: string;
  title_en: string;
  title_fr: string;
  title_ar: string;
  content_en: string;
  content_fr: string;
  content_ar: string;
  excerpt_en: string;
  excerpt_fr: string;
  excerpt_ar: string;
  image_url?: string;
  category: 'news' | 'press_release' | 'report';
  published_date: string;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  content_en: string;
  content_fr: string;
  content_ar: string;
  project_id?: string;
  video_url?: string;
  image_url?: string;
  featured: boolean;
  created_at: string;
}
