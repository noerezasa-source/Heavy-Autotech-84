'use client'

import Image from "next/image"
import { Phone, ShoppingCart, ShieldCheck, Clock, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSettings } from "./LayoutWrapper"

const HIGHLIGHTS = [
  { icon: Clock, label: "Respon Cepat 24 Jam" },
  { icon: MapPin, label: "Datang ke Lokasi Proyek" },
  { icon: ShieldCheck, label: "Sparepart Bergaransi" },
]

export function HeroSection() {
  const settings = useSettings();
  
  const waMessage = `Halo Sales ${settings.company_name || 'HeavyAutotech'}, saya butuh MEKANIK DARURAT untuk alat berat saya. Mohon respon cepat.`;
  const waLink = `https://wa.me/${settings.whatsapp_main || '6281234567890'}?text=${encodeURIComponent(waMessage)}`;

  return (
    <section className="relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-excavator.png"
          alt="Ekskavator alat berat di lokasi proyek"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Subtle modern accent border instead of loud repeating stripe */}
      <div
        className="absolute top-0 left-0 h-0.5 w-full bg-amber-500/50 shadow-[0_1px_10px_rgba(245,158,11,0.3)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-36">
        <div className="max-w-2xl text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[10px] font-semibold tracking-wide text-primary uppercase">
            Spesialis Alat Berat Indonesia
          </span>

          <h1 className="mt-5 font-heading text-3xl font-bold tracking-tight text-balance uppercase sm:text-4xl lg:text-6xl text-zinc-100 leading-tight">
            {settings.hero_title || (
              <>Solusi Cepat Alat Berat Macet. <span className="text-amber-500">Mekanik Panggilan</span> & Sparepart Tepercaya.</>
            )}
          </h1>

          <p className="mt-5 max-w-xl text-xs leading-relaxed text-zinc-400 sm:text-lg">
            {settings.hero_subtitle || "Ekskavator, Bulldozer, Crane, hingga Dump Truck — kami tangani langsung di lokasi proyek dan tambang Anda. Jangan biarkan unit menganggur dan proyek tertunda."}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Button
              size="lg"
              className="h-12 px-6 text-xs font-bold w-full sm:w-auto flex items-center justify-center gap-2"
              render={
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <Phone className="size-4" />
              {settings.hero_cta_text || "Hubungi Mekanik Darurat"}
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="h-12 border-foreground/20 bg-background/40 px-6 text-xs font-semibold backdrop-blur w-full sm:w-auto flex items-center justify-center gap-2"
              render={<a href="#sparepart" />}
            >
              <ShoppingCart className="size-4" />
              Lihat Suku Cadang
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {HIGHLIGHTS.map((item) => (
              <li key={item.label} className="flex items-center gap-2 text-xs font-medium text-foreground/90">
                <item.icon className="size-4.5 text-primary" />
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
