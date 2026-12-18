import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PickupBanner } from "@/components/Pickup";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import { MovingPhoto, Reveal, ProcessTour } from "@/components/Interactions";
import { Label, PartnershipBanner, PostGrid, StructuredData } from "@/components/Common";
import { postSummaries } from "@/lib/articles";
import { absoluteUrl, businessId, pageMeta, websiteId } from "@/lib/seo";
import "./home.css";

export const metadata = pageMeta(
  "/",
  "Pemasok Sayuran Segar di Candipuro, Lumajang",
  "Tani Jaya mengumpulkan dan menyalurkan sayuran segar di Lumajang. Petani di Candipuro bisa mengajukan penjemputan hasil panen gratis dari kebun.",
  "lembah",
);
export default function Home() {
  return (
    <>
      <StructuredData
        data={{
          "@type": "WebSite",
          "@id": websiteId,
          name: "Tani Jaya",
          url: absoluteUrl("/"),
          inLanguage: "id-ID",
          publisher: { "@id": businessId },
        }}
      />
      <Hero />
      <section className="section shell harvest-path" id="layanan">
        <Reveal className="section-head">
          <div>
            <Label>Layanan Kami</Label>
            <h2>Perjalanan hasil panen.</h2>
          </div>
          <Link className="button outline" href="/layanan/#proses">
            Semua Layanan
            <ArrowUpRight size={17} />
          </Link>
        </Reveal>
        <Journey />
        <PickupBanner />
      </section>
      <section className="section tint intro-farm" id="tentang">
        <div className="shell split">
          <MovingPhoto photo="petani" alt="Petani memeriksa sayuran di kebun" />
          <Reveal>
            <Label>Tentang Tani Jaya</Label>
            <h2>Mitra petani dan pembeli sayuran.</h2>
            <p>
              Kami membantu petani merencanakan penjualan hasil kebun dan membantu pembeli mendapatkan
              pasokan sesuai kebutuhan. Jenis sayuran, jumlah, dan waktu pengiriman disepakati bersama sejak
              awal.
            </p>
            <div className="actions">
              <Link className="button dark" href="/tentang/">
                Profil Perusahaan <ArrowUpRight size={18} />
              </Link>
              <ProcessTour />
            </div>
          </Reveal>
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
            <ArrowUpRight size={17} />
          </Link>
        </Reveal>
        <PostGrid
          posts={postSummaries.filter((p) =>
            ["cara-merawat-terong", "bulai-pada-jagung", "cara-merawat-brokoli"].includes(p.slug),
          )}
        />
      </section>
      <PartnershipBanner />
    </>
  );
}
