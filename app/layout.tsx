import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Oswald, Geist } from 'next/font/google'
import LayoutWrapper from '../components/LayoutWrapper'
import { getSiteSettings } from '@/lib/site-settings'
import './globals.css'

const oswald = Oswald({ variable: '--font-heading', subsets: ['latin'] })
const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  
  return {
    title: settings.meta_title || 'HeavyAutotech — Mekanik Panggilan & Sparepart Alat Berat',
    description: settings.meta_description || 'Solusi cepat alat berat macet.',
    keywords: settings.meta_keywords || 'alat berat, mekanik panggilan',
    generator: 'v0.app',
    icons: {
      icon: [
        { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
        { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
        { url: '/icon.svg', type: 'image/svg+xml' },
      ],
      apple: '/apple-icon.png',
    },
    openGraph: {
      title: settings.meta_title || 'HeavyAutotech — Mekanik Panggilan & Sparepart Alat Berat',
      description: settings.meta_description || 'Solusi cepat alat berat macet.',
      url: 'https://heavyautotech.com',
      siteName: settings.company_name || 'HeavyAutotech',
      images: [
        {
          url: settings.og_image_url || 'https://heavyautotech.com/images/mechanic_hero.png',
          width: 1200,
          height: 630,
          alt: settings.company_name || 'HeavyAutotech Workshop',
        },
      ],
      locale: 'id_ID',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: settings.meta_title || 'HeavyAutotech — Mekanik Panggilan & Sparepart Alat Berat',
      description: settings.meta_description || 'Solusi cepat alat berat macet.',
      images: [settings.og_image_url || 'https://heavyautotech.com/images/mechanic_hero.png'],
    },
  };
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#1a1a17',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const settings = await getSiteSettings();

  return (
    <html
      lang="id"
      className={`dark ${geistSans.variable} ${oswald.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <LayoutWrapper settings={settings}>
          {children}
        </LayoutWrapper>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
