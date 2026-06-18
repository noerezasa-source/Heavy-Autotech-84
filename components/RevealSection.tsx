'use client'

import React from 'react'

interface RevealSectionProps {
  children: React.ReactNode
  className?: string
  id?: string
}

export default function RevealSection({
  children,
  className = '',
  id,
}: RevealSectionProps) {
  return (
    <section id={id} className={className}>
      {children}
    </section>
  )
}
