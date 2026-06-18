'use client'

import { MessageCircle } from 'lucide-react'
import { useSettings } from './LayoutWrapper'

export default function FloatingWhatsapp() {
  const settings = useSettings();
  const waMessage = `Halo Sales ${settings.company_name || 'HeavyAutotech'}, saya tertarik dengan layanan dan produk alat berat Anda.`;
  const waLink = `https://wa.me/${settings.whatsapp_main || '6281234567890'}?text=${encodeURIComponent(waMessage)}`;

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi kami via WhatsApp"
      className="fixed right-6 bottom-24 md:bottom-6 z-50 flex items-center justify-center gap-2 rounded-full bg-emerald-500 active:bg-emerald-600 text-white font-bold p-3.5 md:py-3.5 md:px-5 shadow-xl shadow-black/45 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 transform-gpu cursor-pointer"
    >
      <MessageCircle className="size-5.5 fill-current" />
      <span className="text-xs uppercase tracking-wider hidden md:inline">Hubungi Sales / WA</span>
    </a>
  )
}
