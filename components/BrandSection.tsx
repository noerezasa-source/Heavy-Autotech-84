'use client'

import React from 'react'

export default function BrandSection() {
  const brands = [
    { name: 'CAT', url: '/images/logos/cat.png?v=2', bg: 'bg-zinc-950 border-zinc-800' },
    { name: 'Komatsu', url: '/images/logos/komatsu.png?v=2', bg: 'bg-white border-zinc-200' },
    { name: 'Hitachi', url: '/images/logos/hitachi.png?v=2', bg: 'bg-white border-zinc-200' },
    { name: 'Kobelco', url: '/images/logos/kobelco.png?v=2', bg: 'bg-white border-zinc-200' },
  ]

  return (
    <section className="border-t border-zinc-200 bg-zinc-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-[10px] text-amber-600 font-extrabold uppercase tracking-[0.25em] block mb-2">
            Merek Terpopuler
          </span>
          <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-zinc-900 leading-none">
            DUKUNGAN SPAREPART BERBAGAI MEREK
          </h2>
          <div className="w-10 h-1 bg-amber-500 mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className={`flex items-center justify-center h-24 md:h-28 rounded-xl border p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${brand.bg}`}
            >
              <img
                src={brand.url}
                alt={brand.name}
                className="w-full h-full object-contain transition-all duration-300 cursor-pointer"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  const parent = e.currentTarget.parentElement
                  if (parent) {
                    const fallback = document.createElement('span')
                    fallback.className = `text-base font-black uppercase tracking-wider transition-colors duration-300 ${
                      brand.name === 'CAT' ? 'text-white hover:text-amber-400' : 'text-zinc-400 hover:text-amber-500'
                    }`
                    fallback.innerText = brand.name
                    parent.appendChild(fallback)
                  }
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

