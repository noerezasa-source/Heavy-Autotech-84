'use client'

import { PhoneCall, MessageCircle } from 'lucide-react'
import { useSettings } from './LayoutWrapper'

export default function MobileBottomBar() {
  const settings = useSettings();

  const emergencyPhone = settings.whatsapp_main || '6281234567890';
  const salesPhone = settings.whatsapp_sales || settings.whatsapp_main || '6281234567890';

  // Format emergency link (standard tel or wa link, tel is more traditional for direct line calling)
  const emergencyLink = `tel:${emergencyPhone}`;
  const whatsappMessage = `Halo ${settings.company_name || 'HeavyAutotech'}, saya butuh penanganan mekanik / info unit.`;
  const whatsappLink = `https://wa.me/${salesPhone}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-zinc-950/90 backdrop-blur-md border-t border-zinc-800/80 px-4 py-2.5 pb-[calc(10px+env(safe-area-inset-bottom,12px))] shadow-[0_-8px_30px_rgb(0,0,0,0.55)]">
      <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto">
        {/* Button 1: Call Emergency */}
        <a
          href={emergencyLink}
          className="flex items-center justify-center gap-2 bg-zinc-900 border border-zinc-800 text-amber-400 font-black uppercase tracking-wider text-[10px] h-11 rounded-xl active:bg-zinc-850 transition-colors"
        >
          <PhoneCall className="size-3.5 text-amber-400 shrink-0" />
          <span>Call Mekanik</span>
        </a>

        {/* Button 2: WhatsApp Support */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-amber-400 border border-amber-500 text-zinc-950 font-black uppercase tracking-wider text-[10px] h-11 rounded-xl active:bg-amber-500 transition-colors shadow-sm"
        >
          <MessageCircle className="size-3.5 text-zinc-950 shrink-0" />
          <span>WhatsApp Chat</span>
        </a>
      </div>
    </div>
  )
}
