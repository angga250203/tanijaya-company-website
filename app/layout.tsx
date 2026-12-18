import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import Link from "next/link";
import Brand from "@/components/Brand";
import Header from "@/components/Header";
import { AnimationProvider } from "@/components/Interactions";
import { StructuredData } from "@/components/Common";
import { contact, navigation, pickupPath } from "@/lib/content";
import { absoluteUrl, baseUrl, businessId } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: baseUrl,
  applicationName: "Tani Jaya",
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-video-preview": -1, "max-snippet": -1 },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <head>
        <link
          rel="preload"
          href="/fonts/poppins-latin-400-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/poppins-latin-600-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <StructuredData
          data={{
            "@type": "LocalBusiness",
            "@id": businessId,
            description:
              "Perdagangan dan distribusi sayuran segar di Candipuro, Lumajang, dengan layanan penjemputan hasil panen gratis di wilayah Candipuro.",
            address: { "@type": "PostalAddress", ...contact.postalAddress },
            hasMap: contact.map,
            image: absoluteUrl("/photos/lembah.webp"),
            name: "Tani Jaya",
            url: absoluteUrl("/"),
            logo: absoluteUrl("/leaf.png"),
            ...(contact.phone ? { telephone: "+" + contact.phone } : {}),
            email: contact.email,
          }}
        />
        <AnimationProvider>
          <a className="skip-link" href="#utama">
            Langsung ke konten
          </a>
          <Header />
          <main id="utama">{children}</main>
          <footer>
            <div className="shell">
              <div className="footer-top">
                <div>
                  <Brand />
                  <p>Pengumpulan, perdagangan, dan distribusi hasil pertanian.</p>
                </div>
                <address className="footer-contact">
                  <a href={contact.map} target="_blank" rel="noopener noreferrer">
                    <MapPin aria-hidden="true" size={18} />
                    <span>{contact.address}</span>
                  </a>
                  <a href={"mailto:" + contact.email}>
                    <Mail aria-hidden="true" size={18} />
                    <span>{contact.email}</span>
                  </a>
                </address>
                <nav aria-label="Navigasi footer">
                  {navigation.map(([title, url]) => (
                    <Link key={url} href={url}>
                      {title}
                    </Link>
                  ))}
                  <Link href={pickupPath}>Jemput Panen</Link>
                  <Link href="/kontak/">Kontak</Link>
                </nav>
              </div>
              <div className="footer-end">
                © {new Date().getFullYear()} Tani Jaya<span>Perdagangan Hasil Pertanian</span>
              </div>
            </div>
          </footer>
        </AnimationProvider>
      </body>
    </html>
  );
}
