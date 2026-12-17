import { Label, PageHero, PartnershipBanner } from "@/components/Common";
import { MovingPhoto, ProcessSteps, Reveal } from "@/components/Interactions";
import { services } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/layanan/",
  "Layanan dan Proses Bisnis",
  "Pelajari pengumpulan, penimbangan, pengelolaan persediaan, dan distribusi sayuran bersama Tani Jaya.",
  "panen",
);

export default function Services() {
  return (
    <>
      <PageHero
        label="Layanan"
        title="Dari panen hingga penyaluran."
        photo="panen"
        description="Kami membantu petani, pemasok, dan pembeli menyepakati cara pengumpulan, pencatatan, dan penyerahan hasil pertanian."
      />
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
