import { unstable_cache } from "next/cache";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { SiteSettings, DEFAULT_SITE_SETTINGS } from "@/types/site-settings";

// Internal function to fetch from database
async function fetchSiteSettingsFromDb(): Promise<SiteSettings> {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || '';
    
    const supabase = createSupabaseClient(supabaseUrl, supabaseAnonKey);
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("singleton_key", true)
      .single();

    if (error || !data) {
      console.warn("Failed to fetch site_settings, returning defaults:", error?.message);
      return DEFAULT_SITE_SETTINGS;
    }

    return {
      ...DEFAULT_SITE_SETTINGS,
      ...(data as Partial<SiteSettings>), // Database fields overwrite defaults if they exist
    };
  } catch (error) {
    console.error("Database connection error in site settings:", error);
    return DEFAULT_SITE_SETTINGS; // Resilience fallback
  }
}

// Cached function for Next.js to use throughout the application
export const getSiteSettings = unstable_cache(
  fetchSiteSettingsFromDb,
  ["site-settings"],
  {
    tags: ["site-settings"],
    revalidate: false, // Revalidated via on-demand revalidateTag inside the admin action
  }
);
