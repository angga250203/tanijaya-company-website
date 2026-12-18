import { BlogLibrary } from "@/components/Blog";
import { PageHero } from "@/components/Common";
import { postSummaries } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/blog/",
  "Blog Pertanian dan Perdagangan Sayuran",
  "Baca dan tonton panduan perawatan serta penanganan penyakit 12 komoditas, dari cabai hingga brokoli. Temukan tips bibit, panen, dan perdagangan.",
  "kebun-cabai",
);

export default function Blog() {
  return (
    <>
      <PageHero
        title="Blog Tani Jaya."
        label="Wawasan Pertanian"
        photo="kebun-cabai"
        description="Dari memilih bibit dan merawat tanaman hingga menyiapkan hasil panen untuk pasar."
      />
      <BlogLibrary posts={postSummaries} />
    </>
  );
}
