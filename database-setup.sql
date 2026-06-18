-- ----------------------------------------------------
-- DATABASE SETUP FOR HEAVYAUTOTECH
-- ----------------------------------------------------
-- Jalankan query SQL ini di SQL Editor dashboard Supabase Anda.

-- 1. Membuat tabel products
CREATE TABLE IF NOT EXISTS public.products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Komatsu', 'CAT', 'Hitachi', 'Kobelco')),
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Mengaktifkan Row Level Security (RLS) pada tabel products
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- 3. Membuat policy SELECT agar produk bisa dibaca oleh publik (landing page)
CREATE POLICY "Allow public read access to products" ON public.products
  FOR SELECT USING (true);

-- 4. Membuat policy agar admin yang terautentikasi bisa melakukan all operations (insert, update, delete)
CREATE POLICY "Allow authenticated admin write access to products" ON public.products
  FOR ALL USING (auth.role() = 'authenticated');

-- 5. Membuat bucket storage 'heavy-autotech-assets' jika belum ada
INSERT INTO storage.buckets (id, name, public)
VALUES ('heavy-autotech-assets', 'heavy-autotech-assets', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- 6. Membuat policy SELECT agar file gambar bisa diakses publik
CREATE POLICY "Public Access to heavy-autotech-assets" ON storage.objects
  FOR SELECT USING (bucket_id = 'heavy-autotech-assets');

-- 7. Membuat policy INSERT agar admin terautentikasi bisa mengunggah berkas
CREATE POLICY "Authenticated upload to heavy-autotech-assets" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'heavy-autotech-assets' 
    AND auth.role() = 'authenticated'
  );
