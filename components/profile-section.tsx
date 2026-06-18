import Image from "next/image"
import { Award, Wrench, Zap, BadgeCheck } from "lucide-react"

const STATS = [
  { icon: Award, value: "20+", label: "Tahun Pengalaman" },
  { icon: Wrench, value: "500+", label: "Alat Berat Ditangani" },
  { icon: Zap, value: "24 Jam", label: "Respon Cepat" },
]

export function ProfileSection() {
  return (
    <section id="profil" className="border-t border-border bg-card/40 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            className="absolute -top-3 -left-3 h-24 w-24 rounded-tl-xl border-t-4 border-l-4 border-primary"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border">
            <Image
              src="/images/mekanik.png"
              alt="Mekanik senior HeavyAutotech di lokasi proyek"
              fill
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-5">
              <p className="font-heading text-xl font-bold uppercase">Pak Surya</p>
              <p className="text-sm text-muted-foreground">Kepala Mekanik &amp; Pendiri</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div>
          <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-primary uppercase">
            <BadgeCheck className="size-4" />
            Ditangani Langsung Oleh Ahlinya
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance uppercase sm:text-4xl">
            Mekanik Senior Dengan Jam Terbang Tinggi
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Dengan pengalaman lebih dari dua dekade turun langsung ke proyek konstruksi dan
            tambang, kami memahami betul karakter setiap unit alat berat — mulai dari sistem
            hidrolik, mesin diesel, hingga kelistrikan. Setiap penanganan dikerjakan dengan
            ketelitian, kejujuran, dan standar keselamatan kerja.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-background p-5 text-center"
              >
                <stat.icon className="mx-auto size-6 text-primary" />
                <dt className="mt-3 font-heading text-3xl font-bold">{stat.value}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
