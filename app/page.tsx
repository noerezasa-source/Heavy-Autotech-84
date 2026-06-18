'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  Wrench,
  ShieldCheck,
  Clock,
  PhoneCall,
  ArrowRight,
  HardHat,
  Settings,
  ChevronRight,
  CheckCircle2,
  Gauge,
  Package,
  Search,
  Filter,
  Check,
  Users,
  Building2,
  X,
  FileText
} from 'lucide-react'
import Image from 'next/image'
import { createClient } from '../lib/supabase/client'
import { useSettings } from '../components/LayoutWrapper'

// Custom Modular Components
import BentoCard from '../components/BentoCard'
import BrandSection from '../components/BrandSection'
import FloatingWhatsapp from '../components/floating-whatsapp'
import MobileBottomBar from '../components/mobile-bottom-bar'

// Default Static Premium Catalog Items (For fallbacks & rich catalog preview)
const staticProducts = [
  {
    id: 'static-1',
    name: 'Excavator Komatsu PC200-8 (Rebuild / Used)',
    category: 'Excavator',
    brand: 'Komatsu',
    price: 'Hubungi Sales',
    image_url: '/images/hero-excavator.png',
    description: 'Unit rekondisi siap kerja langsung di tambang atau proyek konstruksi. Menggunakan suku cadang hydraulic pump original baru, track link 92% utuh, cabin AC berfungsi dingin, dan overhaul mesin full block bergaransi 6 bulan.',
    condition: 'Rekondisi',
    is_featured: true,
    featured_order: 1,
    created_at: new Date(2026, 1, 1).toISOString(),
    specs: ['Model: PC200-8', 'Kondisi: Rekondisi 90%', 'Lokasi: Tangerang Workshop', 'Garansi: 6 Bulan']
  },
  {
    id: 'static-2',
    name: 'Bulldozer Caterpillar D6R Series II',
    category: 'Bulldozer',
    brand: 'CAT',
    price: 'Hubungi Sales',
    image_url: '/images/mechanic_hero.png',
    description: 'Bulldozer tangguh berkapasitas besar untuk clearing & ripping land. Mesin overhaul total, siap dikirim ke seluruh wilayah tambang & perkebunan.',
    condition: 'Overhaul',
    is_featured: true,
    featured_order: 2,
    created_at: new Date(2026, 1, 2).toISOString(),
    specs: ['Model: D6R Series II', 'Blade: Straight Tilt', 'Undercarriage: Baru', 'Sertifikasi: Uji Kelayakan']
  },
  {
    id: 'static-3',
    name: 'Main Hydraulic Pump Assembly PC200-8',
    category: 'Sparepart Mesin',
    brand: 'Komatsu',
    price: 'Tanya Harga',
    image_url: '/images/main-pump.png',
    description: 'Pompa hidrolik utama excavator Komatsu PC200-8. Kualitas genuine OEM dengan tekanan stabil dan efisiensi flow rate tinggi.',
    condition: 'Baru',
    is_featured: false,
    featured_order: 999,
    created_at: new Date(2026, 1, 3).toISOString(),
    specs: ['Part Number: 708-2L-00300', 'Tipe: Main Pump Assy', 'Kondisi: Baru (OEM)', 'Garansi: Pasang & Hidup']
  },
  {
    id: 'static-4',
    name: 'Cylinder Arm Seal Kit CAT 320D',
    category: 'Sparepart Mesin',
    brand: 'CAT',
    price: 'Tanya Harga',
    image_url: '/images/seal-kit.png',
    description: 'Seal kit cylinder hidrolik berkualitas tinggi tahan suhu dan tekanan oli ekstrem. Menghilangkan kebocoran internal cylinder arm.',
    condition: 'Baru',
    is_featured: false,
    featured_order: 999,
    created_at: new Date(2026, 1, 4).toISOString(),
    specs: ['Model: CAT 320D', 'Tipe: Seal Kit Arm', 'Material: HNBR Premium', 'Ketahanan: Max 250 Bar']
  },
  {
    id: 'static-5',
    name: 'Control Valve Assy Kobelco SK200-8',
    category: 'Sparepart Mesin',
    brand: 'Kobelco',
    price: 'Tanya Harga',
    image_url: '/images/blog-hydraulic.png',
    description: 'Control valve unit rekondisi dengan kalibrasi tekanan spool menggunakan pressure test bench. Menjamin respon hidrolik presisi.',
    condition: 'Rekondisi',
    is_featured: false,
    featured_order: 999,
    created_at: new Date(2026, 1, 5).toISOString(),
    specs: ['Model: SK200-8', 'Tipe: Spool Assy Rebuild', 'Kondisi: Rekondisi Uji', 'Garansi: 3 Bulan']
  },
  {
    id: 'static-6',
    name: 'Jasa Overhaul Engine Alat Berat',
    category: 'Jasa Overhaul',
    brand: 'Hitachi',
    price: 'Mulai Rp 15.000.000',
    image_url: '/images/blog-engine.png',
    description: 'Jasa mekanik ahli untuk pembongkaran total, pembersihan karbon, penggantian metal duduk/jalan, ring piston, dan kalibrasi sistem injeksi.',
    condition: 'Siap Pakai',
    is_featured: false,
    featured_order: 999,
    created_at: new Date(2026, 1, 6).toISOString(),
    specs: ['Unit: Excavator / Buldozer', 'Waktu Kerja: 4-5 Hari', 'Sertifikat Mekanik: BNSP', 'Garansi Kerusakan: 6 Bulan']
  }
]

// Default Fallback Project Showcases
const staticCompletedCases = [
  {
    id: 'case-static-1',
    title: 'Overhaul Engine Komatsu PC200-8',
    category: 'Engine Overhaul',
    description: 'Mengatasi kendala engine low power dan blow-by parah. Restorasi total menggunakan 100% sparepart genuine dengan kalibrasi injektor presisi tinggi.',
    stats: 'Durasi: 4 Hari | Garansi: 6 Bulan',
    image_url: '/images/blog-engine.png',
  },
  {
    id: 'case-static-2',
    title: 'Troubleshoot Sistem Elektrikal CAT 320D',
    category: 'Sistem Elektrikal',
    description: 'Pelacakan arus pendek wiring harness utama, penggantian sensor pressure, dan kalibrasi Solenoid Valve untuk mengembalikan fungsi hidrolik penuh.',
    stats: 'Durasi: 8 Jam | Garansi: 3 Bulan',
    image_url: '/images/blog-electrical.png',
  },
  {
    id: 'case-static-3',
    title: 'Rekondisi Silinder Hidrolik Kobelco SK200',
    category: 'Sistem Hidrolik',
    description: 'Penyelesaian masalah kebocoran internal cylinder arm. Pengerjaan meliputi honing tube, penggantian rod seal, piston seal, dan wiper seal kit.',
    stats: 'Durasi: 2 Hari | Garansi: 3 Bulan',
    image_url: '/images/hydraulic_repair.png',
  },
]

