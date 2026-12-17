import { PartnerRoles } from "@/components/Partnership";
import { PageHero, PostGrid, Label } from "@/components/Common";
import { postSummaries } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/kemitraan/",
  "Kemitraan dengan Petani, Pemasok, dan Pembeli",
  "Persiapkan informasi hasil panen atau kebutuhan pasokan sayuran sebelum membahas kerja sama dengan Tani Jaya.",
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
