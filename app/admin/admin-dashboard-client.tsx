'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  Wrench,
  LogOut,
  PlusCircle,
  Image as ImageIcon,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Package,
  User,
  Trash2,
  Pencil,
  XCircle,
  MessageSquare,
  Briefcase
} from 'lucide-react'
import {
  createProduct,
  deleteProduct,
  updateProduct,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  createCompletedCase,
  updateCompletedCase,
  deleteCompletedCase
} from './actions'

interface Product {
  id: string
  name: string
  brand: string
  category: string
  description: string | null
  image_url: string | null
  condition: string
  is_featured: boolean
  featured_order: number
  created_at: string
}

interface Testimonial {
  id: string
  name: string
  company: string
  role: string
  quote: string
  created_at: string
}

interface CompletedCase {
  id: string
  title: string
  category: string
  description: string
  stats: string
  image_url: string | null
  created_at: string
}

function parseIntSafe(val: any, defaultVal: number): number {
  if (val === undefined || val === null || val === '') return defaultVal
  const parsed = parseInt(String(val), 10)
  return isNaN(parsed) ? defaultVal : parsed
}

interface AdminDashboardClientProps {
  initialProducts: Product[]
  initialTestimonials: Testimonial[]
  initialCompletedCases: CompletedCase[]
  userEmail: string
}

