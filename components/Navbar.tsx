'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { PhoneCall, User, Search, Menu, X } from 'lucide-react'
import { SiteSettings } from '@/types/site-settings'

export default function Navbar({ settings }: { settings: SiteSettings }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchVal, setSearchVal] = useState('')

  // Construct dynamic WhatsApp URL
  const waMessage = `Halo Sales ${settings.company_name || 'HeavyAutotech'}, saya tertarik dengan produk alat berat Anda.`;
  const waLink = `https://wa.me/${settings.whatsapp_main || '6281234567890'}?text=${encodeURIComponent(waMessage)}`;

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  // Sync search input with URL search param 'q'
  useEffect(() => {
    setSearchVal(searchParams.get('q') || '')
  }, [searchParams])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchVal(value)

    const params = new URLSearchParams(window.location.search)
    if (value) {
      params.set('q', value)
    } else {
      params.delete('q')
    }
    router.replace(`/?${params.toString()}`, { scroll: false })
  }

  // Smooth scroll to catalog when pressing Enter
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      const element = document.getElementById('katalog')
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  // Smooth scroll handler for mobile drawer that allows closing transition to complete first
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    
    setTimeout(() => {
      if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        const element = document.getElementById(targetId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }, 150)
  }

  return (
    <div className="w-full">
      {/* 2. Main Navigation Bar - Sticky with Glassmorphism */}
      <header className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-zinc-950/90 backdrop-blur-md py-2.5 shadow-lg border-b border-zinc-800' 
          : 'bg-transparent py-4 border-b border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="relative w-9 h-9 bg-zinc-950 rounded-lg overflow-hidden border border-zinc-800 group-hover:scale-105 transition-transform duration-200 flex items-center justify-center">
              <img src={settings.logo_url || "/images/logo.png"} alt={`${settings.company_name} Logo`} className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="font-heading text-base sm:text-lg font-black tracking-wider block leading-none text-zinc-100">
                {settings.company_name ? settings.company_name.split(' ')[0] : 'HEAVY'}<span className="text-amber-500">{settings.company_name ? settings.company_name.split(' ').slice(1).join(' ') : 'AUTOTECH'}</span>
              </span>
              <span className="text-[7.5px] text-zinc-500 uppercase tracking-widest block mt-0.5 font-bold">
                Machinery Specialist
              </span>
            </div>
          </Link>
 
          {/* Search Box (Centered) */}
          <div className="hidden md:flex flex-1 max-w-xl relative">
            <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-zinc-500">
              <Search className="size-4" />
            </div>
            <input
              type="text"
              value={searchVal}
              onChange={handleSearchChange}
              onKeyDown={handleKeyDown}
              placeholder="Cari suku cadang, tipe mesin, Excavator, Bulldozer, Wheel Loader..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-zinc-700 focus:bg-zinc-950 transition-all font-medium"
            />
          </div>

          {/* Call Action & Admin Link */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-zinc-950 font-black uppercase tracking-wider text-[10px] px-4.5 py-2.5 rounded-xl transition-all duration-200 cursor-pointer shadow-sm border border-amber-500"
            >
              <PhoneCall className="size-3.5" />
              Hubungi Sales / WA
            </a>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 hover:text-zinc-100 px-3.5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-200"
              title="Portal Admin"
            >
              <User className="size-3.5" />
              Portal Admin
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2.5 text-zinc-200 hover:bg-zinc-900 rounded-xl focus:outline-none cursor-pointer w-11 h-11 flex items-center justify-center"
              aria-label="Toggle Menu"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>

        {/* Mobile Search Input (Visible only on mobile/tablet below header) */}
        <div className="md:hidden px-4 pb-3 max-w-full relative mt-2">
          <div className="absolute inset-y-0 left-7 top-0 bottom-3 flex items-center pointer-events-none text-zinc-500">
            <Search className="size-4" />
          </div>
          <input
            type="text"
            value={searchVal}
            onChange={handleSearchChange}
            onKeyDown={handleKeyDown}
            placeholder="Cari sparepart, mesin, jasa..."
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-zinc-700 focus:bg-zinc-950 transition-all"
          />
        </div>
      </header>

      {/* spacer to prevent content overlay underneath since navbar is fixed */}
      <div className="h-[104px] md:h-[72px]" />

      {/* Mobile Menu Fullscreen Slide-out Drawer */}
      <div 
        className={`fixed inset-0 z-[100] md:hidden transition-all duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop blur overlay */}
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
        />
        
        {/* Drawer container */}
        <div 
          className={`absolute top-0 right-0 h-full w-[85%] max-w-[360px] bg-zinc-950/98 backdrop-blur-md border-l border-zinc-800 shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 ease-out transform ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="space-y-6">
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <span className="font-heading text-xs font-black tracking-wider uppercase text-zinc-400">
                Menu Navigasi
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-11 h-11 flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 rounded-full cursor-pointer transition-colors"
                aria-label="Close Menu"
              >
                <X className="size-6" />
              </button>
            </div>

            {/* Navigation links (Minimum 44px height per item) */}
            <nav className="flex flex-col font-bold text-xs uppercase tracking-wider">
              <a
                href="#"
                onClick={(e) => handleNavClick(e, 'home')}
                className="py-4 border-b border-zinc-900 text-zinc-300 hover:text-amber-400 flex items-center justify-between active:bg-zinc-900/50 px-2 transition-colors min-h-[48px]"
              >
                Home
              </a>
              <a
                href="#katalog"
                onClick={(e) => handleNavClick(e, 'katalog')}
                className="py-4 border-b border-zinc-900 text-zinc-300 hover:text-amber-400 flex items-center justify-between active:bg-zinc-900/50 px-2 transition-colors min-h-[48px]"
              >
                Katalog
              </a>
              <a
                href="#testimoni"
                onClick={(e) => handleNavClick(e, 'testimoni')}
                className="py-4 border-b border-zinc-900 text-zinc-300 hover:text-amber-400 flex items-center justify-between active:bg-zinc-900/50 px-2 transition-colors min-h-[48px]"
              >
                Testimoni
              </a>
              <a
                href="#proyek"
                onClick={(e) => handleNavClick(e, 'proyek')}
                className="py-4 border-b border-zinc-900 text-zinc-300 hover:text-amber-400 flex items-center justify-between active:bg-zinc-900/50 px-2 transition-colors min-h-[48px]"
              >
                Dokumentasi
              </a>
              <a
                href="#hubungi-kami"
                onClick={(e) => handleNavClick(e, 'hubungi-kami')}
                className="py-4 border-b border-zinc-900 text-zinc-300 hover:text-amber-400 flex items-center justify-between active:bg-zinc-900/50 px-2 transition-colors min-h-[48px]"
              >
                Hubungi Kami
              </a>
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="py-4 border-b border-zinc-900 text-zinc-300 hover:text-amber-400 flex items-center gap-2 active:bg-zinc-900/50 px-2 transition-colors min-h-[48px]"
              >
                <User className="size-4 text-amber-500" />
                Portal Admin
              </Link>
            </nav>
          </div>

          {/* Lower CTA */}
          <div className="space-y-3 pt-6 border-t border-zinc-900">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 flex items-center justify-center gap-2 bg-amber-400 active:bg-amber-500 text-zinc-950 rounded-xl text-xs font-black shadow-sm"
            >
              <PhoneCall className="size-4" />
              WhatsApp Sales
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
