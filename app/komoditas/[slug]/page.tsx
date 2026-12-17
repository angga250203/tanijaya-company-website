import { CropPhoto } from "@/components/CropPhoto";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Label, PageHero, PostCard } from "@/components/Common";
import { postSummaries } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";
import { crops } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return crops.map((c) => ({ slug: c.file }));
}
async function getCrop({ params }: Props) {
  const { slug } = await params;
  return crops.find((c) => c.file === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const c = await getCrop(props);
  return pageMeta("/komoditas/" + c.file + "/", c.name + " untuk Perdagangan Sayuran", c.detail, c.file);
}
export default async function CropPage(props: Props) {
  const crop = await getCrop(props);
  const post = postSummaries.find((p) => p.slug === crop.post);
  return (
    <>
      <PageHero label="Komoditas" title={crop.name} photo={crop.file} description={crop.detail} />
      <section className="section shell split crop-detail">
        <div>
          <Label>Persiapan Pesanan</Label>
          <h2>Yang perlu disepakati.</h2>
          <ul className="checklist">
            {crop.checks.map((check) => (
              <li key={check}>
                <div>
                  <Check />
                  {check}
                </div>
              </li>
            ))}
          </ul>
          <h3>Penanganan hasil panen</h3>
          <p>{crop.advice}</p>
          <p>Jenis dan jumlah yang tersedia dapat berubah mengikuti kondisi panen.</p>
          <div className="actions">
            <Link className="button dark" href="/kontak/">
              Tanyakan Ketersediaan
            </Link>
            <CropPhoto file={crop.file} name={crop.name} />
          </div>
          <Link href="/komoditas/" className="text-link mt-6">
            Semua Komoditas
          </Link>
        </div>
        {post && (
          <aside>
            <Label>Bacaan Terkait</Label>
            <PostCard post={post} />
          </aside>
        )}
      </section>
    </>
  );
}
