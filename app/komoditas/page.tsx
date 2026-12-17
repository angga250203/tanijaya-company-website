import { PageHero, PartnershipBanner } from "@/components/Common";
import CropGallery from "@/components/CropGallery";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/komoditas/",
  "Komoditas Pertanian",
  "Jelajahi tomat, cabai, mentimun, dan sayuran daun. Pelajari kondisi panen dan kebutuhan yang perlu dibahas sebelum pemesanan.",
  "tomat",
);

export default function Commodities() {
  return (
    <>
      <PageHero
        label="Komoditas"
        title="Ragam hasil pertanian."
        photo="tomat"
        description="Jenis dan ketersediaan komoditas mengikuti kondisi panen dan kebutuhan perdagangan."
      />
      <section className="shell section catalog">
        <CropGallery />
      </section>
      <PartnershipBanner />
    </>
  );
}
