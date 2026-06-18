'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Wrench, Mail, Lock, ShieldAlert, Loader2, ArrowLeft } from 'lucide-react'
import { loginAction } from './actions'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const res = await loginAction(email, password)
      if (res.success) {
        // Refresh routing agar middleware mendeteksi auth terbaru
        router.push('/admin')
        router.refresh()
      } else {
        setError(res.error || 'Email atau password salah.')
        setLoading(false)
      }
    } catch (err) {
      setError('Terjadi kesalahan koneksi. Silakan coba kembali.')
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-zinc-950 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background Decorative Grid - Industrial style */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-25"></div>

      {/* Safety Stripe Accent Line */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-[repeating-linear-gradient(-45deg,#fbbf24,#fbbf24_10px,#09090b_10px,#09090b_20px)] shadow-[0_2px_10px_rgba(251,191,36,0.3)]"></div>

      <div className="w-full max-w-md z-10">
        {/* Kembali ke Beranda */}
        <div className="mb-6 flex justify-start">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-amber-400 transition-colors uppercase tracking-widest group"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            Kembali ke Beranda
          </Link>
        </div>

        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-0.5 rounded-2xl bg-zinc-900 border border-zinc-850 mb-3 shadow-[0_0_20px_rgba(251,191,36,0.15)] overflow-hidden w-16 h-16">
            <img src="/images/logo.png" alt="Heavy Autotech Logo" className="w-full h-full object-cover rounded-xl" />
          </div>
          <h1 className="font-heading text-4xl font-extrabold tracking-wider text-zinc-100 uppercase">
            Heavy<span className="text-amber-400">Autotech</span>
          </h1>
          <p className="text-zinc-500 text-xs tracking-widest uppercase mt-1">
            Portal Jasa Mekanik & Suku Cadang Alat Berat
          </p>
        </div>

        {/* Card Form */}
        <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-8 shadow-2xl backdrop-blur-md">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-zinc-200">
              Admin Authentication
            </h2>
            <p className="text-sm text-zinc-500">
              Masuk untuk mengelola produk sparepart dan konten blog.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-950/40 border border-red-900/60 text-red-400 flex items-start gap-3 animate-shake">
              <ShieldAlert className="size-5 shrink-0 mt-0.5" />
              <div className="text-sm">
                <span className="font-semibold">Gagal Masuk:</span> {error}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2"
              >
                Alamat Email
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-600">
                  <Mail className="size-5" />
                </span>
                <input
                  id="email"
                  type="email"
                  required
                  disabled={loading}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@heavyautotech.com"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2.5 pl-10 pr-4 text-zinc-200 placeholder-zinc-700 outline-none transition-all focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider"
                >
                  Kata Sandi
                </label>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-600">
                  <Lock className="size-5" />
                </span>
                <input
                  id="password"
                  type="password"
                  required
                  disabled={loading}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2.5 pl-10 pr-4 text-zinc-200 placeholder-zinc-700 outline-none transition-all focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-400 hover:bg-amber-500 text-zinc-950 font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none shadow-[0_4px_14px_rgba(251,191,36,0.2)]"
            >
              {loading ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  Mengotentikasi...
                </>
              ) : (
                'Masuk Dashboard'
              )}
            </button>
          </form>
        </div>

        {/* Footer Area */}
        <p className="text-center text-xs text-zinc-600 mt-8">
          &copy; {new Date().getFullYear()} HeavyAutotech. All rights reserved.
        </p>
      </div>
    </main>
  )
}
