import { PartnerRoles } from "@/components/Partnership";
import { PageHero, PostGrid, Label } from "@/components/Common";
import { postSummaries } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/kemitraan/",
  "Kemitraan Petani dan Pemasok Sayuran di Lumajang",
  "Tawarkan hasil panen atau cari pasokan sayuran bersama Tani Jaya. Petani di wilayah Candipuro dapat mengajukan penjemputan gratis.",
  "mitra",
);

export default function Partnership() {
  return (
    <>
      <PageHero
        photo="mitra"
        label="Kemitraan"
        title="Tumbuh bersama mitra usaha."
        description="Temukan langkah awal kerja sama yang sesuai dengan peran Anda dalam perdagangan sayuran."
      />
      <section className="section shell catalog">
        <PartnerRoles />
      </section>
      <section className="section tint">
        <div className="shell">
          <Label>Blog Tani Jaya</Label>
          <h2>Bekal untuk bermitra.</h2>
          <PostGrid
            posts={postSummaries.filter(
              (p) => p.category === "Kemitraan" || p.slug === "menyiapkan-pesanan-sayuran",
            )}
          />
        </div>
      </section>
    </>
  );
}
