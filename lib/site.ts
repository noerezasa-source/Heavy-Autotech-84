// Central place to manage contact details. Ganti nomor ini dengan nomor asli.
export const WHATSAPP_NUMBER = "6281234567890"

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const NAV_LINKS = [
  { label: "Layanan", href: "#layanan" },
  { label: "Sparepart", href: "#sparepart" },
  { label: "Profil Mekanik", href: "#profil" },
  { label: "Klinik", href: "#blog" },
] as const
