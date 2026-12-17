import Link from "next/link";
import Hero from "@/components/Hero";
import { MovingPhoto, Reveal } from "@/components/Interactions";
import { Label, PartnershipBanner, PostGrid } from "@/components/Common";
import { services } from "@/lib/content";
import { postSummaries } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/",
  "Perdagangan dan Distribusi Sayuran",
  "Kenali Tani Jaya, mitra petani, pemasok, dan pembeli dalam pengumpulan, pengelolaan, dan distribusi hasil pertanian.",
);

export default function Home() {
  return (
    <>
      <Hero />
      <section className="section shell split" id="tentang">
        <Reveal>
          <Label>Tentang Tani Jaya</Label>
          <h2>Dari kebun hingga ke tangan pembeli.</h2>
          <p>
            Kami bekerja bersama petani dan pemasok untuk mempertemukan hasil panen dengan kebutuhan pasar.
            Dari waktu petik hingga jumlah yang dikirim, setiap langkah dimulai dengan kesepakatan bersama.
          </p>
          <Link className="button dark" href="/tentang/">
            Profil Perusahaan
          </Link>
        </Reveal>
        <MovingPhoto photo="panen" alt="Petani memanen kubis di lahan pertanian" />
      </section>
      <section className="section tint" id="layanan">
        <div className="shell">
          <Reveal className="section-head">
            <div>
              <Label>Layanan</Label>
              <h2>Perjalanan hasil panen.</h2>
            </div>
            <Link className="button outline" href="/layanan/#proses">
              Lihat Proses Bisnis
            </Link>
          </Reveal>
          <div className="business-grid">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={i * 0.075}>
                <Link href={"/layanan/#" + service.slug} className="business-link">
                  <MovingPhoto photo={service.photo} alt="" />
                  <div>
                    <span className="round glass">
                      <service.icon size={23} />
                    </span>
                    <h3>{service.name}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section shell">
        <Reveal className="section-head">
          <div>
            <Label>Blog Tani Jaya</Label>
            <h2>Catatan dari lapangan.</h2>
          </div>
          <Link className="button outline" href="/blog/">
            Semua Artikel
          </Link>
        </Reveal>
        <PostGrid posts={postSummaries.slice(0, 3)} />
      </section>
      <PartnershipBanner />
    </>
  );
}
