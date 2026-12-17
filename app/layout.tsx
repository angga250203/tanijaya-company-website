import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tani Jaya — Perdagangan Hasil Pertanian",
  description: "Kenali Tani Jaya, mitra petani dan pemasok dalam pengumpulan, perdagangan, pengelolaan, dan distribusi hasil panen sayuran.",
  openGraph: { title: "Tani Jaya — Mitra Perdagangan Hasil Pertanian", description: "Dari lahan petani hingga ke tangan pembeli. Kenali kegiatan dan kemitraan Tani Jaya.", type: "website", locale: "id_ID" },
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="id"><head><link rel="preload" as="image" href="/photos/hero.webp" fetchPriority="high"/></head><body>{children}</body></html>;
}
