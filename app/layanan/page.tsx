import { Film, journeyFilm } from "@/components/Film";
import { PickupLink } from "@/components/Pickup";
import { Label, PageHero, PartnershipBanner, StructuredData } from "@/components/Common";
import { MovingPhoto, ProcessSteps, Reveal } from "@/components/Interactions";
import { services } from "@/lib/content";
import { pageMeta, videoSchema } from "@/lib/seo";

export const metadata = pageMeta(
  "/layanan/",
  "Pengumpulan dan Distribusi Sayuran di Lumajang",
  "Pelajari layanan penjemputan gratis di Candipuro, penimbangan hasil panen, dan distribusi sayuran untuk petani dan pembeli di Lumajang.",
  "panen",
);

export default function Services() {
  return (
    <>
      <StructuredData
        data={videoSchema(journeyFilm, "Dari waktu petik hingga penyerahan sayuran kepada pembeli.")}
      />
      <PageHero
        label="Layanan"
        title="Dari panen hingga penyaluran."
        photo="panen"
        description="Kami membantu petani, pemasok, dan pembeli menyepakati cara pengumpulan, pencatatan, dan penyerahan hasil pertanian."
      />
      <section className="shell film-feature" id="video">
        <div>
          <Label>Video Layanan</Label>
          <h2>Perjalanan hasil panen.</h2>
          <p>
            Ikuti satu kiriman sayuran dari waktu petik, penerimaan, dan penimbangan hingga tiba di tangan
            pembeli.
          </p>
        </div>
        <figure className="article-video">
          <Film video={journeyFilm} />
          <figcaption>Empat tahap dari kebun ke pembeli · Animasi 24 detik</figcaption>
        </figure>
      </section>
      <section className="section shell">
        <Label>Bidang Usaha</Label>
        <h2>Layanan Tani Jaya.</h2>
        <div className="service-list">
          {services.map((s) => (
            <article className="service-row" id={s.slug} key={s.slug}>
              <MovingPhoto photo={s.photo} alt={s.name} />
              <Reveal>
                <div className="service-icon">
                  <s.icon />
                </div>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
                <p className="note">{s.note}</p>
                {s.slug === "pengumpulan" && <PickupLink>Ajukan penjemputan gratis</PickupLink>}
              </Reveal>
            </article>
          ))}
        </div>
      </section>
      <section className="section tint" id="proses">
        <div className="shell">
          <Label>Proses Bisnis</Label>
          <h2>Bagaimana kami bekerja.</h2>
          <ProcessSteps />
        </div>
      </section>
      <PartnershipBanner />
    </>
  );
}
