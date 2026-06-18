import Link from 'next/link'
import { Wrench, PhoneCall, MapPin, ChevronRight, Mail } from 'lucide-react'
import { SiteSettings } from '@/types/site-settings'

export default function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-28 md:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-left mb-12">
          {/* Col 1 Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 rounded overflow-hidden bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                <img src={settings.logo_url || "/images/logo.png"} alt={`${settings.company_name} Logo`} className="w-full h-full object-cover" />
              </div>
              <span className="font-heading text-base font-extrabold tracking-wider">
                {settings.company_name ? settings.company_name.split(' ')[0] : 'HEAVY'}<span className="text-amber-400">{settings.company_name ? settings.company_name.split(' ').slice(1).join(' ') : 'AUTOTECH'}</span>
              </span>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed">
              {settings.company_tagline || 'Penyedia layanan servis mekanik panggilan alat berat terpercaya di Indonesia. Didukung oleh tim ahli bersertifikasi lapangan.'}
            </p>
          </div>

          {/* Col 2 Hubungi Kami */}
          <div className="space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-zinc-400 border-l-2 border-amber-400 pl-2">
              Kontak Dukungan
            </h4>
            <ul className="space-y-2 text-xs text-zinc-500 font-semibold">
              <li className="flex items-center gap-2">
                <PhoneCall className="size-3.5 text-amber-400" />
                {settings.phone || settings.whatsapp_main || '+62 812-3456-7890'}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-3.5 text-amber-400" />
                {settings.email || 'support@heavyautotech.com'}
              </li>
              <li>Operasional: 24 Jam Nonstop</li>
            </ul>
          </div>

          {/* Col 3 Lokasi */}
          <div className="space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-zinc-400 border-l-2 border-amber-400 pl-2">
              Wilayah Pengerjaan
            </h4>
            <ul className="space-y-2 text-xs text-zinc-500 font-semibold">
              <li className="flex items-start gap-2">
                <MapPin className="size-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span className="whitespace-pre-wrap">{settings.address || 'Jabodetabek & Jawa Barat (Meluncur Langsung)'}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="size-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>Sumatera, Kalimantan & Sulawesi (Kirim Tim Kontrak)</span>
              </li>
            </ul>
          </div>

          {/* Col 4 Admin Link */}
          <div className="space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-zinc-400 border-l-2 border-amber-400 pl-2">
              Portal Kontrol
            </h4>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors uppercase"
            >
              <span>Login Administrator</span>
              <ChevronRight className="size-3.5" />
            </Link>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-900 text-center flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-zinc-600">
            &copy; {new Date().getFullYear()} HeavyAutotech. Seluruh Hak Cipta
            Dilindungi.
          </p>
          <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
            <span>Safety First</span>
            <span className="size-2 rounded-full bg-amber-400 inline-block"></span>
            <span>Zero Incident</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
