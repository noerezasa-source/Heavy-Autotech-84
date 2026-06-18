'use client'

import React from 'react'
import Image from 'next/image'

interface BentoCardProps {
  children: React.ReactNode
  className?: string
  spanClass?: string
  bgImage?: string
}

export default function BentoCard({
  children,
  className = '',
  spanClass = '',
  bgImage,
}: BentoCardProps) {
  return (
    <div
      className={`relative group bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:border-amber-500 hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between ${spanClass} ${className}`}
    >
      {/* Background Image if provided (with subtle transparency and white overlay) */}
      {bgImage && (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <Image
            src={bgImage}
            alt="Card Background"
            fill
            sizes="(max-w-768px) 100vw, 33vw"
            className="object-cover opacity-5 group-hover:opacity-10 group-hover:scale-105 transition-all duration-500 grayscale"
          />
          {/* Subtle light overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/95 to-transparent" />
        </div>
      )}

      {/* Card Content wrapper */}
      <div className="relative z-10 size-full p-6 sm:p-8 flex flex-col justify-between h-full">
        {children}
      </div>
    </div>
  )
}
