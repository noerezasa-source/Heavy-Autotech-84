import { Metadata } from "next";
import { getSiteSettings } from "@/lib/site-settings";
import { SettingsFormClient } from "@/app/admin/settings/settings-form-client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Pengaturan Website | Portal Admin",
  description: "CMS pengaturan website Heavy Autotech",
};

export default async function SettingsPage() {
  const settings = await getSiteSettings();

  return (
    <div className="min-h-screen bg-zinc-950 p-4 sm:p-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <Link href="/admin" className="inline-flex items-center text-sm font-medium text-zinc-400 hover:text-amber-500 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali ke Dashboard
        </Link>
        
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100">Pengaturan Website</h1>
          <p className="text-sm text-zinc-400 mt-1">
            Kelola informasi bisnis, kontak WhatsApp, SEO, dan tampilan utama website.
          </p>
        </div>
        
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-sm">
          <div className="p-6">
            <SettingsFormClient initialSettings={settings} />
          </div>
        </div>
      </div>
    </div>
  );
}
