'use client'

import { usePathname } from 'next/navigation'
import { Suspense, createContext, useContext } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { SiteSettings, DEFAULT_SITE_SETTINGS } from '@/types/site-settings'

export const SettingsContext = createContext<SiteSettings>(DEFAULT_SITE_SETTINGS)

export function useSettings() {
  return useContext(SettingsContext)
}

export default function LayoutWrapper({ children, settings }: { children: React.ReactNode, settings: SiteSettings }) {
  const pathname = usePathname()
  
  // Sembunyikan Navbar dan Footer di halaman Admin (/admin) dan Login (/login)
  const isDashboardOrLogin = pathname.startsWith('/admin') || pathname.startsWith('/login')

  if (isDashboardOrLogin) {
    return <>{children}</>
  }

  return (
    <SettingsContext.Provider value={settings}>
      <Suspense fallback={<div className="h-16 bg-zinc-950 border-b border-zinc-800" />}>
        <Navbar settings={settings} />
      </Suspense>
      <Suspense fallback={<div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-400">Memuat halaman...</div>}>
        {children}
      </Suspense>
      <Footer settings={settings} />
    </SettingsContext.Provider>
  )
}
