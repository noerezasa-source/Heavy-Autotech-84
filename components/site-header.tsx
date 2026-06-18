"use client"

import { useState } from "react"
import { Wrench, Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NAV_LINKS, waLink } from "@/lib/site"

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Wrench className="size-5" />
          </span>
          <span className="font-heading text-lg font-bold tracking-wide uppercase">
            Heavy<span className="text-primary">Autotech</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            size="lg"
            className="font-semibold"
            render={
              <a
                href={waLink("Halo HeavyAutotech, saya butuh bantuan mekanik alat berat.")}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <Phone className="size-4" />
            Hubungi Sekarang
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-10 items-center justify-center rounded-md border border-border text-foreground md:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-2 sm:px-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-3 text-base font-medium text-foreground last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <Button
              size="lg"
              className="my-3 w-full font-semibold"
              render={
                <a
                  href={waLink("Halo HeavyAutotech, saya butuh bantuan mekanik alat berat.")}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <Phone className="size-4" />
              Hubungi Sekarang
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