// Default Fallback Testimonials
const staticTestimonials = [
  {
    id: 'test-static-1',
    name: 'Bapak Hidayat S.',
    company: 'PT Trans Borneo Logistics',
    role: 'Logistics Manager',
    quote: 'Mekanik panggilan HeavyAutotech luar biasa cepat. Excavator kami yang mati di tengah perkebunan kelapa sawit berhasil diperbaiki dalam waktu kurang dari 24 jam.'
  },
  {
    id: 'test-static-2',
    name: 'Ko Alim',
    company: 'CV Sumber Makmur Konstruksi',
    role: 'Owner / Direktur Utama',
    quote: 'Setiap butuh sparepart kritis seperti hydraulic pump atau seal kit untuk armada Komatsu kami, HeavyAutotech selalu ready stock dan pengirimannya cepat.'
  },
  {
    id: 'test-static-3',
    name: 'Irfan Maulana',
    company: 'PT Kaltim Bara Mandiri',
    role: 'Site Workshop Supervisor',
    quote: 'Hasil overhaul engine untuk unit bulldozer CAT D6R kami sangat memuaskan. Mesin terdengar halus dan tenaga kembali optimal untuk operasi tambang.'
  }
]

// Centralized Condition Styles Badge Color Mapping
const CONDITION_STYLES: Record<string, string> = {
  'Baru': 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20',
  'Bekas': 'bg-red-500/10 text-red-400 border border-red-500/20',
  'Rekondisi': 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  'Overhaul': 'bg-amber-500/10 text-amber-500 border border-amber-500/20',
  'Siap Pakai': 'bg-zinc-500/10 text-zinc-400 border border-zinc-500/20',
  'Custom': 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
}

const getConditionStyle = (cond: string) => {
  return CONDITION_STYLES[cond] || 'bg-zinc-500/10 text-zinc-400 border border-zinc-500/20'
}

interface DbProduct {
  id: string
  name: string
  brand: string
  category: string
  description?: string
  image_url?: string
  condition?: string
  is_featured?: boolean
  featured_order?: number
  created_at?: string
}

const normalizeQuery = (q: string) => {
  let norm = q.toLowerCase()
  const replacements: Record<string, string> = {
    'buldoser': 'bulldozer',
    'ekskavator': 'excavator',
    'beko': 'excavator',
    'sel': 'seal',
    'alat berat': 'machinery',
    'suku cadang': 'sparepart',
    'rebuild': 'rekondisi',
    'overhaul': 'overhaul',
    'cat': 'caterpillar'
  }
  for (const [key, val] of Object.entries(replacements)) {
    norm = norm.replace(new RegExp(`\\b${key}\\b`, 'gi'), val)
  }
  return norm
}

