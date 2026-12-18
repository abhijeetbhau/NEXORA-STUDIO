-- ==============================================================================
-- NEXORA STUDIO: SUPABASE DATABASE INITIAL MIGRATION
-- Project: NEXORA STUDIO Portfolio & Management System
-- Date: 2026-10-16
-- ==============================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. PROJECTS TABLE
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN (
    'VIDEO', 'WEBSITE', 'WEBSITES', 'PHOTOGRAPHY', 'PRE-WEDDING', 'SHOOTS', 'EVENTS', 'BRANDING', 'OTHER'
  )),
  project_type TEXT NOT NULL CHECK (project_type IN (
    'personal', 'college', 'concept', 'internal', 'client', 'documentary', 'production'
  )),
  year TEXT NOT NULL,
  client_type TEXT DEFAULT '',
  description TEXT NOT NULL,
  services TEXT[] DEFAULT '{}',
  thumbnail TEXT NOT NULL,
  hero_image TEXT NOT NULL,
  video TEXT,
  poster TEXT,
  video_aspect_ratio TEXT DEFAULT '16/9',
  video_duration TEXT,
  video_resolution TEXT,
  video_fps TEXT,
  images TEXT[] DEFAULT '{}',
  gallery TEXT[] DEFAULT '{}',
  featured BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT true,
  project_status TEXT DEFAULT 'completed' CHECK (project_status IN ('completed', 'in-production', 'draft')),
  tech_stack TEXT[] DEFAULT '{}',
  live_demo_url TEXT,
  source_path TEXT,
  overview TEXT,
  brief TEXT,
  approach TEXT,
  process_steps JSONB DEFAULT '[]'::jsonb,
  deliverables TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 3. INDEXES FOR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_category ON public.projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_published ON public.projects(is_published);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON public.projects(featured);
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON public.projects(created_at DESC);

-- 4. CLIENT ENQUIRIES TABLE
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  company TEXT DEFAULT '',
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  service TEXT NOT NULL,
  budget TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'in_discussion', 'converted', 'archived')),
  admin_notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status ON public.enquiries(status);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON public.enquiries(created_at DESC);

-- 5. ROW LEVEL SECURITY (RLS) POLICIES

-- Enable RLS
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Projects: Public can only view published projects
DROP POLICY IF EXISTS "Public can view published projects" ON public.projects;
CREATE POLICY "Public can view published projects" 
  ON public.projects 
  FOR SELECT 
  USING (is_published = true);

-- Projects: Authenticated admins can view all projects (including drafts)
DROP POLICY IF EXISTS "Admins can view all projects" ON public.projects;
CREATE POLICY "Admins can view all projects" 
  ON public.projects 
  FOR SELECT 
  TO authenticated 
  USING (true);

-- Projects: Authenticated admins can insert new projects
DROP POLICY IF EXISTS "Admins can insert projects" ON public.projects;
CREATE POLICY "Admins can insert projects" 
  ON public.projects 
  FOR INSERT 
  TO authenticated 
  WITH CHECK (true);

-- Projects: Authenticated admins can update projects
DROP POLICY IF EXISTS "Admins can update projects" ON public.projects;
CREATE POLICY "Admins can update projects" 
  ON public.projects 
  FOR UPDATE 
  TO authenticated 
  USING (true) 
  WITH CHECK (true);

-- Projects: Authenticated admins can delete projects
DROP POLICY IF EXISTS "Admins can delete projects" ON public.projects;
CREATE POLICY "Admins can delete projects" 
  ON public.projects 
  FOR DELETE 
  TO authenticated 
  USING (true);

-- Enquiries: Anyone (public) can submit an enquiry from the contact form
DROP POLICY IF EXISTS "Public can submit enquiries" ON public.enquiries;
CREATE POLICY "Public can submit enquiries" 
  ON public.enquiries 
  FOR INSERT 
  TO anon, authenticated 
  WITH CHECK (true);

-- Enquiries: Only authenticated admins can read enquiries (NEVER public)
DROP POLICY IF EXISTS "Admins can view enquiries" ON public.enquiries;
CREATE POLICY "Admins can view enquiries" 
  ON public.enquiries 
  FOR SELECT 
  TO authenticated 
  USING (true);

-- Enquiries: Only authenticated admins can update enquiry status
DROP POLICY IF EXISTS "Admins can update enquiries" ON public.enquiries;
CREATE POLICY "Admins can update enquiries" 
  ON public.enquiries 
  FOR UPDATE 
  TO authenticated 
  USING (true) 
  WITH CHECK (true);

-- Enquiries: Only authenticated admins can delete enquiries
DROP POLICY IF EXISTS "Admins can delete enquiries" ON public.enquiries;
CREATE POLICY "Admins can delete enquiries" 
  ON public.enquiries 
  FOR DELETE 
  TO authenticated 
  USING (true);

-- 6. STORAGE BUCKET CONFIGURATION (for media uploads)
-- Insert project-media bucket if not already present
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'project-media',
  'project-media',
  true,
  104857600, -- 100MB limit per file
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'image/avif', 'video/mp4', 'video/webm']
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 104857600;

-- Storage RLS: Anyone can view project media
DROP POLICY IF EXISTS "Public can view project media" ON storage.objects;
CREATE POLICY "Public can view project media" 
  ON storage.objects 
  FOR SELECT 
  USING (bucket_id = 'project-media');

-- Storage RLS: Authenticated admins can upload media
DROP POLICY IF EXISTS "Admins can upload project media" ON storage.objects;
CREATE POLICY "Admins can upload project media" 
  ON storage.objects 
  FOR INSERT 
  TO authenticated 
  WITH CHECK (bucket_id = 'project-media');

-- Storage RLS: Authenticated admins can update media
DROP POLICY IF EXISTS "Admins can update project media" ON storage.objects;
CREATE POLICY "Admins can update project media" 
  ON storage.objects 
  FOR UPDATE 
  TO authenticated 
  USING (bucket_id = 'project-media');

-- Storage RLS: Authenticated admins can delete media
DROP POLICY IF EXISTS "Admins can delete project media" ON storage.objects;
CREATE POLICY "Admins can delete project media" 
  ON storage.objects 
  FOR DELETE 
  TO authenticated 
  USING (bucket_id = 'project-media');

-- 7. AUTOMATIC updated_at TIMESTAMP TRIGGER
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_projects_updated_at ON public.projects;
CREATE TRIGGER trigger_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trigger_enquiries_updated_at ON public.enquiries;
CREATE TRIGGER trigger_enquiries_updated_at
  BEFORE UPDATE ON public.enquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();
