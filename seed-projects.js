import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '.env') });

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_ANON_KEY
);

const projects = [
  {
    title_en: 'Grand Mosque Complex - Conakry',
    title_fr: 'Grand Complexe Mosquée - Conakry',
    title_ar: 'مجمع المسجد الكبير - كوناكري',
    description_en: 'Construction of a magnificent mosque complex accommodating 5,000 worshippers with Islamic school and community center',
    description_fr: 'Construction d\'un magnifique complexe de mosquée accueillant 5 000 fidèles avec école islamique et centre communautaire',
    description_ar: 'بناء مجمع مسجد رائع يستوعب 5000 مصلي مع مدرسة إسلامية ومركز مجتمعي',
    category: 'mosque',
    country: 'Guinea',
    location: 'Conakry',
    year_completed: 2024,
    beneficiaries: 5000,
    image_url: 'https://images.pexels.com/photos/2291004/pexels-photo-2291004.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'completed',
    featured: true
  },
  {
    title_en: 'Islamic School - Kankan',
    title_fr: 'École Islamique - Kankan',
    title_ar: 'المدرسة الإسلامية - كانكان',
    description_en: 'Modern Islamic school with 15 classrooms serving 800 students with quality education combining religious and academic curriculum',
    description_fr: 'École islamique moderne avec 15 salles de classe accueillant 800 élèves avec une éducation de qualité combinant programmes religieux et académiques',
    description_ar: 'مدرسة إسلامية حديثة تضم 15 فصلًا دراسيًا تخدم 800 طالب مع تعليم عالي الجودة يجمع بين المنهج الديني والأكاديمي',
    category: 'school',
    country: 'Guinea',
    location: 'Kankan',
    year_completed: 2023,
    beneficiaries: 800,
    image_url: 'https://images.pexels.com/photos/8500544/pexels-photo-8500544.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'completed',
    featured: true
  },
  {
    title_en: 'Healthcare Center - Labé',
    title_fr: 'Centre de Santé - Labé',
    title_ar: 'مركز الرعاية الصحية - لابي',
    description_en: 'Complete medical facility with 30 beds, operating rooms, and maternity ward serving 15,000 patients annually',
    description_fr: 'Installation médicale complète avec 30 lits, salles d\'opération et maternité desservant 15 000 patients par an',
    description_ar: 'منشأة طبية كاملة تضم 30 سريرًا وغرف عمليات وجناح ولادة تخدم 15000 مريض سنويًا',
    category: 'hospital',
    country: 'Guinea',
    location: 'Labé',
    year_completed: 2022,
    beneficiaries: 15000,
    image_url: 'https://images.pexels.com/photos/236380/pexels-photo-236380.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'completed',
    featured: true
  },
  {
    title_en: 'Water Wells Project - Mali',
    title_fr: 'Projet de Forages d\'Eau - Mali',
    title_ar: 'مشروع آبار المياه - مالي',
    description_en: 'Construction of 25 water wells providing clean drinking water to 10,000 people in rural communities',
    description_fr: 'Construction de 25 forages d\'eau fournissant de l\'eau potable à 10 000 personnes dans les communautés rurales',
    description_ar: 'بناء 25 بئر ماء توفر مياه شرب نظيفة لـ 10,000 شخص في المجتمعات الريفية',
    category: 'water_food',
    country: 'Mali',
    location: 'Bamako Region',
    year_completed: 2023,
    beneficiaries: 10000,
    image_url: 'https://images.pexels.com/photos/6692069/pexels-photo-6692069.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'completed',
    featured: true
  },
  {
    title_en: 'Islamic Complex - Senegal',
    title_fr: 'Complexe Islamique - Sénégal',
    title_ar: 'المجمع الإسلامي - السنغال',
    description_en: 'Comprehensive Islamic complex including mosque, madrasa, and health clinic serving entire community',
    description_fr: 'Complexe islamique complet comprenant mosquée, madrasa et clinique de santé au service de toute la communauté',
    description_ar: 'مجمع إسلامي شامل يضم مسجداً ومدرسة ومركزاً صحياً يخدم المجتمع بأكمله',
    category: 'mosque',
    country: 'Senegal',
    location: 'Dakar',
    year_completed: 2021,
    beneficiaries: 8000,
    image_url: 'https://images.pexels.com/photos/3408353/pexels-photo-3408353.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'completed',
    featured: false
  },
  {
    title_en: 'Emergency Relief - Niger',
    title_fr: 'Aide d\'Urgence - Niger',
    title_ar: 'الإغاثة الطارئة - النيجر',
    description_en: 'Providing food, shelter, and medical aid to vulnerable families affected by crisis',
    description_fr: 'Fournir nourriture, abri et aide médicale aux familles vulnérables touchées par la crise',
    description_ar: 'توفير الغذاء والمأوى والمساعدة الطبية للأسر الضعيفة المتضررة من الأزمة',
    category: 'emergency',
    country: 'Niger',
    location: 'Niamey',
    year_completed: 2024,
    beneficiaries: 3000,
    image_url: 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'completed',
    featured: false
  }
];

async function seedProjects() {
  console.log('Seeding projects...');

  for (const project of projects) {
    const { error } = await supabase.from('projects').insert(project);
    if (error) {
      console.error('Error inserting project:', error.message);
    } else {
      console.log('✓ Inserted:', project.title_en);
    }
  }

  console.log('Done!');
}

seedProjects();
