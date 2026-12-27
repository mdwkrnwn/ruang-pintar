export const BUSINESS = {
  name: "RuangPintar",
  tagline: "Teman Belajar, Pendamping Prestasi",
  whatsapp: "6289687548377  ",
  price: 50000,
  experience: "3+ tahun",
  serviceArea: "Bangil, Beji, dan sekitarnya",
};

export const NAV_LINKS = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Program", href: "#program" },
  { label: "Harga", href: "#harga" },
  { label: "Kontak", href: "#kontak" },
];

export function getWhatsAppLink(message: string) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}
