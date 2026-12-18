import Breadcrumbs from "@/components/Breadcrumbs";
import { Film } from "@/components/Film";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton, ReadingProgress } from "@/components/Blog";
import { Label, PageHero, PostGrid, StructuredData } from "@/components/Common";
import { articles, postSummaries } from "@/lib/articles";
import { absoluteUrl, businessId, pageMeta, videoSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

async function getArticle({ params }: Props) {
  const { slug } = await params;
  return articles.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const p = await getArticle(props);
  return pageMeta("/blog/" + p.slug + "/", p.title, p.description, p.photo, true);
}

export default async function ArticlePage(props: Props) {
  const article = await getArticle(props);
  const others = postSummaries.filter((p) => p.slug !== article.slug);
  const related = Array.from(
    new Set([
      ...others.filter((p) => article.crop && p.crop === article.crop),
      ...others.filter((p) => p.category === article.category),
      ...others.filter((p) => p.category !== article.category),
    ]),
  ).slice(0, 3);
  const schema = {
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    author: {
      "@type": "Organization",
      "@id": businessId,
      name: "Tani Jaya",
      url: absoluteUrl("/tentang/"),
    },
    publisher: { "@id": businessId },
    isPartOf: {
      "@type": "Blog",
      "@id": absoluteUrl("/blog/#blog"),
      name: "Blog Tani Jaya",
      url: absoluteUrl("/blog/"),
    },
    url: absoluteUrl("/blog/" + article.slug + "/"),
    mainEntityOfPage: absoluteUrl("/blog/" + article.slug + "/"),
    image: absoluteUrl("/photos/" + article.photo + ".webp"),
    inLanguage: "id-ID",
    articleSection: article.category,
    citation: article.sources?.map((source) => source.url),
    video: article.video && videoSchema(article.video, article.description),
  };
  return (
    <>
      <StructuredData data={schema} />
      <ReadingProgress>
        <PageHero
          label={article.category}
          title={article.title}
          description={article.description}
          photo={article.photo}
        />
        <div className="shell">
          <Breadcrumbs
            section="Blog"
            sectionPath="/blog/"
            name={article.title}
            path={"/blog/" + article.slug + "/"}
          />
        </div>
        <div className="section shell reading">
          <aside>
            <Link className="text-link" href="/blog/">
              Semua Artikel
            </Link>
            <nav aria-label="Isi artikel">
              {article.video && <a href="#video">Video animasi</a>}
              {article.sections.map((s, i) => (
                <a href={"#bagian-" + i} key={s.title}>
                  {s.title}
                </a>
              ))}
            </nav>
            <CopyButton label="Salin Tautan" />
          </aside>
          <div className="article-text">
            <p className="lead">{article.intro}</p>
            {article.video && (
              <figure id="video" className="article-video">
                <Film video={article.video} />
                <figcaption>
                  {article.video.title} · Animasi {article.video.seconds} detik
                  {article.category === "Penyakit tanaman" && (
                    <span className="illustration-note">
                      Gambar gejala hanya ilustrasi. Minta penyuluh memastikan penyebabnya di kebun.
                    </span>
                  )}
                </figcaption>
              </figure>
            )}
            {article.sections.map((s, i) => (
              <section key={s.title} id={"bagian-" + i}>
                <h2>{s.title}</h2>
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}
            <Link className="text-link" href={article.more[1]}>
              {article.more[0]}
            </Link>
            {article.sources && (
              <section className="sources">
                <h2>Sumber bacaan</h2>
                <ul>
                  {article.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </ReadingProgress>
      <section className="section tint">
        <div className="shell">
          <Label>Blog Tani Jaya</Label>
          <h2>Baca juga.</h2>
          <PostGrid posts={related} />
        </div>
      </section>
    </>
  );
}