export default function AdminDashboardClient({
  initialProducts,
  initialTestimonials,
  initialCompletedCases,
  userEmail,
}: AdminDashboardClientProps) {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const caseFileInputRef = useRef<HTMLInputElement>(null)

  // Navigation state
  const [activeTab, setActiveTab] = useState<'products' | 'testimonials' | 'showcases'>('products')

  // Global UI State
  const [loading, setLoading] = useState(false)
  const [deleteLoadingId, setDeleteLoadingId] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // -----------------------------------------------------------------
  // PRODUCT FORM STATE
  // -----------------------------------------------------------------
  const [name, setName] = useState('')
  const [brand, setBrand] = useState('Komatsu')
  const [category, setCategory] = useState('Sparepart Mesin')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [condition, setCondition] = useState('Siap Pakai')
  const [customCondition, setCustomCondition] = useState('')
  const [isFeatured, setIsFeatured] = useState(false)
  const [featuredOrder, setFeaturedOrder] = useState<number>(999)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [productList, setProductList] = useState<Product[]>(initialProducts)

  // -----------------------------------------------------------------
  // TESTIMONIAL FORM STATE
  // -----------------------------------------------------------------
  const [testName, setTestName] = useState('')
  const [testCompany, setTestCompany] = useState('')
  const [testRole, setTestRole] = useState('')
  const [testQuote, setTestQuote] = useState('')
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null)
  const [testimonialList, setTestimonialList] = useState<Testimonial[]>(initialTestimonials)

  // -----------------------------------------------------------------
  // COMPLETED CASE (SHOWCASE) FORM STATE
  // -----------------------------------------------------------------
  const [caseTitle, setCaseTitle] = useState('')
  const [caseCategory, setCaseCategory] = useState('Engine Overhaul')
  const [caseDescription, setCaseDescription] = useState('')
  const [caseStats, setCaseStats] = useState('')
  const [caseImage, setCaseImage] = useState<File | null>(null)
  const [caseImagePreview, setCaseImagePreview] = useState<string | null>(null)
  const [editingCompletedCase, setEditingCompletedCase] = useState<CompletedCase | null>(null)
  const [completedCaseList, setCompletedCaseList] = useState<CompletedCase[]>(initialCompletedCases)

  // Sync props with state
  useEffect(() => {
    setProductList(initialProducts)
  }, [initialProducts])

  useEffect(() => {
    setTestimonialList(initialTestimonials)
  }, [initialTestimonials])

  useEffect(() => {
    setCompletedCaseList(initialCompletedCases)
  }, [initialCompletedCases])

  // Reset forms and statuses when changing tabs
  const resetAllForms = () => {
    setEditingProduct(null)
    setName('')
    setBrand('Komatsu')
    setCategory('Sparepart Mesin')
    setDescription('')
    setImage(null)
    setImagePreview(null)
    setCondition('Siap Pakai')
    setCustomCondition('')
    setIsFeatured(false)
    setFeaturedOrder(999)

    setEditingTestimonial(null)
    setTestName('')
    setTestCompany('')
    setTestRole('')
    setTestQuote('')

    setEditingCompletedCase(null)
    setCaseTitle('')
    setCaseCategory('Engine Overhaul')
    setCaseDescription('')
    setCaseStats('')
    setCaseImage(null)
    setCaseImagePreview(null)

    setError(null)
    setSuccess(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
    if (caseFileInputRef.current) caseFileInputRef.current.value = ''
  }

  useEffect(() => {
    resetAllForms()
  }, [activeTab])

  // -----------------------------------------------------------------
  // IMAGE UPLOAD HANDLERS
  // -----------------------------------------------------------------
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCaseImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setCaseImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setCaseImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) {
      setImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCaseDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) {
      setCaseImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setCaseImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  // -----------------------------------------------------------------
  // EDIT TRIGGER TRIGGERS
  // -----------------------------------------------------------------
  const startEditingProduct = (product: Product) => {
    setEditingProduct(product)
    setName(product.name)
    setBrand(product.brand)
    setCategory(product.category)
    setDescription(product.description || '')
    setImage(null)
    setImagePreview(product.image_url || null)
    setIsFeatured(product.is_featured || false)
    setFeaturedOrder(product.featured_order !== undefined ? product.featured_order : 999)

    const standardConditions = ['Baru', 'Bekas', 'Rekondisi', 'Overhaul', 'Siap Pakai']
    if (standardConditions.includes(product.condition)) {
      setCondition(product.condition)
      setCustomCondition('')
    } else {
      setCondition('Custom')
      setCustomCondition(product.condition || '')
    }

    setError(null)
    setSuccess(false)
  }

  const startEditingTestimonial = (testimonial: Testimonial) => {
    setEditingTestimonial(testimonial)
    setTestName(testimonial.name)
    setTestCompany(testimonial.company)
    setTestRole(testimonial.role)
    setTestQuote(testimonial.quote)
    setError(null)
    setSuccess(false)
  }

  const startEditingCompletedCase = (completedCase: CompletedCase) => {
    setEditingCompletedCase(completedCase)
    setCaseTitle(completedCase.title)
    setCaseCategory(completedCase.category)
    setCaseDescription(completedCase.description)
    setCaseStats(completedCase.stats)
    setCaseImage(null)
    setCaseImagePreview(completedCase.image_url || null)
    setError(null)
    setSuccess(false)
  }

  // -----------------------------------------------------------------
  // FORM SUBMISSION HANDLERS
  // -----------------------------------------------------------------
  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    if (!editingProduct && !image) {
      setError('Mohon pilih gambar produk terlebih dahulu.')
      setLoading(false)
      return
    }

    const finalCondition = condition === 'Custom' ? customCondition : condition
    if (!finalCondition.trim()) {
      setError('Mohon tentukan kondisi unit terlebih dahulu.')
      setLoading(false)
      return
    }

    const formData = new FormData()
    formData.append('name', name)
    formData.append('brand', brand)
    formData.append('category', category)
    formData.append('description', description)
    formData.append('condition', finalCondition)
    formData.append('is_featured', String(isFeatured))
    formData.append('featured_order', String(featuredOrder))
    if (image) {
      formData.append('image', image)
    }

    try {
      if (editingProduct) {
        const result = await updateProduct(editingProduct.id, formData)
        if (result.success) {
          setSuccess(true)
          resetAllForms()
          router.refresh()
        } else {
          setError(result.error || 'Gagal memperbarui produk.')
        }
      } else {
        const result = await createProduct(formData)
        if (result.success) {
          setSuccess(true)
          resetAllForms()
          router.refresh()
        } else {
          setError(result.error || 'Gagal menambahkan produk.')
        }
      }
    } catch (err) {
      setError('Terjadi kesalahan koneksi server.')
    } finally {
      setLoading(false)
    }
  }

  const handleTestimonialSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    if (!testName.trim() || !testCompany.trim() || !testRole.trim() || !testQuote.trim()) {
      setError('Mohon lengkapi seluruh formulir testimoni.')
      setLoading(false)
      return
    }

    const formData = new FormData()
    formData.append('name', testName)
    formData.append('company', testCompany)
    formData.append('role', testRole)
    formData.append('quote', testQuote)

    try {
      if (editingTestimonial) {
        const result = await updateTestimonial(editingTestimonial.id, formData)
        if (result.success) {
          setSuccess(true)
          resetAllForms()
          router.refresh()
        } else {
          setError(result.error || 'Gagal memperbarui testimoni.')
        }
      } else {
        const result = await createTestimonial(formData)
        if (result.success) {
          setSuccess(true)
          resetAllForms()
          router.refresh()
        } else {
          setError(result.error || 'Gagal menambahkan testimoni.')
        }
      }
    } catch (err) {
      setError('Terjadi kesalahan koneksi server.')
    } finally {
      setLoading(false)
    }
  }

  const handleCompletedCaseSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    if (!caseTitle.trim() || !caseCategory.trim() || !caseDescription.trim() || !caseStats.trim()) {
      setError('Mohon lengkapi formulir dokumentasi proyek.')
      setLoading(false)
      return
    }

    if (!editingCompletedCase && !caseImage) {
      setError('Mohon unggah gambar proyek terlebih dahulu.')
      setLoading(false)
      return
    }

    const formData = new FormData()
    formData.append('title', caseTitle)
    formData.append('category', caseCategory)
    formData.append('description', caseDescription)
    formData.append('stats', caseStats)
    if (caseImage) {
      formData.append('image', caseImage)
    }

    try {
      if (editingCompletedCase) {
        const result = await updateCompletedCase(editingCompletedCase.id, formData)
        if (result.success) {
          setSuccess(true)
          resetAllForms()
          router.refresh()
        } else {
          setError(result.error || 'Gagal memperbarui dokumentasi proyek.')
        }
      } else {
        const result = await createCompletedCase(formData)
        if (result.success) {
          setSuccess(true)
          resetAllForms()
          router.refresh()
        } else {
          setError(result.error || 'Gagal menambahkan dokumentasi proyek.')
        }
      }
    } catch (err) {
      setError('Terjadi kesalahan koneksi server.')
    } finally {
      setLoading(false)
    }
  }

  // -----------------------------------------------------------------
  // DELETE HANDLERS
  // -----------------------------------------------------------------
  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus produk ini dari katalog? (Soft Delete)')) {
      return
    }
    setDeleteLoadingId(id)
    try {
      const result = await deleteProduct(id)
      if (result.success) {
        setProductList((prev) => prev.filter((p) => p.id !== id))
        router.refresh()
      } else {
        alert(result.error || 'Gagal menghapus produk.')
      }
    } catch (err) {
      alert('Terjadi kesalahan koneksi server.')
    } finally {
      setDeleteLoadingId(null)
    }
  }

  const handleDeleteTestimonial = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus testimoni ini? (Soft Delete)')) {
      return
    }
    setDeleteLoadingId(id)
    try {
      const result = await deleteTestimonial(id)
      if (result.success) {
        setTestimonialList((prev) => prev.filter((t) => t.id !== id))
        router.refresh()
      } else {
        alert(result.error || 'Gagal menghapus testimoni.')
      }
    } catch (err) {
      alert('Terjadi kesalahan koneksi server.')
    } finally {
      setDeleteLoadingId(null)
    }
  }

  const handleDeleteCompletedCase = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus dokumentasi proyek ini? (Soft Delete)')) {
      return
    }
    setDeleteLoadingId(id)
    try {
      const result = await deleteCompletedCase(id)
      if (result.success) {
        setCompletedCaseList((prev) => prev.filter((c) => c.id !== id))
        router.refresh()
      } else {
        alert(result.error || 'Gagal menghapus dokumentasi proyek.')
      }
    } catch (err) {
      alert('Terjadi kesalahan koneksi server.')
    } finally {
      setDeleteLoadingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col md:flex-row font-sans">
      {/* Mobile Top Header (only on mobile) */}
      <header className="md:hidden sticky top-0 z-40 bg-zinc-900 border-b border-zinc-850 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="relative w-7 h-7 bg-zinc-950 rounded border border-zinc-800 flex items-center justify-center overflow-hidden">
            <img src="/images/logo.png" alt="Heavy Autotech Logo" className="w-full h-full object-cover" />
          </div>
          <span className="font-heading text-sm font-bold tracking-wider">
            HEAVY<span className="text-amber-400">AUTOTECH</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-zinc-400 font-medium truncate max-w-[120px]">{userEmail}</span>
          <form action="/auth/signout" method="post" className="inline">
            <button type="submit" className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-zinc-850 rounded cursor-pointer flex items-center justify-center">
              <LogOut className="size-4" />
            </button>
          </form>
        </div>
      </header>

      {/* Mobile Horizontal Navigation Tabs (only on mobile) */}
      <div className="md:hidden sticky top-[53px] z-30 bg-zinc-900/95 backdrop-blur-md border-b border-zinc-800 overflow-x-auto scrollbar-none flex gap-1.5 p-2.5 shrink-0">
        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
            activeTab === 'products'
              ? 'bg-amber-400 text-zinc-950 shadow-sm'
              : 'text-zinc-400 hover:bg-zinc-850'
          }`}
        >
          Katalog ({productList.length})
        </button>
        <button
          onClick={() => setActiveTab('testimonials')}
          className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
            activeTab === 'testimonials'
              ? 'bg-amber-400 text-zinc-950 shadow-sm'
              : 'text-zinc-400 hover:bg-zinc-850'
          }`}
        >
          Testimoni ({testimonialList.length})
        </button>
        <button
          onClick={() => setActiveTab('showcases')}
          className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
            activeTab === 'showcases'
              ? 'bg-amber-400 text-zinc-950 shadow-sm'
              : 'text-zinc-400 hover:bg-zinc-850'
          }`}
        >
          Dokumentasi ({completedCaseList.length})
        </button>
        <button
          onClick={() => router.push('/admin/settings')}
          className="px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-all text-zinc-400 hover:bg-zinc-850 flex items-center gap-1 cursor-pointer"
        >
          <Wrench className="size-3.5" />
          Settings
        </button>
      </div>

      {/* Sidebar */}
      <aside className="hidden md:flex w-full md:w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col shrink-0">
        {/* Sidebar Brand */}
        <div className="p-6 border-b border-zinc-800 flex items-center gap-3">
          <div className="relative w-9 h-9 bg-zinc-950 rounded-lg overflow-hidden border border-zinc-800 flex items-center justify-center">
            <img src="/images/logo.png" alt="Heavy Autotech Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="font-heading text-lg font-bold tracking-wider block">
              HEAVY<span className="text-amber-400">AUTOTECH</span>
            </span>
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-medium">
              Admin Portal
            </span>
          </div>
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-1 p-4 space-y-1">
          <div className="px-3 py-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
            Menu Utama
          </div>
          
          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-left transition-all ${
              activeTab === 'products'
                ? 'bg-amber-400 text-zinc-950 shadow-[0_2px_8px_rgba(251,191,36,0.15)]'
                : 'text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200'
            }`}
          >
            <Package className="size-5" />
            Kelola Katalog Produk
          </button>

          <button
            onClick={() => setActiveTab('testimonials')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-left transition-all ${
              activeTab === 'testimonials'
                ? 'bg-amber-400 text-zinc-950 shadow-[0_2px_8px_rgba(251,191,36,0.15)]'
                : 'text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200'
            }`}
          >
            <MessageSquare className="size-5" />
            Kelola Testimoni
          </button>

          <button
            onClick={() => setActiveTab('showcases')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-left transition-all ${
              activeTab === 'showcases'
                ? 'bg-amber-400 text-zinc-950 shadow-[0_2px_8px_rgba(251,191,36,0.15)]'
                : 'text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200'
            }`}
          >
            <Briefcase className="size-5" />
            Kelola Dokumentasi Proyek
          </button>

          <div className="pt-4 mt-4 border-t border-zinc-800">
            <button
              onClick={() => router.push('/admin/settings')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-left transition-all text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200"
            >
              <Wrench className="size-5" />
              Pengaturan Website
            </button>
          </div>
        </nav>

        {/* User Profile info in Sidebar */}
        <div className="p-4 border-t border-zinc-800 bg-zinc-950/40">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-zinc-800 rounded-full text-zinc-400">
              <User className="size-4" />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-zinc-300 truncate">
                {userEmail}
              </p>
              <p className="text-[10px] text-zinc-500">Administrator</p>
            </div>
          </div>

          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-3 py-2 border border-zinc-800 hover:border-red-900 hover:bg-red-950/20 hover:text-red-400 rounded-lg text-sm font-medium text-zinc-400 cursor-pointer transition-all duration-200"
            >
              <LogOut className="size-4" />
              Keluar Sesi
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Top Accent Stripe */}
        <div className="h-1 bg-[repeating-linear-gradient(-45deg,#fbbf24,#fbbf24_10px,#09090b_10px,#09090b_20px)] shadow-[0_2px_8px_rgba(251,191,36,0.15)] shrink-0"></div>

        {/* Header */}
        <header className="p-6 border-b border-zinc-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shrink-0">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-200">
              {activeTab === 'products' && 'Kelola Gambar & Produk Katalog'}
              {activeTab === 'testimonials' && 'Kelola Testimoni Pelanggan'}
              {activeTab === 'showcases' && 'Kelola Dokumentasi Proyek & Showcase'}
            </h1>
            <p className="text-sm text-zinc-500 mt-1">
              {activeTab === 'products' && 'Tambahkan produk alat berat atau suku cadang baru dan kelola seluruh gambar dalam katalog.'}
              {activeTab === 'testimonials' && 'Kelola umpan balik, rating, dan kutipan dari pelanggan industri HeavyAutotech.'}
              {activeTab === 'showcases' && 'Unggah dokumentasi rekayasa mesin, rekondisi, serta overhaul yang berhasil diselesaikan.'}
            </p>
          </div>
        </header>

        {/* Content Body */}
        <div className="p-4 sm:p-6 flex-1 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            
            {/* ========================================================= */}
            {/* TABS FORM COLUMN                                          */}
            {/* ========================================================= */}
            <div className="xl:col-span-6 bg-zinc-900 border border-zinc-800 rounded-2xl p-4 sm:p-6 shadow-xl xl:sticky xl:top-6 xl:max-h-[calc(100vh-120px)] xl:overflow-y-auto">
              
              {/* Form Title */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-800">
                <div className="flex items-center gap-2.5">
                  {activeTab === 'products' && (
                    <>
                      {editingProduct ? <Pencil className="text-amber-400 size-5" /> : <PlusCircle className="text-amber-400 size-5" />}
                      <h2 className="text-lg font-bold text-zinc-200">{editingProduct ? 'Ubah Data Produk' : 'Tambah Produk Baru'}</h2>
                    </>
                  )}
                  {activeTab === 'testimonials' && (
                    <>
                      {editingTestimonial ? <Pencil className="text-amber-400 size-5" /> : <PlusCircle className="text-amber-400 size-5" />}
                      <h2 className="text-lg font-bold text-zinc-200">{editingTestimonial ? 'Ubah Testimoni' : 'Tambah Testimoni Baru'}</h2>
                    </>
                  )}
                  {activeTab === 'showcases' && (
                    <>
                      {editingCompletedCase ? <Pencil className="text-amber-400 size-5" /> : <PlusCircle className="text-amber-400 size-5" />}
                      <h2 className="text-lg font-bold text-zinc-200">{editingCompletedCase ? 'Ubah Dokumentasi Proyek' : 'Tambah Dokumentasi Baru'}</h2>
                    </>
                  )}
                </div>

                {/* Cancel Buttons */}
                {activeTab === 'products' && editingProduct && (
                  <button onClick={resetAllForms} type="button" className="text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1 uppercase tracking-wider bg-red-950/20 px-2.5 py-1 rounded-lg border border-red-900/30 transition-all cursor-pointer">
                    <XCircle className="size-3.5" /> Batal Edit
                  </button>
                )}
                {activeTab === 'testimonials' && editingTestimonial && (
                  <button onClick={resetAllForms} type="button" className="text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1 uppercase tracking-wider bg-red-950/20 px-2.5 py-1 rounded-lg border border-red-900/30 transition-all cursor-pointer">
                    <XCircle className="size-3.5" /> Batal Edit
                  </button>
                )}
                {activeTab === 'showcases' && editingCompletedCase && (
                  <button onClick={resetAllForms} type="button" className="text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1 uppercase tracking-wider bg-red-950/20 px-2.5 py-1 rounded-lg border border-red-900/30 transition-all cursor-pointer">
                    <XCircle className="size-3.5" /> Batal Edit
                  </button>
                )}
              </div>

              {/* Notification Banner */}
              {success && (
                <div className="mb-6 p-4 rounded-lg bg-emerald-950/30 border border-emerald-900/60 text-emerald-400 flex items-start gap-3 animate-fade-in">
                  <CheckCircle2 className="size-5 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <span className="font-semibold">Sukses!</span> Data berhasil disimpan ke database.
                  </div>
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 rounded-lg bg-red-950/30 border border-red-900/60 text-red-400 flex items-start gap-3 animate-shake">
                  <AlertTriangle className="size-5 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <span className="font-semibold">Kesalahan:</span> {error}
                  </div>
                </div>
              )}

              {/* TAB 1: PRODUCT FORM */}
              {activeTab === 'products' && (
                <form onSubmit={handleProductSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                      Nama Unit / Suku Cadang
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      disabled={loading}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Excavator Komatsu PC200-8 Rebuild"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 placeholder-zinc-700 outline-none transition-all focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="brand" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                        Merek Alat Berat
                      </label>
                      <select
                        id="brand"
                        disabled={loading}
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 outline-none transition-all focus:border-amber-500 focus:ring-1 focus:ring-amber-500 cursor-pointer"
                      >
                        <option value="Komatsu">Komatsu</option>
                        <option value="CAT">CAT (Caterpillar)</option>
                        <option value="Hitachi">Hitachi</option>
                        <option value="Kobelco">Kobelco</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="category" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                        Kategori Bidang / Unit
                      </label>
                      <select
                        id="category"
                        disabled={loading}
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 outline-none transition-all focus:border-amber-500 focus:ring-1 focus:ring-amber-500 cursor-pointer"
                      >
                        <option value="Excavator">Excavator</option>
                        <option value="Bulldozer">Bulldozer</option>
                        <option value="Wheel Loader">Wheel Loader</option>
                        <option value="Sparepart Mesin">Sparepart Mesin</option>
                        <option value="Jasa Overhaul">Jasa Overhaul</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="condition" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                        Kondisi Unit
                      </label>
                      <select
                        id="condition"
                        disabled={loading}
                        value={condition}
                        onChange={(e) => setCondition(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 outline-none transition-all focus:border-amber-500 focus:ring-1 focus:ring-amber-500 cursor-pointer"
                      >
                        <option value="Baru">Baru</option>
                        <option value="Bekas">Bekas</option>
                        <option value="Rekondisi">Rekondisi</option>
                        <option value="Overhaul">Overhaul</option>
                        <option value="Siap Pakai">Siap Pakai</option>
                        <option value="Custom">Custom / Lainnya</option>
                      </select>
                    </div>

                    {condition === 'Custom' && (
                      <div>
                        <label htmlFor="customCondition" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                          Kondisi Kustom
                        </label>
                        <input
                          id="customCondition"
                          type="text"
                          required
                          disabled={loading}
                          value={customCondition}
                          onChange={(e) => setCustomCondition(e.target.value)}
                          placeholder="Masukkan kondisi manual..."
                          className="w-full bg-zinc-950 border border-zinc-850 rounded-lg px-4 py-2.5 text-zinc-200 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                        />
                      </div>
                    )}
                  </div>

                  {/* Featured options */}
                  <div className="p-4 rounded-xl bg-zinc-950/40 border border-zinc-800/80 space-y-4">
                    <div className="flex items-center gap-3">
                      <input
                        id="isFeatured"
                        type="checkbox"
                        disabled={loading}
                        checked={isFeatured}
                        onChange={(e) => setIsFeatured(e.target.checked)}
                        className="size-4 rounded border-zinc-800 text-amber-500 focus:ring-amber-500 bg-zinc-950 cursor-pointer"
                      />
                      <label htmlFor="isFeatured" className="text-sm font-semibold text-zinc-300 cursor-pointer select-none">
                        Jadikan Unit Unggulan (Spotlight)
                      </label>
                    </div>

                    {isFeatured && (
                      <div className="animate-fade-in">
                        <label htmlFor="featuredOrder" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                          Prioritas Urutan Unggulan (Angka Lebih Kecil = Lebih Utama)
                        </label>
                        <input
                          id="featuredOrder"
                          type="number"
                          disabled={loading}
                          value={featuredOrder}
                          onChange={(e) => setFeaturedOrder(parseIntSafe(e.target.value, 999))}
                          placeholder="Contoh: 1, 2, 3..."
                          className="w-32 bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-zinc-200 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <label htmlFor="description" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                      Deskripsi Spesifikasi
                    </label>
                    <textarea
                      id="description"
                      rows={4}
                      disabled={loading}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Tuliskan spesifikasi suku cadang, kecocokan model, lokasi workshop, dan garansi..."
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 placeholder-zinc-700 outline-none transition-all focus:border-amber-500 focus:ring-1 focus:ring-amber-500 resize-y"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                      Foto Produk / Gambar Unit {editingProduct && <span className="text-[10px] text-zinc-500 normal-case">(opsional)</span>}
                    </label>
                    <div
                      onDragOver={handleDragOver}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`w-full bg-zinc-950 border border-dashed rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer transition-all duration-200 group ${
                        imagePreview ? 'border-amber-500/60 bg-amber-500/5' : 'border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      <input ref={fileInputRef} type="file" id="image" accept="image/*" onChange={handleImageChange} className="hidden" />
                      {imagePreview ? (
                        <div className="w-full flex flex-col items-center gap-4">
                          <img src={imagePreview} alt="Pratinjau" className="max-h-48 rounded-lg object-contain border border-zinc-800" />
                          <div className="text-center">
                            <p className="text-xs font-semibold text-zinc-300 truncate max-w-xs">{image ? image.name : 'Gambar saat ini'}</p>
                            <p className="text-[10px] text-zinc-500 mt-1">Klik atau seret file baru untuk mengganti</p>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center space-y-2">
                          <div className="inline-flex p-3 bg-zinc-900 border border-zinc-800 text-zinc-500 group-hover:text-amber-400 rounded-xl transition-all">
                            <ImageIcon className="size-6" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-zinc-300">Pilih atau Seret Foto / Gambar</p>
                            <p className="text-xs text-zinc-500 mt-1">Mendukung PNG, JPG, JPEG hingga 5MB</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-amber-400 hover:bg-amber-500 text-zinc-950 font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-205 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none shadow-[0_4px_14px_rgba(251,191,36,0.2)]"
                  >
                    {loading ? <Loader2 className="size-5 animate-spin" /> : editingProduct ? 'Simpan Perubahan' : 'Tambahkan ke Katalog'}
                  </button>
                </form>
              )}

              {/* TAB 2: TESTIMONIAL FORM */}
              {activeTab === 'testimonials' && (
                <form onSubmit={handleTestimonialSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="testName" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                      Nama Pelanggan
                    </label>
                    <input
                      id="testName"
                      type="text"
                      required
                      disabled={loading}
                      value={testName}
                      onChange={(e) => setTestName(e.target.value)}
                      placeholder="Contoh: Bapak Hidayat S."
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 placeholder-zinc-700 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="testCompany" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                        Perusahaan / Instansi
                      </label>
                      <input
                        id="testCompany"
                        type="text"
                        required
                        disabled={loading}
                        value={testCompany}
                        onChange={(e) => setTestCompany(e.target.value)}
                        placeholder="Contoh: PT Trans Borneo Logistics"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 placeholder-zinc-700 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div>
                      <label htmlFor="testRole" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                        Jabatan / Posisi
                      </label>
                      <input
                        id="testRole"
                        type="text"
                        required
                        disabled={loading}
                        value={testRole}
                        onChange={(e) => setTestRole(e.target.value)}
                        placeholder="Contoh: Logistics Manager"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 placeholder-zinc-700 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="testQuote" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                      Kutipan Umpan Balik (Testimonial)
                    </label>
                    <textarea
                      id="testQuote"
                      rows={4}
                      required
                      disabled={loading}
                      value={testQuote}
                      onChange={(e) => setTestQuote(e.target.value)}
                      placeholder="Ketik ulasan atau testimoni positif dari pelanggan mengenai pelayanan HeavyAutotech..."
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 placeholder-zinc-700 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 resize-y"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-amber-400 hover:bg-amber-500 text-zinc-950 font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-205 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none shadow-[0_4px_14px_rgba(251,191,36,0.2)]"
                  >
                    {loading ? <Loader2 className="size-5 animate-spin" /> : editingTestimonial ? 'Simpan Perubahan Testimoni' : 'Simpan Testimoni Baru'}
                  </button>
                </form>
              )}

              {/* TAB 3: SHOWCASE (COMPLETED CASE) FORM */}
              {activeTab === 'showcases' && (
                <form onSubmit={handleCompletedCaseSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="caseTitle" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                      Judul Proyek Rekondisi / Overhaul
                    </label>
                    <input
                      id="caseTitle"
                      type="text"
                      required
                      disabled={loading}
                      value={caseTitle}
                      onChange={(e) => setCaseTitle(e.target.value)}
                      placeholder="Contoh: Overhaul Engine Komatsu PC200-8"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 placeholder-zinc-700 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="caseCategory" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                        Kategori Proyek
                      </label>
                      <select
                        id="caseCategory"
                        disabled={loading}
                        value={caseCategory}
                        onChange={(e) => setCaseCategory(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 cursor-pointer"
                      >
                        <option value="Engine Overhaul">Engine Overhaul</option>
                        <option value="Sistem Elektrikal">Sistem Elektrikal</option>
                        <option value="Sistem Hidrolik">Sistem Hidrolik</option>
                        <option value="Rekondisi Total">Rekondisi Total</option>
                        <option value="Troubleshooting">Troubleshooting</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="caseStats" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                        Statistik Kerja (Durasi / Garansi)
                      </label>
                      <input
                        id="caseStats"
                        type="text"
                        required
                        disabled={loading}
                        value={caseStats}
                        onChange={(e) => setCaseStats(e.target.value)}
                        placeholder="Contoh: Durasi: 4 Hari | Garansi: 6 Bulan"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 placeholder-zinc-700 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="caseDescription" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                      Deskripsi Pengerjaan Teknik
                    </label>
                    <textarea
                      id="caseDescription"
                      rows={4}
                      required
                      disabled={loading}
                      value={caseDescription}
                      onChange={(e) => setCaseDescription(e.target.value)}
                      placeholder="Terangkan masalah mesin/arm awal, langkah perbaikan, suku cadang yang diganti, serta kalibrasi hasil akhir..."
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 placeholder-zinc-700 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 resize-y"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                      Foto Hasil Pekerjaan Proyek {editingCompletedCase && <span className="text-[10px] text-zinc-500 normal-case">(opsional)</span>}
                    </label>
                    <div
                      onDragOver={handleDragOver}
                      onDrop={handleCaseDrop}
                      onClick={() => caseFileInputRef.current?.click()}
                      className={`w-full bg-zinc-950 border border-dashed rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer transition-all duration-200 group ${
                        caseImagePreview ? 'border-amber-500/60 bg-amber-500/5' : 'border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      <input ref={caseFileInputRef} type="file" id="caseImage" accept="image/*" onChange={handleCaseImageChange} className="hidden" />
                      {caseImagePreview ? (
                        <div className="w-full flex flex-col items-center gap-4">
                          <img src={caseImagePreview} alt="Pratinjau Proyek" className="max-h-48 rounded-lg object-contain border border-zinc-800" />
                          <div className="text-center">
                            <p className="text-xs font-semibold text-zinc-300 truncate max-w-xs">{caseImage ? caseImage.name : 'Gambar saat ini'}</p>
                            <p className="text-[10px] text-zinc-500 mt-1">Klik atau seret file baru untuk mengganti</p>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center space-y-2">
                          <div className="inline-flex p-3 bg-zinc-900 border border-zinc-800 text-zinc-500 group-hover:text-amber-400 rounded-xl transition-all">
                            <ImageIcon className="size-6" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-zinc-300">Pilih atau Seret Foto Pekerjaan</p>
                            <p className="text-xs text-zinc-500 mt-1">Mendukung PNG, JPG, JPEG hingga 5MB</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-amber-400 hover:bg-amber-500 text-zinc-950 font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-205 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none shadow-[0_4px_14px_rgba(251,191,36,0.2)]"
                  >
                    {loading ? <Loader2 className="size-5 animate-spin" /> : editingCompletedCase ? 'Simpan Perubahan Proyek' : 'Simpan Proyek Baru'}
                  </button>
                </form>
              )}
            </div>

            {/* ========================================================= */}
            {/* TABS LIST COLUMN                                          */}
            {/* ========================================================= */}
            <div className="xl:col-span-6 bg-zinc-900 border border-zinc-800 rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col h-auto xl:h-full xl:max-h-[820px]">
              
              {/* List Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-800 shrink-0">
                <div className="flex items-center gap-2.5">
                  {activeTab === 'products' && (
                    <>
                      <Package className="text-zinc-400 size-5" />
                      <h2 className="text-lg font-bold text-zinc-200">Daftar Produk ({productList.length})</h2>
                    </>
                  )}
                  {activeTab === 'testimonials' && (
                    <>
                      <MessageSquare className="text-zinc-400 size-5" />
                      <h2 className="text-lg font-bold text-zinc-200">Daftar Testimoni ({testimonialList.length})</h2>
                    </>
                  )}
                  {activeTab === 'showcases' && (
                    <>
                      <Briefcase className="text-zinc-400 size-5" />
                      <h2 className="text-lg font-bold text-zinc-200">Daftar Proyek ({completedCaseList.length})</h2>
                    </>
                  )}
                </div>
                <span className="text-xs font-semibold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-full">
                  Katalog Aktif
                </span>
              </div>

              {/* Scrollable List Body */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                
                {/* 1. PRODUCTS TAB */}
                {activeTab === 'products' && (
                  productList && productList.length > 0 ? (
                    productList.map((product) => (
                      <div key={product.id} className="bg-zinc-950 border border-zinc-800 hover:border-zinc-700/80 p-4 rounded-xl flex flex-col sm:flex-row gap-4 transition-all duration-200 group relative">
                        <div className="flex gap-4 items-center sm:items-start flex-1 min-w-0">
                          <div className="size-16 rounded-lg bg-zinc-900 border border-zinc-800 overflow-hidden shrink-0 flex items-center justify-center relative">
                            {product.image_url ? (
                              <img src={product.image_url} alt={product.name} className="size-full object-contain p-1" />
                            ) : (
                              <ImageIcon className="size-6 text-zinc-700" />
                            )}
                          </div>
                          <div className="min-w-0 flex-1 flex flex-col justify-between py-0.5">
                            <div>
                              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded border border-zinc-800 bg-zinc-900 text-zinc-400 uppercase tracking-wide">{product.brand}</span>
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded border border-amber-500/25 bg-amber-500/5 text-amber-400 uppercase tracking-wide">{product.category}</span>
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded border border-zinc-750 bg-zinc-800 text-zinc-300 uppercase tracking-wide">{product.condition}</span>
                                {product.is_featured && (
                                  <span className="text-[9px] font-black px-1.5 py-0.5 rounded border border-amber-400/30 bg-amber-400/10 text-amber-300 uppercase tracking-wide">Featured #{product.featured_order}</span>
                                )}
                              </div>
                              <h3 className="font-semibold text-sm text-zinc-200 truncate group-hover:text-amber-400 transition-colors">{product.name}</h3>
                              <p className="text-xs text-zinc-500 line-clamp-2 mt-1">{product.description || 'Tidak ada deskripsi.'}</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex sm:absolute sm:right-4 sm:top-1/2 sm:-translate-y-1/2 items-center gap-2 self-end sm:self-auto pt-2 sm:pt-0 border-t border-zinc-900 sm:border-0 w-full sm:w-auto justify-end shrink-0">
                          <button onClick={() => startEditingProduct(product)} disabled={deleteLoadingId === product.id || loading} className="flex-1 sm:flex-initial p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-amber-400 transition-all cursor-pointer flex items-center justify-center gap-1.5 text-xs font-semibold sm:text-sm">
                            <Pencil className="size-4" />
                            <span className="sm:hidden">Edit</span>
                          </button>
                          <button onClick={() => handleDeleteProduct(product.id)} disabled={deleteLoadingId === product.id || loading} className="flex-1 sm:flex-initial p-2 rounded-lg bg-red-950/20 hover:bg-red-900 border border-red-900/30 text-red-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5 text-xs font-semibold sm:text-sm">
                            {deleteLoadingId === product.id ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                            <span className="sm:hidden">Hapus</span>
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 border border-zinc-800 rounded-xl bg-zinc-950/40">
                      <Package className="size-12 text-zinc-700 mx-auto mb-3" />
                      <p className="text-sm font-semibold text-zinc-400">Katalog Masih Kosong</p>
                      <p className="text-xs text-zinc-600 mt-1">Silakan gunakan form untuk mengisi data produk sparepart pertama Anda.</p>
                    </div>
                  )
                )}

                {/* 2. TESTIMONIALS TAB */}
                {activeTab === 'testimonials' && (
                  testimonialList && testimonialList.length > 0 ? (
                    testimonialList.map((test) => (
                      <div key={test.id} className="bg-zinc-950 border border-zinc-800 hover:border-zinc-700/80 p-4 rounded-xl flex flex-col sm:flex-row gap-4 transition-all duration-200 group relative">
                        <div className="flex gap-4 items-start flex-1 min-w-0">
                          <div className="size-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 text-zinc-500 font-bold uppercase">
                            {test.name.charAt(0)}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-col">
                              <h3 className="font-semibold text-sm text-zinc-200">{test.name}</h3>
                              <span className="text-[10px] text-zinc-500 font-medium">{test.role} di {test.company}</span>
                              <p className="text-xs text-zinc-400 italic mt-2 line-clamp-2">"{test.quote}"</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex sm:absolute sm:right-4 sm:top-1/2 sm:-translate-y-1/2 items-center gap-2 self-end sm:self-auto pt-2 sm:pt-0 border-t border-zinc-900 sm:border-0 w-full sm:w-auto justify-end shrink-0">
                          <button onClick={() => startEditingTestimonial(test)} disabled={deleteLoadingId === test.id || loading} className="flex-1 sm:flex-initial p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-amber-400 transition-all cursor-pointer flex items-center justify-center gap-1.5 text-xs font-semibold sm:text-sm">
                            <Pencil className="size-4" />
                            <span className="sm:hidden">Edit</span>
                          </button>
                          <button onClick={() => handleDeleteTestimonial(test.id)} disabled={deleteLoadingId === test.id || loading} className="flex-1 sm:flex-initial p-2 rounded-lg bg-red-950/20 hover:bg-red-900 border border-red-900/30 text-red-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5 text-xs font-semibold sm:text-sm">
                            {deleteLoadingId === test.id ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                            <span className="sm:hidden">Hapus</span>
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 border border-zinc-800 rounded-xl bg-zinc-950/40">
                      <MessageSquare className="size-12 text-zinc-700 mx-auto mb-3" />
                      <p className="text-sm font-semibold text-zinc-400">Belum Ada Testimoni</p>
                      <p className="text-xs text-zinc-600 mt-1">Gunakan formulir untuk menambahkan testimoni pelanggan pertama Anda.</p>
                    </div>
                  )
                )}

                {/* 3. SHOWCASES TAB */}
                {activeTab === 'showcases' && (
                  completedCaseList && completedCaseList.length > 0 ? (
                    completedCaseList.map((c) => (
                      <div key={c.id} className="bg-zinc-950 border border-zinc-800 hover:border-zinc-700/80 p-4 rounded-xl flex flex-col sm:flex-row gap-4 transition-all duration-200 group relative">
                        <div className="flex gap-4 items-center sm:items-start flex-1 min-w-0">
                          <div className="size-16 rounded-lg bg-zinc-900 border border-zinc-800 overflow-hidden shrink-0 flex items-center justify-center relative">
                            {c.image_url ? (
                              <img src={c.image_url} alt={c.title} className="size-full object-contain p-1" />
                            ) : (
                              <ImageIcon className="size-6 text-zinc-700" />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div>
                              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded border border-amber-500/25 bg-amber-500/5 text-amber-400 uppercase tracking-wide">{c.category}</span>
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded border border-zinc-800 bg-zinc-900 text-zinc-500 tracking-wide">{c.stats}</span>
                              </div>
                              <h3 className="font-semibold text-sm text-zinc-200 truncate group-hover:text-amber-400 transition-colors">{c.title}</h3>
                              <p className="text-xs text-zinc-500 line-clamp-2 mt-1">{c.description}</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex sm:absolute sm:right-4 sm:top-1/2 sm:-translate-y-1/2 items-center gap-2 self-end sm:self-auto pt-2 sm:pt-0 border-t border-zinc-900 sm:border-0 w-full sm:w-auto justify-end shrink-0">
                          <button onClick={() => startEditingCompletedCase(c)} disabled={deleteLoadingId === c.id || loading} className="flex-1 sm:flex-initial p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-amber-400 transition-all cursor-pointer flex items-center justify-center gap-1.5 text-xs font-semibold sm:text-sm">
                            <Pencil className="size-4" />
                            <span className="sm:hidden">Edit</span>
                          </button>
                          <button onClick={() => handleDeleteCompletedCase(c.id)} disabled={deleteLoadingId === c.id || loading} className="flex-1 sm:flex-initial p-2 rounded-lg bg-red-950/20 hover:bg-red-900 border border-red-900/30 text-red-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5 text-xs font-semibold sm:text-sm">
                            {deleteLoadingId === c.id ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                            <span className="sm:hidden">Hapus</span>
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 border border-zinc-800 rounded-xl bg-zinc-950/40">
                      <Briefcase className="size-12 text-zinc-700 mx-auto mb-3" />
                      <p className="text-sm font-semibold text-zinc-400">Belum Ada Dokumentasi Proyek</p>
                      <p className="text-xs text-zinc-600 mt-1">Mulai unggah dokumentasi proyek overhaul dan rekondisi alat berat pertama Anda.</p>
                    </div>
                  )
                )}

              </div>
            </div>
            
          </div>
        </div>
      </main>
    </div>
  )
}
