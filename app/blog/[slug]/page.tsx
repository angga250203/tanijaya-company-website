import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton, ReadingProgress } from "@/components/Blog";
import { Label, PageHero, PostGrid, StructuredData } from "@/components/Common";
import { articles, postSummaries } from "@/lib/articles";
import { absoluteUrl, pageMeta } from "@/lib/seo";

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
  const related = [
    ...others.filter((p) => p.category === article.category),
    ...others.filter((p) => p.category !== article.category),
  ].slice(0, 3);
  const schema = {
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    author: { "@type": "Organization", name: "Tani Jaya", url: absoluteUrl("/") },
    mainEntityOfPage: absoluteUrl("/blog/" + article.slug + "/"),
    image: absoluteUrl("/photos/" + article.photo + ".webp"),
    inLanguage: "id-ID",
    articleSection: article.category,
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
        <div className="section shell reading">
          <aside>
            <Link className="text-link" href="/blog/">
              Semua Artikel
            </Link>
            <nav aria-label="Isi artikel">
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
