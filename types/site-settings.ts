export interface SiteSettings {
  id?: string;
  singleton_key?: boolean;

  // Company Information
  company_name: string | null;
  company_tagline: string | null;

  // Contact Information
  whatsapp_main: string | null;
  whatsapp_sales: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  google_maps_embed: string | null;

  // Hero Section
  hero_title: string | null;
  hero_subtitle: string | null;
  hero_cta_text: string | null;
  hero_background_url: string | null;

  // Social Media
  instagram_url: string | null;
  facebook_url: string | null;
  youtube_url: string | null;
  tiktok_url: string | null;

  // SEO Settings
  meta_title: string | null;
  meta_description: string | null;
  meta_keywords: string | null;
  
  // Image Settings Preparation
  logo_url: string | null;
  favicon_url: string | null;
  og_image_url: string | null;

  // Footer
  footer_copyright: string | null;
  operating_hours: string | null;

  created_at?: string;
  updated_at?: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  company_name: "Heavy Autotech",
  company_tagline: "Spesialis Solusi Alat Berat Terlengkap",
  
  whatsapp_main: "6281234567890",
  whatsapp_sales: "6281234567890",
  email: "info@heavyautotech.com",
  phone: "021-88889999",
  address: "Jl. Industri Alat Berat No.12, Kawasan Industri, Bekasi",
  google_maps_embed: "",
  
  hero_title: "Solusi Cepat Alat Berat Macet. Mekanik Panggilan & Sparepart Tepercaya.",
  hero_subtitle: "Ekskavator, Bulldozer, Crane, hingga Dump Truck — kami tangani langsung di lokasi proyek dan tambang Anda.",
  hero_cta_text: "Hubungi Mekanik Darurat",
  hero_background_url: null,

  instagram_url: "https://instagram.com",
  facebook_url: "https://facebook.com",
  youtube_url: "https://youtube.com",
  tiktok_url: "https://tiktok.com",

  meta_title: "HeavyAutotech — Mekanik Panggilan & Sparepart Alat Berat",
  meta_description: "Solusi cepat alat berat macet. Jasa mekanik panggilan ke lokasi proyek/tambang, toko sparepart suku cadang, dan blog edukasi untuk ekskavator, bulldozer, crane, dan dump truck.",
  meta_keywords: "alat berat, mekanik panggilan, sparepart excavator, perbaikan bulldozer",
  
  logo_url: null,
  favicon_url: null,
  og_image_url: null,

  footer_copyright: "2026 HeavyAutotech. All rights reserved.",
  operating_hours: "Senin - Sabtu: 08.00 - 17.00 WIB | Darurat 24 Jam",
};
