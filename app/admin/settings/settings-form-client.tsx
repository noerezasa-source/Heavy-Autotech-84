"use client"

import { useState } from "react"
import { Save, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteSettings } from "@/types/site-settings"
import { updateSiteSettings } from "../actions/settings-actions"
import { useRouter } from "next/navigation"

export function SettingsFormClient({ initialSettings }: { initialSettings: SiteSettings }) {
  const [isSaving, setIsSaving] = useState(false)
  const [saveStatus, setSaveStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' })
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSaving(true)
    setSaveStatus({ type: null, message: '' })

    const formData = new FormData(e.currentTarget)
    const result = await updateSiteSettings(formData)

    if (result.success) {
      setSaveStatus({ type: 'success', message: 'Pengaturan website berhasil disimpan!' })
      router.refresh()
      
      // Auto-hide success message after 3 seconds
      setTimeout(() => setSaveStatus({ type: null, message: '' }), 3000)
    } else {
      setSaveStatus({ type: 'error', message: result.error || 'Terjadi kesalahan saat menyimpan pengaturan.' })
    }
    
    setIsSaving(false)
  }

  // Helper for input rows
  const InputGroup = ({ label, name, defaultValue, type = "text", placeholder = "", required = false }: any) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-zinc-300">
        {label} {required && <span className="text-amber-500">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue || ""}
        placeholder={placeholder}
        required={required}
        className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
      />
    </div>
  )

  const TextAreaGroup = ({ label, name, defaultValue, placeholder = "", rows = 3, required = false }: any) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-zinc-300">
        {label} {required && <span className="text-amber-500">*</span>}
      </label>
      <textarea
        id={name}
        name={name}
        defaultValue={defaultValue || ""}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors resize-y"
      />
    </div>
  )

  const SectionHeading = ({ title }: { title: string }) => (
    <div className="col-span-1 sm:col-span-2 border-b border-zinc-800 pb-2 mt-6 mb-2">
      <h3 className="text-lg font-semibold text-zinc-100">{title}</h3>
    </div>
  )

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative">
      
      {saveStatus.type && (
        <div className={`p-4 rounded-lg text-sm font-medium ${saveStatus.type === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
          {saveStatus.message}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        
        {/* Informasi Perusahaan */}
        <SectionHeading title="Informasi Perusahaan" />
        <InputGroup label="Nama Perusahaan" name="company_name" defaultValue={initialSettings.company_name} required />
        <InputGroup label="Tagline / Slogan" name="company_tagline" defaultValue={initialSettings.company_tagline} />

        {/* Kontak */}
        <SectionHeading title="Kontak & Alamat" />
        <InputGroup label="WhatsApp Utama (Cth: 6281...)" name="whatsapp_main" defaultValue={initialSettings.whatsapp_main} required />
        <InputGroup label="WhatsApp Sales" name="whatsapp_sales" defaultValue={initialSettings.whatsapp_sales} />
        <InputGroup label="Email" name="email" type="email" defaultValue={initialSettings.email} />
        <InputGroup label="Telepon Kantor" name="phone" defaultValue={initialSettings.phone} />
        <div className="col-span-1 sm:col-span-2">
          <TextAreaGroup label="Alamat Lengkap" name="address" defaultValue={initialSettings.address} rows={2} />
        </div>

        {/* Hero Section */}
        <SectionHeading title="Hero Section (Beranda)" />
        <div className="col-span-1 sm:col-span-2">
          <TextAreaGroup label="Judul Utama (Title)" name="hero_title" defaultValue={initialSettings.hero_title} rows={2} required />
        </div>
        <div className="col-span-1 sm:col-span-2">
          <TextAreaGroup label="Subjudul (Subtitle)" name="hero_subtitle" defaultValue={initialSettings.hero_subtitle} rows={2} />
        </div>
        <InputGroup label="Teks Tombol CTA" name="hero_cta_text" defaultValue={initialSettings.hero_cta_text} />

        {/* Social Media */}
        <SectionHeading title="Media Sosial (URL Lengkap)" />
        <InputGroup label="Instagram URL" name="instagram_url" type="url" defaultValue={initialSettings.instagram_url} placeholder="https://instagram.com/..." />
        <InputGroup label="Facebook URL" name="facebook_url" type="url" defaultValue={initialSettings.facebook_url} placeholder="https://facebook.com/..." />
        <InputGroup label="YouTube URL" name="youtube_url" type="url" defaultValue={initialSettings.youtube_url} placeholder="https://youtube.com/..." />
        <InputGroup label="TikTok URL" name="tiktok_url" type="url" defaultValue={initialSettings.tiktok_url} placeholder="https://tiktok.com/..." />

        {/* SEO Settings */}
        <SectionHeading title="SEO Settings" />
        <div className="col-span-1 sm:col-span-2">
          <InputGroup label="Meta Title" name="meta_title" defaultValue={initialSettings.meta_title} required />
        </div>
        <div className="col-span-1 sm:col-span-2">
          <TextAreaGroup label="Meta Description" name="meta_description" defaultValue={initialSettings.meta_description} rows={3} required />
        </div>
        <div className="col-span-1 sm:col-span-2">
          <TextAreaGroup label="Meta Keywords (Pisahkan dengan koma)" name="meta_keywords" defaultValue={initialSettings.meta_keywords} rows={2} />
        </div>

        {/* Footer */}
        <SectionHeading title="Footer" />
        <InputGroup label="Jam Operasional" name="operating_hours" defaultValue={initialSettings.operating_hours} />
        <InputGroup label="Teks Copyright" name="footer_copyright" defaultValue={initialSettings.footer_copyright} />
      </div>

      <div className="sticky bottom-0 left-0 right-0 p-4 mt-4 -mx-6 -mb-6 bg-zinc-900 border-t border-zinc-800 flex justify-end">
        <Button type="submit" disabled={isSaving} className="bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold px-8">
          {isSaving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Menyimpan...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Simpan Pengaturan
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