function CatalogContent() {
  const settings = useSettings()
  const searchParams = useSearchParams()
  const urlQuery = searchParams.get('q') || ''

  const [products, setProducts] = useState<DbProduct[]>([])
  const [dbTestimonials, setDbTestimonials] = useState<any[]>([])
  const [dbCases, setDbCases] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Interactive Catalog State
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [selectedBrand, setSelectedBrand] = useState('Semua')
  const [selectedCondition, setSelectedCondition] = useState('Semua')

  // UI States
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null)

  // Sync searchTerm with URL search parameter 'q'
  useEffect(() => {
    setSearchTerm(urlQuery)
  }, [urlQuery])

  // Fetch spareparts/machinery, testimonials, and cases from database
  useEffect(() => {
    async function fetchData() {
      try {
        const supabase = createClient()
        
        // 1. Fetch active products
        const { data: prodData, error: prodError } = await supabase
          .from('products')
          .select('*')
          .eq('is_deleted', false)
          .order('created_at', { ascending: false })

        if (prodError) {
          console.error('Error fetching products:', prodError)
        } else if (prodData) {
          setProducts(prodData as DbProduct[])
        }

        // 2. Fetch active testimonials
        const { data: testData, error: testError } = await supabase
          .from('testimonials')
          .select('*')
          .eq('is_deleted', false)
          .order('created_at', { ascending: false })

        if (testError) {
          console.error('Error fetching testimonials:', testError)
        } else if (testData && testData.length > 0) {
          setDbTestimonials(testData)
        }

        // 3. Fetch active showcases/cases
        const { data: casesData, error: casesError } = await supabase
          .from('completed_cases')
          .select('*')
          .eq('is_deleted', false)
          .order('created_at', { ascending: false })

        if (casesError) {
          console.error('Error fetching completed cases:', casesError)
        } else if (casesData && casesData.length > 0) {
          setDbCases(casesData)
        }

      } catch (err) {
        console.error('Fetch error:', err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  // Map database items or fall back to static defaults
  const dbProductsMapped = products.map((p) => ({
    id: p.id,
    name: p.name,
    brand: p.brand || 'Komatsu',
    category: p.category || 'Sparepart Mesin',
    price: p.category === 'Jasa Overhaul' ? 'Mulai Rp 15.000.000' : 'Tanya Harga',
    image_url: p.image_url || '/images/spareparts_warehouse.png',
    description: p.description || 'Suku cadang alat berat bermutu tinggi, siap diantar ke lokasi kerja Anda.',
    condition: p.condition || 'Siap Pakai',
    is_featured: p.is_featured || false,
    featured_order: p.featured_order !== undefined ? p.featured_order : 999,
    created_at: p.created_at,
    specs: [
      `Merek: ${p.brand || 'Komatsu'}`,
      `Kategori: ${p.category || 'Sparepart Mesin'}`,
      `Kondisi: ${p.condition || 'Siap Pakai'}`
    ]
  }))

  const allCatalogItems = dbProductsMapped.length > 0 ? dbProductsMapped : staticProducts
  const activeTestimonials = dbTestimonials.length > 0 ? dbTestimonials : staticTestimonials
  const activeCases = dbCases.length > 0 ? dbCases : staticCompletedCases

  // Filters logic with Normalized Fuzzy Search
  const filteredCatalogItems = allCatalogItems.filter((item) => {
    const q = searchTerm.toLowerCase().trim()
    const normQ = normalizeQuery(q)

    let matchesSearch = true
    if (q) {
      const searchFields = [
        item.name,
        item.category,
        item.brand,
        item.description,
        item.condition || '',
        ...(item.specs || [])
      ].map(f => f.toLowerCase())

      matchesSearch = searchFields.some(field => 
        field.includes(q) || 
        field.includes(normQ) ||
        q.includes(field) ||
        normQ.includes(field)
      )
    }

    const matchesCategory = selectedCategory === 'Semua' || item.category === selectedCategory
    const matchesBrand = selectedBrand === 'Semua' || item.brand === selectedBrand
    
    const matchesCondition = selectedCondition === 'Semua' || item.condition === selectedCondition

    return matchesSearch && matchesCategory && matchesBrand && matchesCondition
  })

  // Priority Queue spotlight sorting:
  // 1. is_featured = true
  // 2. featured_order ASC
  // 3. created_at DESC
  // Fallback: newest product
  const sortedCatalogItems = [...filteredCatalogItems].sort((a, b) => {
    const aFeatured = a.is_featured ? 1 : 0
    const bFeatured = b.is_featured ? 1 : 0
    if (aFeatured !== bFeatured) {
      return bFeatured - aFeatured
    }
    if (a.is_featured && b.is_featured) {
      const aOrder = a.featured_order ?? 999
      const bOrder = b.featured_order ?? 999
      if (aOrder !== bOrder) {
        return aOrder - bOrder
      }
    }
    const aTime = a.created_at ? new Date(a.created_at).getTime() : 0
    const bTime = b.created_at ? new Date(b.created_at).getTime() : 0
    return bTime - aTime
  })

  // Quick navigation function
  const handleCategorySelect = (categoryName: string) => {
    setSelectedCategory(categoryName)
    const element = document.getElementById('katalog')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Count active filters
  const activeFiltersCount = 
    (selectedCategory !== 'Semua' ? 1 : 0) + 
    (selectedBrand !== 'Semua' ? 1 : 0) + 
    (selectedCondition !== 'Semua' ? 1 : 0)

  // Split into Spotlight card (first item) and Grid cards
  const spotlightItem = sortedCatalogItems[0]
  const gridItems = sortedCatalogItems.slice(1)

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 flex flex-col relative font-sans selection:bg-amber-400 selection:text-zinc-950 overflow-x-hidden">
      {/* JSON-LD Schema structured data for LocalBusiness SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "HeavyAutotech",
            "image": "https://heavyautotech.com/images/mechanic_hero.png",
            "@id": "https://heavyautotech.com/#organization",
            "url": "https://heavyautotech.com",
            "telephone": "+6281234567890",
            "priceRange": "$$",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Tangerang Workshop Area",
              "addressLocality": "Tangerang",
              "addressRegion": "Banten",
              "postalCode": "15111",
              "addressCountry": "ID"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": -6.178306,
              "longitude": 106.631889
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday"
              ],
              "opens": "00:00",
              "closes": "23:59"
            },
            "sameAs": [
              "https://www.facebook.com/heavyautotech",
              "https://www.instagram.com/heavyautotech"
            ]
          })
        }}
      />
      
      {/* Top repeating warning stripe removed for cleaner premium aesthetic */}

      <main className="flex-1">
        
        {/* ========================================================
            1. HERO SECTION (Credibility & Corporate Trust)
           ======================================================== */}
        <section className="bg-zinc-950 text-white lg:min-h-[calc(100vh-164px)] flex items-center py-14 lg:py-24 relative overflow-hidden border-b border-zinc-900">
          <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />
          
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center relative z-10">
            {/* Left Content */}
            <div className="space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 text-amber-400 text-[10px] font-black uppercase tracking-wider rounded-lg">
                <ShieldCheck className="size-3.5" />
                Spesialis Solusi Alat Berat
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-black uppercase tracking-tight leading-tight text-white font-heading">
                {settings.hero_title || (
                  <>MITRA DUKUNGAN ALAT BERAT <br />
                  <span className="text-amber-400">TERPERCAYA SEJAK 2006</span></>
                )}
              </h1>

              <p className="text-zinc-300 text-xs sm:text-base leading-relaxed max-w-xl font-medium">
                {settings.hero_subtitle || 'Penyedia suku cadang genuine & OEM serta layanan mekanik panggilan bersertifikat BNSP. Kami memastikan armada konstruksi dan pertambangan Anda selalu prima dengan downtime seminimal mungkin.'}
              </p>

              {/* USP Quick Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                {[
                  { title: 'Teknisi BNSP', desc: 'Mekanik ahli resmi' },
                  { title: 'Genuine / OEM', desc: 'Suku cadang bergaransi' },
                  { title: 'Respon Cepat 24/7', desc: 'Siap kirim ke site' }
                ].map((usp) => (
                  <div key={usp.title} className="p-2.5 bg-zinc-900/50 border border-zinc-800/80 rounded-xl flex items-start gap-2">
                    <CheckCircle2 className="size-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-extrabold uppercase text-white block leading-none mb-1">{usp.title}</span>
                      <span className="text-[9px] text-zinc-400 font-medium block">{usp.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href={`https://wa.me/${settings.whatsapp_main || '6281234567890'}?text=Halo%20Mekanik%20${settings.company_name || 'HeavyAutotech'},%20saya%20butuh%20konsultasi%20perbaikan%20alat%20berat.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-amber-400 active:bg-amber-500 text-zinc-950 font-black uppercase tracking-wider text-xs px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer border border-amber-500 w-full sm:w-auto h-12"
                >
                  <PhoneCall className="size-4" />
                  Panggil Mekanik (WA)
                </a>

                <a
                  href="#katalog"
                  className="bg-zinc-900 active:bg-zinc-850 border border-zinc-800 text-zinc-200 hover:text-white font-black uppercase tracking-wider text-xs px-6 py-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors w-full sm:w-auto h-12"
                >
                  Lihat Katalog Unit
                  <ChevronRight className="size-4" />
                </a>
              </div>
            </div>

            {/* Right Side Image */}
            <div className="relative h-[220px] sm:h-[320px] lg:h-[400px] w-full rounded-2xl overflow-hidden border border-zinc-850 bg-zinc-900 max-w-lg mx-auto shadow-2xl">
              <Image
                src="/images/mechanic_hero.png"
                alt="HeavyAutotech Workshop"
                fill
                priority
                sizes="(max-w-768px) 100vw, 50vw"
                className="object-contain p-2 brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent pointer-events-none" />
              
              {/* Badge status */}
              <div className="absolute bottom-3 left-3 bg-zinc-950/90 border border-zinc-800/80 px-3 py-2 rounded-xl flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
                <span className="text-[8px] font-black uppercase tracking-wider text-zinc-300">
                  Tim Mekanik Lapangan Siap Meluncur
                </span>
              </div>
            </div>
          </div>
        </section>


        {/* ========================================================
            2. TRUST METRICS SECTION (Solid Corporate Grid)
           ======================================================== */}
        <section className="bg-zinc-900 border-b border-zinc-800 py-8 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {[
                { count: '20+ Tahun', label: 'Pengalaman Distribusi & Servis' },
                { count: '500+ Unit', label: 'Alat Berat Terjual & Didukung' },
                { count: '10,000+ Item', label: 'Suku Cadang Siap Kirim' },
                { count: 'BNSP Certified', label: 'Mekanik Ahli Spesialis Unit' }
              ].map((metric) => (
                <div key={metric.label} className="space-y-1 py-2 lg:py-0 border-r last:border-0 border-zinc-800/80">
                  <div className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-amber-400 font-heading">
                    {metric.count}
                  </div>
                  <div className="text-[10px] sm:text-xs text-zinc-400 font-bold uppercase tracking-wider">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* ========================================================
            3. QUICK CATEGORY GRID
           ======================================================== */}
        <section id="kategori" className="bg-white py-12 border-b border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <span className="text-[10px] text-amber-600 font-extrabold uppercase tracking-wider block mb-1">
                Eksplorasi Bidang
              </span>
              <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-zinc-950 font-heading">
                CARI KATEGORI ALAT BERAT & JASA
              </h2>
              <div className="w-8 h-0.5 bg-amber-500 mx-auto mt-2" />
            </div>

            {/* Category Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                { name: 'Excavator', icon: Wrench, desc: 'Unit Excavator Rebuild' },
                { name: 'Bulldozer', icon: Settings, desc: 'Bulldozer Siap Kerja' },
                { name: 'Wheel Loader', icon: Gauge, desc: 'Loader Konstruksi' },
                { name: 'Sparepart Mesin', icon: Package, desc: 'Suku Cadang Utama' },
                { name: 'Jasa Overhaul', icon: ShieldCheck, desc: 'Servis & Rekondisi' }
              ].map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => handleCategorySelect(cat.name)}
                  className="flex flex-col items-center justify-center p-5 bg-zinc-50 border border-zinc-200 rounded-xl hover:border-amber-500 hover:bg-amber-500/5 transition-all duration-200 text-center cursor-pointer group shadow-sm"
                >
                  <div className="p-3 bg-white border border-zinc-200 text-amber-600 rounded-lg group-hover:bg-amber-500 group-hover:text-zinc-950 transition-colors duration-200 mb-3 shadow-inner">
                    <cat.icon className="size-5" />
                  </div>
                  <span className="font-bold text-xs uppercase tracking-wide text-zinc-950 block">
                    {cat.name}
                  </span>
                  <span className="text-[9px] text-zinc-400 mt-1 block">
                    {cat.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>


        {/* ========================================================
            4. DUAL COLUMN CATALOG WITH FILTERS
           ======================================================== */}
        <section id="katalog" className="bg-zinc-50 py-16 border-b border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 text-left">
              <div>
                <span className="text-[10px] text-amber-600 font-extrabold uppercase tracking-wider block">
                  Penyaringan Unit
                </span>
                <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-zinc-950 font-heading">
                  KATALOG ALAT BERAT & SUKU CADANG
                </h2>
              </div>

              {/* Inline active filters count indicator */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-zinc-500 font-bold uppercase tracking-wider">
                  Menampilkan: <span className="text-zinc-950">{sortedCatalogItems.length} Produk</span>
                </span>
                {activeFiltersCount > 0 && (
                  <button 
                    onClick={() => {
                      setSelectedBrand('Semua')
                      setSelectedCategory('Semua')
                      setSelectedCondition('Semua')
                      setSearchTerm('')
                    }}
                    className="text-[10px] font-black text-red-600 uppercase tracking-wider bg-red-50 hover:bg-red-100 border border-red-200 px-2.5 py-1 rounded-lg"
                  >
                    Reset Filter
                  </button>
                )}
              </div>
            </div>

            {/* Layout Wrapper */}
            <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-8 items-start">
              
              {/* Left Sidebar Filter (Desktop) */}
              <aside className="hidden lg:block bg-white border border-zinc-200 rounded-2xl p-5 space-y-6 text-left shadow-sm sticky top-32">
                
                {/* Brand Filter */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-zinc-900 pb-2 border-b border-zinc-150 flex items-center gap-1.5">
                    <Filter className="size-3.5 text-amber-500" /> Merek Unit
                  </h4>
                  <div className="flex flex-col gap-1.5">
                    {['Semua', 'Komatsu', 'CAT', 'Hitachi', 'Kobelco'].map((brand) => (
                      <button
                        key={brand}
                        onClick={() => setSelectedBrand(brand)}
                        className={`text-left px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all cursor-pointer ${
                          selectedBrand === brand
                            ? 'bg-zinc-950 text-white border-zinc-950 shadow-inner'
                            : 'bg-zinc-50 text-zinc-600 border-zinc-100 hover:bg-zinc-100'
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Category Filter */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-zinc-900 pb-2 border-b border-zinc-150 flex items-center gap-1.5">
                    <Package className="size-3.5 text-amber-500" /> Kategori
                  </h4>
                  <div className="flex flex-col gap-1.5">
                    {['Semua', 'Excavator', 'Bulldozer', 'Wheel Loader', 'Sparepart Mesin', 'Jasa Overhaul'].map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`text-left px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all cursor-pointer ${
                          selectedCategory === category
                            ? 'bg-zinc-950 text-white border-zinc-950 shadow-inner'
                            : 'bg-zinc-50 text-zinc-600 border-zinc-100 hover:bg-zinc-100'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Condition Filter */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-zinc-900 pb-2 border-b border-zinc-150 flex items-center gap-1.5">
                    <ShieldCheck className="size-3.5 text-amber-500" /> Kondisi
                  </h4>
                  <div className="flex flex-col gap-1.5">
                    {['Semua', 'Baru', 'Bekas', 'Rekondisi', 'Overhaul', 'Siap Pakai'].map((cond) => (
                      <button
                        key={cond}
                        onClick={() => setSelectedCondition(cond)}
                        className={`text-left px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all cursor-pointer ${
                          selectedCondition === cond
                            ? 'bg-zinc-950 text-white border-zinc-950 shadow-inner'
                            : 'bg-zinc-50 text-zinc-600 border-zinc-100 hover:bg-zinc-100'
                        }`}
                      >
                        {cond}
                      </button>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Mobile Filter Button and Bar */}
              <div className="lg:hidden flex justify-between items-center gap-4 bg-white border border-zinc-250 rounded-xl p-3 mb-6 w-full text-left">
                <div>
                  <span className="text-[10px] text-zinc-400 block uppercase font-black">Penyaringan Aktif</span>
                  <span className="text-xs font-bold text-zinc-800">{activeFiltersCount} Kategori Terpilih</span>
                </div>
                <button
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="bg-zinc-950 text-white hover:bg-zinc-900 text-[10px] font-black uppercase tracking-wider px-4 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer"
                >
                  <Filter className="size-3.5 text-amber-400" />
                  Filter Unit ☰
                </button>
              </div>

              {/* Right Side Catalog Grid */}
              <div className="space-y-6">
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center py-20 space-y-4">
                    <Wrench className="size-8 animate-spin text-amber-500" />
                    <p className="text-zinc-500 text-xs font-black tracking-widest uppercase">
                      Menghubungkan ke database server...
                    </p>
                  </div>
                ) : sortedCatalogItems.length === 0 ? (
                  <div className="text-center py-16 border border-zinc-200 rounded-2xl bg-white">
                    <Package className="size-10 text-zinc-300 mx-auto mb-3" />
                    <p className="text-zinc-500 font-bold uppercase tracking-wider text-xs">
                      Produk tidak ditemukan. Silakan ganti kata kunci atau reset filter.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* 1. Spotlight featured card (First matching item is rendered here) */}
                    {spotlightItem && (
                      <div className="bg-white border border-zinc-200 rounded-3xl md:rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-0 text-left hover:shadow-md transition-all duration-200">
                        {/* Image Frame - constrained to object-contain, aspect-square, bg-zinc-50 */}
                        <div className="relative aspect-video md:aspect-square w-full bg-zinc-50 p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-zinc-150 h-[220px] md:h-auto">
                          <img
                            src={spotlightItem.image_url}
                            alt={spotlightItem.name}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain aspect-square"
                          />
                          <span className="absolute top-4 left-4 bg-amber-400 text-zinc-950 text-[9px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-lg shadow-lg">
                            Unit Unggulan Utama
                          </span>
                        </div>

                        {/* Details */}
                        <div className="p-4 md:p-6 flex flex-col justify-between space-y-4 md:space-y-5">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="bg-zinc-100 border border-zinc-200 text-zinc-650 text-[9px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">
                                {spotlightItem.brand}
                              </span>
                              <span className="bg-amber-400/10 text-amber-700 border border-amber-400/20 text-[9px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider">
                                {spotlightItem.category}
                              </span>
                              <span className={`text-[9px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider ${getConditionStyle(spotlightItem.condition || 'Siap Pakai')}`}>
                                {spotlightItem.condition || 'Siap Pakai'}
                              </span>
                            </div>

                            <h3 className="text-base md:text-xl font-black uppercase tracking-tight text-zinc-950 leading-tight">
                              {spotlightItem.name}
                            </h3>

                            <p className="text-zinc-500 text-xs leading-relaxed line-clamp-2 md:line-clamp-3">
                              {spotlightItem.description}
                            </p>

                            <ul className="hidden sm:grid grid-cols-2 gap-2 pt-2 border-t border-zinc-100">
                              {spotlightItem.specs.map((spec, sIdx) => (
                                <li key={sIdx} className="flex items-center gap-1.5 text-[9.5px] text-zinc-600 font-semibold uppercase">
                                  <Check className="size-3 text-amber-500 shrink-0" />
                                  {spec}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-3 border-t border-zinc-150 flex items-center justify-between gap-4">
                            <div>
                              <span className="text-[9px] text-zinc-400 block uppercase font-bold tracking-wider">Status Estimasi</span>
                              <span className="text-xs md:text-sm font-black text-amber-600">{spotlightItem.price}</span>
                            </div>

                            <button
                              onClick={() => setSelectedProduct(spotlightItem)}
                              className="bg-zinc-950 active:bg-zinc-900 text-white font-black uppercase tracking-wider text-[10px] px-5 py-3 rounded-xl transition-all duration-200 cursor-pointer shadow-sm"
                            >
                              Tanya Harga Unit
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 2. Regular Grid Cards */}
                    {gridItems.length > 0 && (
                      <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-6 snap-x snap-mandatory scrollbar-none pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
                        {gridItems.map((product, idx) => {
                          const cardEl = (
                            <div
                              key={product.id}
                              className="bg-white border border-zinc-200 rounded-3xl md:rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-amber-400/50 transition-all duration-200 flex flex-col justify-between text-left h-full group w-[82vw] md:w-auto shrink-0 snap-center md:snap-none"
                            >
                              {/* Image Frame - constrained to object-contain, aspect-square, bg-zinc-50 */}
                              <div className="relative aspect-square w-full overflow-hidden bg-zinc-50 p-4 flex items-center justify-center border-b border-zinc-150 h-[180px] md:h-auto">
                                <img
                                  src={product.image_url}
                                  alt={product.name}
                                  loading="lazy"
                                  className="max-h-full max-w-full object-contain aspect-square group-hover:scale-[1.02] transition-transform duration-300"
                                  sizes="(max-width: 768px) 100vw, 33vw"
                                />
                                <span className="absolute top-3 left-3 bg-zinc-950/80 text-amber-400 border border-zinc-800 text-[8px] md:text-[9px] font-black uppercase tracking-wider px-2 py-0.5 md:py-1 rounded">
                                  {product.brand}
                                </span>
                              </div>

                              <div className="p-4 md:p-5 flex-1 flex flex-col justify-between space-y-4">
                                <div className="space-y-2.5">
                                  <div className="flex items-center justify-between gap-2 flex-wrap">
                                    <span className="text-[9px] font-extrabold text-amber-600 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded uppercase tracking-wider">
                                      {product.category}
                                    </span>
                                    <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider ${getConditionStyle(product.condition || 'Siap Pakai')}`}>
                                      {product.condition || 'Siap Pakai'}
                                    </span>
                                  </div>

                                  <h3 className="text-xs md:text-sm font-black uppercase tracking-tight text-zinc-950 group-hover:text-amber-600 transition-colors line-clamp-2">
                                    {product.name}
                                  </h3>

                                  <p className="text-zinc-500 text-[10px] md:text-[11px] leading-relaxed line-clamp-2">
                                    {product.description}
                                  </p>

                                  <ul className="hidden sm:block space-y-1 pt-1.5 border-t border-zinc-100">
                                    {product.specs.map((spec, sIdx) => (
                                      <li key={sIdx} className="flex items-center gap-1.5 text-[9.5px] text-zinc-600 font-semibold uppercase">
                                        <Check className="size-3 text-amber-500 shrink-0" />
                                        {spec}
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="space-y-3 pt-3 border-t border-zinc-100">
                                  <div className="flex justify-between items-center">
                                    <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Estimasi</span>
                                    <span className="text-xs md:text-xs font-black text-zinc-900">{product.price}</span>
                                  </div>

                                  <button
                                    onClick={() => setSelectedProduct(product)}
                                    className="w-full bg-amber-400 active:bg-amber-500 text-zinc-950 font-black uppercase tracking-wider text-[10px] h-12 rounded-xl flex items-center justify-center gap-2 border border-amber-400 transition-colors cursor-pointer shadow-sm"
                                  >
                                    <PhoneCall className="size-3.5" />
                                    Tanya Harga / WA
                                  </button>
                                </div>
                              </div>
                            </div>
                          )

                          // Insert our Custom Part-Number Finder helper Card at index 2 (third card) inside other items grid
                          if (idx === 2) {
                            return [
                              <div
                                key="part-number-helper"
                                className="bg-amber-400 border border-amber-500 rounded-3xl md:rounded-2xl p-4 md:p-6 flex flex-col justify-between text-left h-full text-zinc-950 shadow-sm relative overflow-hidden w-[82vw] md:w-auto shrink-0 snap-center md:snap-none"
                              >
                                <div className="space-y-3.5">
                                  <div className="p-2 bg-zinc-950 border border-zinc-800 text-amber-400 rounded-lg inline-block shadow-lg">
                                    <FileText className="size-4" />
                                  </div>
                                  <h3 className="text-xs md:text-sm font-black uppercase tracking-tight leading-snug">
                                    BUTUH SPAREPART SPESIFIK LAINNYA?
                                  </h3>
                                  <p className="text-zinc-900 text-[10px] md:text-[11px] leading-relaxed">
                                    Kirim nomor seri komponen (Part Number) atau foto suku cadang yang rusak ke mekanik kami. Kami siap mencarikannya dari gudang pusat kami.
                                  </p>
                                </div>

                                <a
                                  href={`https://wa.me/${settings.whatsapp_sales || settings.whatsapp_main || '6281234567890'}?text=Halo%20Mekanik%20${settings.company_name || 'HeavyAutotech'},%20saya%20sedang%2520mencari%2520part%2520number%2520suku%252520cadang%2520tertentu.`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="w-full bg-zinc-950 text-white font-black uppercase tracking-wider text-[10px] h-12 rounded-xl text-center flex items-center justify-center transition-colors cursor-pointer mt-4"
                                >
                                  Cari Part Number
                                </a>
                              </div>,
                              cardEl
                            ]
                          }

                          return cardEl
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>


        {/* ========================================================
            5. SPESIALISASI JASA MEKANIK (Bento Spacing)
           ======================================================== */}
        <section id="layanan" className="py-16 bg-white border-t border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12 space-y-2 text-left">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-600">
                Pekerjaan Teknis
              </span>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-zinc-950 font-heading">
                SPESIALISASI PERBAIKAN MEKANIK KAMI
              </h2>
              <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed max-w-xl">
                Kami siap menangani segala jenis kerusakan alat berat berat dengan suku cadang pendukung penuh langsung di lapangan.
              </p>
            </div>

            {/* Balanced CSS Grid (Heights match naturally within rows) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Card 1: Overhaul Engine */}
              <BentoCard spanClass="col-span-1 md:col-span-2 lg:col-span-2 flex flex-col justify-between" bgImage="/images/blog-engine.png">
                <div className="space-y-4 text-left">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-zinc-950 border border-zinc-800 text-amber-400 rounded-xl inline-block shadow-md">
                      <Settings className="size-5" />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-wider text-amber-600 bg-amber-550/10 px-2.5 py-1 rounded-full border border-amber-200">
                      Standard Repair & Rebuild
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-zinc-950">
                      Overhaul Engine & Transmisi
                    </h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      Pembongkaran total, pembersihan carbon deposit, penggantian piston, ring piston, metal jalan/duduk, serta kalibrasi pompa injeksi untuk mengembalikan performa mesin hingga 100%.
                    </p>
                  </div>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 pt-3 text-zinc-600 text-xs font-bold border-t border-zinc-100">
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Engine Rebuild
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Transmission Repair
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Performance Testing
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Final Inspection
                    </li>
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-zinc-100 flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-amber-600 group-hover:text-amber-500 transition-colors">
                  <span>Hubungi Spesialis Engine</span>
                  <ChevronRight className="size-4" />
                </div>
              </BentoCard>

              {/* Card 2: Sistem Hidrolik */}
              <BentoCard spanClass="col-span-1 flex flex-col justify-between" bgImage="/images/hydraulic_repair.png">
                <div className="space-y-4 text-left">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-950 border border-zinc-800 text-amber-400 rounded-lg inline-block shadow-md">
                      <Gauge className="size-4.5" />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-wider text-amber-600 bg-amber-550/10 px-2.5 py-1 rounded-full border border-amber-200">
                      System Tuning
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-black uppercase tracking-tight text-zinc-950">
                      Sistem Hidrolik & Elektrikal
                    </h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      Pemeriksaan tekanan pompa hidrolik, perbaikan kebocoran valve, rewiring jalur elektrikal, dan sensor monitor panel.
                    </p>
                  </div>
                  <ul className="space-y-1.5 pt-3 text-zinc-600 text-xs font-bold border-t border-zinc-100">
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Hydraulic Pump Repair
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Cylinder Rebuild
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Valve Calibration
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Hose Replacement
                    </li>
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-zinc-100 flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-amber-600 group-hover:text-amber-500 transition-colors">
                  <span>Hubungi Spesialis Hidrolik</span>
                  <ChevronRight className="size-4" />
                </div>
              </BentoCard>

              {/* Card 3: Preventive Maintenance */}
              <BentoCard spanClass="col-span-1 flex flex-col justify-between" bgImage="/images/oil-filter.png">
                <div className="space-y-4 text-left">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-950 border border-zinc-800 text-amber-400 rounded-lg inline-block shadow-md">
                      <ShieldCheck className="size-4.5" />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-wider text-amber-600 bg-amber-550/10 px-2.5 py-1 rounded-full border border-amber-200">
                      Periodic Servicing
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-black uppercase tracking-tight text-zinc-950">
                      Preventive Maintenance
                    </h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      Servis berkala berkala (PMP) 250, 500, hingga 1000 jam kerja. Penggantian oli, filter udara, filter hidrolik.
                    </p>
                  </div>
                  <ul className="space-y-1.5 pt-3 text-zinc-600 text-xs font-bold border-t border-zinc-100">
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Scheduled Inspection
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Oil Analysis
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Component Monitoring
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Service Reporting
                    </li>
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-zinc-100 flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-amber-600 group-hover:text-amber-500 transition-colors">
                  <span>Jadwalkan Preventive Servicing</span>
                  <ChevronRight className="size-4" />
                </div>
              </BentoCard>

              {/* Card 4: Suku Cadang */}
              <BentoCard spanClass="col-span-1 md:col-span-2 lg:col-span-1 flex flex-col justify-between" bgImage="/images/spareparts_warehouse.png">
                <div className="space-y-4 text-left">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-950 border border-zinc-800 text-amber-400 rounded-lg inline-block shadow-md">
                      <Wrench className="size-4.5" />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-wider text-amber-600 bg-amber-550/10 px-2.5 py-1 rounded-full border border-amber-200">
                      Sparepart Supply
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-black uppercase tracking-tight text-zinc-950">
                      Penyediaan Suku Cadang Kritis
                    </h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      Penyediaan suku cadang kritis berkualitas tinggi untuk excavator, bulldozer, dan dump truck. Pengiriman cepat langsung dari gudang lokal kami.
                    </p>
                  </div>
                  <ul className="space-y-1.5 pt-3 text-zinc-600 text-xs font-bold border-t border-zinc-100">
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Fast & Slow-Moving Stock
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Cylinder & Undercarriage
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Rapid Distribution Network
                    </li>
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-zinc-100 flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-amber-600 group-hover:text-amber-500 transition-colors">
                  <span>Cari Suku Cadang</span>
                  <ChevronRight className="size-4" />
                </div>
              </BentoCard>

              {/* Card 5: Emergency Response */}
              <BentoCard spanClass="col-span-1 flex flex-col justify-between" bgImage="/images/mekanik.png">
                <div className="space-y-4 text-left">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-zinc-950 border border-zinc-800 text-amber-400 rounded-xl inline-block shadow-md">
                      <Clock className="size-5" />
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-wider text-amber-600 bg-amber-550/10 px-2.5 py-1 rounded-full border border-amber-200">
                      Fast Deployment
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-black uppercase tracking-tight text-zinc-950">
                      Emergency 24/7 Response
                    </h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      Mekanik handal kami siap diberangkatkan langsung ke lokasi tambang, perkebunan, atau proyek konstruksi Anda untuk meminimalkan downtime unit.
                    </p>
                  </div>
                  <ul className="space-y-1.5 pt-3 text-zinc-600 text-xs font-bold border-t border-zinc-100">
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> On-Site Troubleshooting
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Field Service Team
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Emergency Repair
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-amber-500" /> Rapid Diagnostics
                    </li>
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-zinc-100 flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-amber-600 group-hover:text-amber-500 transition-colors">
                  <span>Hubungi Tim Darurat 24/7</span>
                  <ChevronRight className="size-4" />
                </div>
              </BentoCard>

            </div>
          </div>
        </section>


        {/* ========================================================
            6. PROJECT SHOWCASE SECTION (Engineering Records)
           ======================================================== */}
        <section id="proyek" className="py-16 bg-zinc-50 border-t border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 text-left">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-600">
                  Dokumentasi Pengerjaan
                </span>
                <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-zinc-950 font-heading">
                  SHOWCASE PROYEK REKONDISI & OVERHAUL
                </h2>
              </div>
              <p className="text-zinc-500 text-xs sm:text-sm max-w-sm">
                Berikut adalah dokumentasi penanganan teknis unit pelanggan yang berhasil diselesaikan oleh mekanik ahli kami di lapangan.
              </p>
            </div>

            {/* Case Studies Grid */}
            <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-6 snap-x snap-mandatory scrollbar-none pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 text-left">
              {activeCases.map((project, i) => (
                <div
                  key={project.id || i}
                  className="bg-white border border-zinc-200 rounded-3xl md:rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between h-full group hover:shadow-md transition-shadow w-[82vw] md:w-auto shrink-0 snap-center md:snap-none"
                >
                  {/* Image Frame */}
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-100">
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 bg-zinc-950/90 text-amber-400 border border-zinc-800 text-[8px] font-black uppercase tracking-wider px-2.5 py-1 rounded">
                      {project.category}
                    </span>
                  </div>

                  {/* Project Info */}
                  <div className="p-4 md:p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xs md:text-sm font-black uppercase tracking-tight text-zinc-950 group-hover:text-amber-600 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-[11px] md:text-xs text-zinc-500 leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-[9px] font-bold text-zinc-400 uppercase tracking-wider">
                      <span>{project.stats || 'Durasi: Fleksibel | Garansi: 3 Bulan'}</span>
                      <span className="text-emerald-600 flex items-center gap-1">
                        <CheckCircle2 className="size-3" /> Selesai
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Project Showcase Consult */}
            <div className="bg-zinc-950 rounded-2xl p-6 md:p-8 mt-10 text-left text-white border border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
              <div className="space-y-1.5 relative z-10">
                <span className="text-[10px] text-amber-400 font-extrabold uppercase tracking-widest block">Layanan Konsultasi</span>
                <h3 className="text-lg md:text-xl font-black uppercase tracking-tight">Armada alat berat Anda mengalami kendala low power atau kebocoran hidrolik?</h3>
                <p className="text-zinc-400 text-xs max-w-2xl font-medium">Tim mekanik ahli kami siap melakukan investigasi kerusakan di lokasi dan memberikan penawaran pengerjaan secara transparan.</p>
              </div>
              <a
                href={`https://wa.me/${settings.whatsapp_main || '6281234567890'}?text=Halo%20Mekanik%20${settings.company_name || 'HeavyAutotech'},%20saya%20ingin%20konsultasi%20mengenai%2520kerusakan%2520alat%2520berat%2520saya.`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber-400 hover:bg-amber-500 text-zinc-950 font-black uppercase tracking-wider text-xs px-6 py-3.5 rounded-xl text-center shrink-0 border border-amber-400"
              >
                Konsultasi Kerusakan (WA)
              </a>
            </div>
          </div>
        </section>


        {/* ========================================================
            7. TESTIMONIALS
           ======================================================== */}
        <section id="testimoni" className="py-16 bg-white border-t border-zinc-200 text-left">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-[10px] text-amber-600 font-extrabold uppercase tracking-wider block mb-1">
                Ulasan Klien
              </span>
              <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-zinc-950 font-heading">
                TESTIMONI PELANGGAN HEAVYAUTOTECH
              </h2>
              <div className="w-8 h-0.5 bg-amber-500 mx-auto mt-2" />
            </div>

            {/* Testimonials Grid */}
            <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-6 snap-x snap-mandatory scrollbar-none pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
              {activeTestimonials.map((test, i) => (
                <div
                  key={test.id || i}
                  className="bg-zinc-50 border border-zinc-200 rounded-3xl md:rounded-2xl p-6 shadow-sm flex flex-col justify-between text-left h-full w-[82vw] md:w-auto shrink-0 snap-center md:snap-none"
                >
                  <p className="text-zinc-650 text-xs sm:text-sm leading-relaxed italic">
                    "{test.quote}"
                  </p>

                  <div className="pt-4 border-t border-zinc-200 flex items-center gap-3 mt-4">
                    <div className="size-9 rounded-full bg-zinc-200 border border-zinc-200 flex items-center justify-center text-zinc-500">
                      <HardHat className="size-4.5" />
                    </div>
                    <div>
                      <span className="text-xs font-black text-zinc-950 block uppercase tracking-wider">
                        {test.name}
                      </span>
                      <span className="text-[9px] text-zinc-400 font-bold block uppercase tracking-wide">
                        {test.company} ({test.role || 'Pelanggan'})
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* ========================================================
            8. BRAND PARTNER WALL
           ======================================================== */}
        <BrandSection />


        {/* ========================================================
            9. CALL TO ACTION SPAREPART (Dark Industrial Box)
           ======================================================== */}
        <section id="hubungi-kami" className="py-20 bg-zinc-950 border-t border-zinc-900 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,#09090b_25%,transparent_25%),linear-gradient(-45deg,#09090b_25%,transparent_25%)] bg-[size:30px_30px] opacity-[0.02]"></div>
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10 text-white">
            <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-2xl inline-block shadow-lg">
              <HardHat className="size-8 text-amber-400" />
            </div>
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white leading-none font-heading">
              BUTUH SUKU CADANG ATAU LAYANAN SEGERA?
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
              Kami siap mengirimkan penawaran harga sparepart atau memberangkatkan tim mekanik panggilan langsung ke site tambang/konstruksi Anda.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
              <a
                href={`https://wa.me/${settings.whatsapp_sales || settings.whatsapp_main || '6281234567890'}?text=Halo%20${settings.company_name || 'HeavyAutotech'},%20saya%20butuh%20katalog%20penawaran%20harga%20sparepart.`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber-400 hover:bg-amber-500 text-zinc-950 font-black uppercase tracking-wider text-xs px-8 py-4 rounded-xl shadow-lg border border-amber-500 inline-flex items-center justify-center gap-2"
              >
                Hubungi Sales via WhatsApp
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* Persistent Floating WhatsApp Icon */}
      <FloatingWhatsapp />

      {/* Sticky Bottom Action Bar for Mobile */}
      <MobileBottomBar />

      {/* ========================================================
          10. PRODUCT DETAIL MODAL DRAWER (Packbox-Inspired UX)
         ======================================================== */}
      {selectedProduct && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 sm:p-6 backdrop-blur-xs animate-fade-in text-left"
          onClick={() => setSelectedProduct(null)}
        >
          <div 
            className="bg-white w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl border border-zinc-200 max-h-[90vh] flex flex-col md:grid md:grid-cols-[1.1fr_1fr] relative animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 p-2.5 bg-zinc-950 text-white rounded-full hover:bg-zinc-900 transition-colors shadow-lg cursor-pointer"
              aria-label="Close details"
            >
              <X className="size-4" />
            </button>

            {/* Image section - constrained to object-contain, aspect-square, bg-zinc-50 */}
            <div className="relative h-[250px] md:h-full min-h-[250px] w-full bg-zinc-50 p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-zinc-150">
              <img
                src={selectedProduct.image_url}
                alt={selectedProduct.name}
                className="max-h-full max-w-full object-contain aspect-square"
              />
              <span className="absolute top-4 left-4 bg-zinc-950 text-amber-400 border border-zinc-800 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-lg">
                {selectedProduct.brand}
              </span>
            </div>

            {/* Config & Info section */}
            <div className="p-6 sm:p-8 overflow-y-auto flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="bg-amber-400/10 text-amber-700 border border-amber-400/20 text-[9px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider">
                    {selectedProduct.category}
                  </span>
                  <span className={`text-[9px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider ${getConditionStyle(selectedProduct.condition || 'Siap Pakai')}`}>
                    {selectedProduct.condition || 'Siap Pakai'}
                  </span>
                  <span className="bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 text-[9px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
                    <span className="size-1 bg-emerald-500 rounded-full animate-ping"></span>
                    Ready Stock
                  </span>
                </div>

                <h3 className="text-xl font-black uppercase tracking-tight text-zinc-950 leading-tight">
                  {selectedProduct.name}
                </h3>

                <p className="text-zinc-500 text-xs leading-relaxed">
                  {selectedProduct.description}
                </p>

                {/* Specs List */}
                <div className="space-y-2">
                  <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest block">Detail Spesifikasi</span>
                  <div className="grid grid-cols-1 gap-1.5">
                    {selectedProduct.specs.map((spec: string, sIdx: number) => (
                      <div key={sIdx} className="flex items-center gap-2 text-[10px] text-zinc-700 font-bold uppercase">
                        <Check className="size-3.5 text-amber-500 shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Display */}
                <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-zinc-400 block uppercase font-bold tracking-wider">Status Estimasi Harga</span>
                    <span className="text-base font-black text-amber-600 block">{selectedProduct.price}</span>
                  </div>
                  <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-wide bg-zinc-200/50 px-2.5 py-1 rounded">
                    Nego
                  </span>
                </div>
              </div>

              {/* Inquiry Action Button */}
              <a
                href={`https://wa.me/${settings.whatsapp_sales || settings.whatsapp_main || '6281234567890'}?text=Halo%20Sales%20${settings.company_name || 'HeavyAutotech'},%20saya%20ingin%20bertanya%20mengenai%2520penawaran%2520harga%2520untuk%2520${encodeURIComponent(selectedProduct.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-amber-400 hover:bg-amber-500 text-zinc-950 font-black uppercase tracking-wider text-xs py-4 rounded-xl flex items-center justify-center gap-2 border border-amber-400 transition-colors shadow-lg cursor-pointer"
              >
                <PhoneCall className="size-4" />
                Hubungi Sales via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          11. MOBILE FILTER DRAWER BOTTOM SHEET
         ======================================================== */}
      {isMobileFilterOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 flex items-end justify-center animate-fade-in"
          onClick={() => setIsMobileFilterOpen(false)}
        >
          <div 
            className="bg-white w-full rounded-t-3xl max-h-[85vh] overflow-y-auto p-6 space-y-6 animate-slide-up text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header mobile drawer */}
            <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
              <div className="flex items-center gap-2">
                <Filter className="size-4.5 text-amber-500" />
                <h3 className="text-sm font-black uppercase tracking-tight text-zinc-950">Filter Unit & Jasa</h3>
              </div>
              <button 
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-1 text-zinc-400 hover:text-zinc-600 cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Filters checkboxes inside mobile sheet */}
            <div className="space-y-5">
              
              {/* Group 1: Merek */}
              <div className="space-y-2.5">
                <span className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest block">Merek Alat Berat</span>
                <div className="flex flex-wrap gap-2">
                  {['Semua', 'Komatsu', 'CAT', 'Hitachi', 'Kobelco'].map((brand) => (
                    <button
                      key={brand}
                      onClick={() => {
                        setSelectedBrand(brand)
                      }}
                      className={`px-3 py-2 text-[10px] font-black uppercase tracking-wider rounded-lg border transition-colors ${
                        selectedBrand === brand
                          ? 'bg-zinc-950 text-white border-zinc-950'
                          : 'bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              {/* Group 2: Kategori */}
              <div className="space-y-2.5">
                <span className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest block">Kategori Unit / Jasa</span>
                <div className="grid grid-cols-2 gap-2">
                  {['Semua', 'Excavator', 'Bulldozer', 'Wheel Loader', 'Sparepart Mesin', 'Jasa Overhaul'].map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setSelectedCategory(category)
                      }}
                      className={`px-3 py-2.5 text-[9px] font-black uppercase tracking-wider rounded-lg border transition-colors text-center ${
                        selectedCategory === category
                          ? 'bg-zinc-950 text-white border-zinc-950'
                          : 'bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Group 3: Kondisi */}
              <div className="space-y-2.5">
                <span className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest block">Kondisi Barang</span>
                <div className="flex flex-wrap gap-2">
                  {['Semua', 'Baru', 'Bekas', 'Rekondisi', 'Overhaul', 'Siap Pakai'].map((cond) => (
                    <button
                      key={cond}
                      onClick={() => {
                        setSelectedCondition(cond)
                      }}
                      className={`px-3 py-2 text-[10px] font-black uppercase tracking-wider rounded-lg border transition-colors ${
                        selectedCondition === cond
                          ? 'bg-zinc-950 text-white border-zinc-950'
                          : 'bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100'
                      }`}
                    >
                      {cond}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Footer action mobile sheet */}
            <div className="pt-4 border-t border-zinc-100 flex gap-3">
              <button
                onClick={() => {
                  setSelectedBrand('Semua')
                  setSelectedCategory('Semua')
                  setSelectedCondition('Semua')
                  setIsMobileFilterOpen(false)
                }}
                className="flex-1 bg-zinc-100 text-zinc-700 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider border border-zinc-200 cursor-pointer"
              >
                Reset
              </button>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 bg-amber-400 text-zinc-950 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider border border-amber-400 cursor-pointer"
              >
                Terapkan Filter
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}

export default function HomePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-zinc-400 space-y-4">
        <Wrench className="size-8 animate-spin text-amber-500" />
        <p className="text-xs font-black uppercase tracking-widest">Memuat Halaman Utama...</p>
      </div>
    }>
      <CatalogContent />
    </Suspense>
  )
}
