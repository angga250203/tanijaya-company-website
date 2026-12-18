import Image from "next/image";
import { Check } from "lucide-react";
import { Label, PageHero, PartnershipBanner } from "@/components/Common";
import { MovingPhoto, Reveal } from "@/components/Interactions";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/tentang/",
  "Tentang Tani Jaya di Candipuro, Lumajang",
  "Kenali usaha perdagangan sayuran Tani Jaya di Candipuro, Lumajang, serta cara kami bekerja dengan petani dan pembeli sejak panen hingga pengiriman.",
  "hero",
);

export default function About() {
  return (
    <>
      <PageHero
        label="Tentang Kami"
        title="Mengenal Tani Jaya lebih dekat."
        photo="hero"
        description="Menjembatani petani dengan peluang pasar yang lebih luas."
      />
      <section className="shell section split">
        <MovingPhoto photo="petani" alt="Ilustrasi petani memetik sayuran daun" />
        <Reveal>
          <Label>Profil Usaha</Label>
          <h2>Mitra perdagangan hasil pertanian.</h2>
          <p>
            Tani Jaya adalah usaha perdagangan sayuran di Kecamatan Candipuro, Kabupaten Lumajang, Jawa
            Timur. Kami mengumpulkan hasil panen dari petani dan pemasok, kemudian mengelola serta
            menyalurkannya kepada pembeli dan mitra usaha.
          </p>
          <p>
            Kami terus mengembangkan cara kerja bersama petani agar seluruh pihak mendapat manfaat dari
            perdagangan hasil panen.
          </p>
        </Reveal>
      </section>
      <section className="section tint">
        <div className="shell split">
          <Reveal>
            <Label>Nilai Kami</Label>
            <h2>Mengapa Tani Jaya?</h2>
          </Reveal>
          <ul className="checklist">
            {[
              "Hubungan langsung dengan petani dan pemasok",
              "Pencatatan transaksi dan pengelolaan hasil panen yang teratur",
              "Penjemputan hasil panen gratis di wilayah Candipuro",
              "Fokus pada perdagangan dan penyaluran sayuran",
              "Pemanfaatan teknologi untuk mendukung kegiatan usaha",
            ].map((value, i) => (
              <li key={value}>
                <Reveal delay={i * 0.06}>
                  <Check />
                  {value}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="shell section split technology">
        <Reveal>
          <Label>Pertanian Bertemu Teknologi</Label>
          <h2>Melangkah bersama teknologi, mengelola pertanian lebih terorganisasi.</h2>
          <p>
            Kami mengembangkan sistem digital untuk mendukung pencatatan pembelian, persediaan, penjualan,
            dan aktivitas operasional. Saat sayuran diterima, misalnya, catatan pembelian membantu kami
            menelusuri jenis barang dan hasil penimbangan.
          </p>
        </Reveal>
        <figure>
          <div className="phone">
            <Image
              src="/aplikasi.webp"
              width={460}
              height={1020}
              alt="Formulir pembelian baru di aplikasi Tani Jaya dalam mode contoh"
            />
          </div>
          <figcaption>Aplikasi Tani Jaya · Mode contoh</figcaption>
        </figure>
      </section>
      <PartnershipBanner />
    </>
  );
}
