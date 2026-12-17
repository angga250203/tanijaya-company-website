import { BlogLibrary } from "@/components/Blog";
import { PageHero } from "@/components/Common";
import { postSummaries } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/blog/",
  "Blog Pertanian dan Perdagangan Sayuran",
  "Baca panduan penanganan pascapanen, perdagangan sayuran, dan kemitraan untuk petani, pemasok, dan pembeli.",
  "peti",
);

export default function Blog() {
  return (
    <>
      <PageHero
        title="Blog Tani Jaya."
        label="Wawasan Pertanian"
        photo="peti"
        description="Panduan praktis untuk petani, pemasok, dan pembeli, dari persiapan panen hingga serah terima."
      />
      <BlogLibrary posts={postSummaries} />
    </>
  );
}
