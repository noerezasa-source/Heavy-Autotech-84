import { Cog, Droplets, Zap, CalendarCheck, MapPin } from "lucide-react"

const SERVICES = [
  {
    icon: Cog,
    title: "Overhaul Mesin",
    desc: "Pembongkaran dan rekondisi menyeluruh mesin diesel alat berat agar kembali bertenaga penuh.",
  },
  {
    icon: Droplets,
    title: "Troubleshooting Hidrolik",
    desc: "Diagnosa kebocoran, tekanan lemah, dan gerakan attachment yang tidak responsif.",
  },
  {
    icon: Zap,
    title: "Perbaikan Kelistrikan (Wiring)",
    desc: "Penanganan korsleting, sensor error, dan perbaikan sistem wiring harness unit.",
  },
  {
    icon: CalendarCheck,
    title: "Perawatan Berkala",
    desc: "Servis rutin terjadwal untuk menjaga performa dan mencegah kerusakan tak terduga.",
  },
]

export function ServicesSection() {
  return (
    <section id="layanan" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold tracking-wide text-primary uppercase">
            Jasa Mekanik Panggilan
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance uppercase sm:text-4xl">
            Layanan Yang Kami Tangani
          </h2>
          <p className="mt-4 flex items-center gap-2 text-base text-muted-foreground">
            <MapPin className="size-5 shrink-0 text-primary" />
            Melayani panggilan ke lokasi proyek &amp; tambang.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/60"
            >
              <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon className="size-6" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold uppercase">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
