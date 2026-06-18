-- ----------------------------------------------------
-- DATABASE SETUP: WEBSITE SETTINGS CMS FOUNDATION
-- ----------------------------------------------------
-- Run this script in your Supabase SQL Editor.

CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- Singleton constraint: Ensures only one row ever exists.
  singleton_key BOOLEAN DEFAULT TRUE UNIQUE CHECK (singleton_key = TRUE),

  -- Company Information
  company_name TEXT,
  company_tagline TEXT,

  -- Contact Information
  whatsapp_main TEXT,
  whatsapp_sales TEXT,
  email TEXT,
  phone TEXT,
  address TEXT,
  google_maps_embed TEXT,

  -- Hero Section
  hero_title TEXT,
  hero_subtitle TEXT,
  hero_cta_text TEXT,
  hero_background_url TEXT,

  -- Social Media
  instagram_url TEXT,
  facebook_url TEXT,
  youtube_url TEXT,
  tiktok_url TEXT,

  -- SEO Settings
  meta_title TEXT,
  meta_description TEXT,
  meta_keywords TEXT,
  
  -- Image Settings Preparation
  logo_url TEXT,
  favicon_url TEXT,
  og_image_url TEXT,

  -- Footer
  footer_copyright TEXT,
  operating_hours TEXT,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Allow public to read the settings
CREATE POLICY "Allow public read access to site_settings" 
  ON public.site_settings FOR SELECT 
  USING (true);

-- Allow authenticated admin to write/update settings
CREATE POLICY "Allow authenticated admin write access to site_settings" 
  ON public.site_settings FOR ALL 
  USING (auth.role() = 'authenticated');

-- Function to automatically update the `updated_at` column
CREATE OR REPLACE FUNCTION update_site_settings_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ LANGUAGE 'plpgsql';

-- Trigger for `updated_at`
DROP TRIGGER IF EXISTS update_site_settings_modtime ON public.site_settings;
CREATE TRIGGER update_site_settings_modtime
BEFORE UPDATE ON public.site_settings
FOR EACH ROW
EXECUTE FUNCTION update_site_settings_updated_at_column();

-- Insert default seed data
INSERT INTO public.site_settings (
  singleton_key,
  company_name,
  company_tagline,
  whatsapp_main,
  whatsapp_sales,
  email,
  phone,
  address,
  hero_title,
  hero_subtitle,
  hero_cta_text,
  footer_copyright,
  operating_hours,
  meta_title,
  meta_description,
  meta_keywords
) VALUES (
  TRUE,
  'Heavy Autotech',
  'Spesialis Solusi Alat Berat Terlengkap',
  '6281234567890',
  '6281234567890',
  'info@heavyautotech.com',
  '021-88889999',
  'Jl. Industri Alat Berat No.12, Kawasan Industri, Bekasi',
  'Solusi Cepat Alat Berat Macet. Mekanik Panggilan & Sparepart Tepercaya.',
  'Ekskavator, Bulldozer, Crane, hingga Dump Truck — kami tangani langsung di lokasi proyek dan tambang Anda.',
  'Hubungi Mekanik Darurat',
  '2026 HeavyAutotech. All rights reserved.',
  'Senin - Sabtu: 08.00 - 17.00 WIB | Darurat 24 Jam',
  'HeavyAutotech — Mekanik Panggilan & Sparepart Alat Berat',
  'Solusi cepat alat berat macet. Jasa mekanik panggilan ke lokasi proyek/tambang, toko sparepart suku cadang, dan blog edukasi untuk ekskavator, bulldozer, crane, dan dump truck.',
  'alat berat, mekanik panggilan, sparepart excavator, perbaikan bulldozer'
) ON CONFLICT (singleton_key) DO NOTHING;
