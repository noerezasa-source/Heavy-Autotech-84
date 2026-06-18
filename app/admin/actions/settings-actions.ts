"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { SiteSettings } from "@/types/site-settings";

export async function updateSiteSettings(formData: FormData) {
  try {
    const supabase = await createClient();
    
    // Auth check
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return { success: false, error: "Unauthorized" };
    }

    // Prepare data payload from FormData
    const payload: Partial<SiteSettings> = {
      company_name: formData.get("company_name") as string | null,
      company_tagline: formData.get("company_tagline") as string | null,
      
      whatsapp_main: formData.get("whatsapp_main") as string | null,
      whatsapp_sales: formData.get("whatsapp_sales") as string | null,
      email: formData.get("email") as string | null,
      phone: formData.get("phone") as string | null,
      address: formData.get("address") as string | null,
      google_maps_embed: formData.get("google_maps_embed") as string | null,
      
      hero_title: formData.get("hero_title") as string | null,
      hero_subtitle: formData.get("hero_subtitle") as string | null,
      hero_cta_text: formData.get("hero_cta_text") as string | null,
      
      instagram_url: formData.get("instagram_url") as string | null,
      facebook_url: formData.get("facebook_url") as string | null,
      youtube_url: formData.get("youtube_url") as string | null,
      tiktok_url: formData.get("tiktok_url") as string | null,
      
      meta_title: formData.get("meta_title") as string | null,
      meta_description: formData.get("meta_description") as string | null,
      meta_keywords: formData.get("meta_keywords") as string | null,
      
      footer_copyright: formData.get("footer_copyright") as string | null,
      operating_hours: formData.get("operating_hours") as string | null,
    };

    // Use UPSERT pattern by constraining on singleton_key
    // Because singleton_key is always TRUE and unique
    const { error: updateError } = await supabase
      .from("site_settings")
      .upsert({ singleton_key: true, ...payload }, { onConflict: "singleton_key" });

    if (updateError) {
      console.error("Error updating settings:", updateError);
      return { success: false, error: updateError.message };
    }

    // Invalidate the cache across all frontend consumption points
    revalidatePath("/", "layout");

    return { success: true };
  } catch (err) {
    console.error("Unexpected error in updateSiteSettings:", err);
    return { success: false, error: "An unexpected error occurred" };
  }
}
