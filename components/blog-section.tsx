import Image from "next/image"
import { ArrowRight, Clock } from "lucide-react"

const POSTS = [
  {
    title: "Penyebab Pompa Hidrolik Ekskavator Lemah dan Cara Mengatasinya",
    category: "Hidrolik",
    readTime: "5 menit baca",
    image: "/images/blog-hydraulic.png",
    excerpt:
      "Kenali gejala awal tekanan hidrolik menurun, dari kebocoran seal hingga keausan main pump, beserta langkah pencegahannya.",
  },
  {
    title: "5 Tanda Mesin Diesel Alat Berat Butuh Overhaul Segera",
    category: "Mesin",
    readTime: "6 menit baca",
    image: "/images/blog-engine.png",
    excerpt:
      "Asap berlebih, tenaga drop, dan oli cepat habis bisa jadi sinyal mesin Anda perlu turun mesin. Simak penjelasannya.",
  },
  {
    title: "Cara Merawat Sistem Kelistrikan Agar Unit Tidak Mogok di Lapangan",
    category: "Kelistrikan",
    readTime: "4 menit baca",
    image: "/images/blog-electrical.png",
    excerpt:
      "Perawatan wiring, aki, dan sensor yang tepat dapat mencegah downtime mahal di tengah proyek.",
  },
]

export function BlogSection() {
  return (
    <section id="blog" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold tracking-wide text-primary uppercase">
            Klinik HeavyAutotech
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance uppercase sm:text-4xl">
            Tips &amp; Edukasi Perawatan Alat Berat
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Artikel teknis dari pengalaman lapangan untuk membantu Anda menjaga performa unit.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {POSTS.map((post) => (
            <article
              key={post.title}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/60"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="size-3.5" />
                  {post.readTime}
                </p>
                <h3 className="mt-2 font-heading text-lg leading-tight font-bold text-balance uppercase">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
                <a
                  href="#blog"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  Baca Selengkapnya
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
