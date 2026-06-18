import { Wrench, Phone, Mail, MapPin } from "lucide-react"
import { NAV_LINKS, WHATSAPP_NUMBER } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Wrench className="size-5" />
              </span>
              <span className="font-heading text-lg font-bold tracking-wide uppercase">
                Heavy<span className="text-primary">Autotech</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Jasa mekanik panggilan, toko sparepart, dan edukasi alat berat untuk pemilik
              proyek, mandor, dan perusahaan konstruksi &amp; tambang di Indonesia.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold tracking-wide uppercase">Navigasi</h3>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold tracking-wide uppercase">Kontak</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="size-4 text-primary" />
                +{WHATSAPP_NUMBER}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-primary" />
                halo@heavyautotech.id
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                Melayani area proyek &amp; tambang seluruh Indonesia
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} HeavyAutotech. Seluruh hak cipta dilindungi.
        </div>
      </div>
    </footer>
  )
}
