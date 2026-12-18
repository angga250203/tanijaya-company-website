import { PageHero, PartnershipBanner } from "@/components/Common";
import CropGallery from "@/components/CropGallery";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/komoditas/",
  "12 Komoditas Sayuran Segar di Lumajang",
  "Kenali cabai merah, cabai rawit, tomat, timun, timun baby, buncis, kacang panjang, bawang daun, kubis, terong, jagung, dan brokoli serta cara menyiapkan pesanan.",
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
