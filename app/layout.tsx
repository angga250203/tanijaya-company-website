import Link from "next/link";
import Brand from "@/components/Brand";
import Header from "@/components/Header";
import { AnimationProvider } from "@/components/Interactions";
import { StructuredData } from "@/components/Common";
import { contact, navigation } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";
import "./globals.css";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <StructuredData
          data={{
            "@type": "Organization",
            name: "Tani Jaya",
            url: absoluteUrl("/"),
            logo: absoluteUrl("/leaf.png"),
            ...(contact.phone ? { telephone: "+" + contact.phone } : {}),
            ...(contact.email ? { email: contact.email } : {}),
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
                <nav aria-label="Navigasi footer">
                  {navigation.map(([title, url]) => (
                    <Link key={url} href={url}>
                      {title}
                    </Link>
                  ))}
                  <Link href="/layanan/#proses">Proses Bisnis</Link>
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
