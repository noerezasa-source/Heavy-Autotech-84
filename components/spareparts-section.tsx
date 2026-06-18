import Image from "next/image"
import { MessageCircle, PackageCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { waLink } from "@/lib/site"

const PARTS = [
  {
    name: "Seal Kit Hydraulic",
    machine: "Komatsu PC200",
    category: "Hidrolik",
    image: "/images/seal-kit.png",
    stock: "Ready Stock",
  },
  {
    name: "Filter Oli Heavy Duty",
    machine: "Caterpillar 320D",
    category: "Filter & Pelumas",
    image: "/images/oil-filter.png",
    stock: "Ready Stock",
  },
  {
    name: "Main Pump Assembly",
    machine: "Hitachi ZX200",
    category: "Hidrolik",
    image: "/images/main-pump.png",
    stock: "Indent",
  },
  {
    name: "Filter Oli Heavy Duty",
    machine: "Komatsu D85ESS",
    category: "Filter & Pelumas",
    image: "/images/oil-filter.png",
    stock: "Ready Stock",
  },
]

export function SparepartsSection() {
  return (
    <section id="sparepart" className="border-t border-border bg-card/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold tracking-wide text-primary uppercase">
              Toko Sparepart
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance uppercase sm:text-4xl">
              Suku Cadang Unggulan
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Suku cadang berkualitas untuk berbagai merk alat berat. Cek ketersediaan
              langsung lewat WhatsApp.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PARTS.map((part, i) => (
            <article
              key={`${part.name}-${i}`}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-background"
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                <Image
                  src={part.image || "/placeholder.svg"}
                  alt={part.name}
                  fill
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur">
                  {part.category}
                </span>
                <span
                  className={`absolute top-3 right-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    part.stock === "Ready Stock"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  <PackageCheck className="size-3" />
                  {part.stock}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-heading text-base font-bold uppercase">{part.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">Untuk: {part.machine}</p>
                <Button
                  className="mt-4 w-full font-semibold"
                  render={
                    <a
                      href={waLink(
                        `Halo HeavyAutotech, saya mau tanya stok untuk "${part.name}" (${part.machine}).`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  <MessageCircle className="size-4" />
                  Tanya Stok lewat WA
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
