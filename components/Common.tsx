import Image from "next/image";
import Link from "next/link";
import { Clock3, Play, Sprout } from "lucide-react";
import type { PostSummary } from "@/lib/articles";
import { Reveal } from "./Interactions";

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <Sprout size={19} />
      {children}
    </div>
  );
}

export function PageHero({
  label,
  title,
  description,
  photo,
}: {
  label: string;
  title: string;
  description: string;
  photo: string;
}) {
  return (
    <section className="page-hero">
      <Image fill priority src={"/photos/" + photo + ".webp"} alt="" />
      <div className="shell">
        <Label>{label}</Label>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <Link className="post-card group" href={"/blog/" + post.slug + "/"}>
      <div className="post-photo">
        <Image fill src={"/photos/" + post.photo + ".webp"} alt="" />
        {post.video && (
          <span className="video-badge">
            <Play size={13} fill="currentColor" />
            Video · {post.video.seconds} detik
          </span>
        )}
      </div>
      <div className="post-info">
        <b>{post.category}</b>
        <span>
          <Clock3 size={14} />
          {post.minutes} menit baca
        </span>
      </div>
      <h3>{post.title}</h3>
      <p>{post.description}</p>
    </Link>
  );
}

export function PostGrid({ posts }: { posts: PostSummary[] }) {
  return (
    <div className="post-grid">
      {posts.map((post, i) => (
        <Reveal key={post.slug} delay={(i % 3) * 0.06}>
          <PostCard post={post} />
        </Reveal>
      ))}
    </div>
  );
}

export function PartnershipBanner() {
  return (
    <section className="partner-banner" id="kemitraan">
      <Image src="/photos/hero.webp" alt="" fill />
      <Reveal className="shell">
        <Label>Kemitraan</Label>
        <h2>Tumbuh bersama petani dan mitra usaha.</h2>
        <div className="actions">
          <Link className="button primary" href="/kemitraan/">
            Bergabung sebagai Mitra
          </Link>
          <Link href="/kontak/" className="button glass">
            Hubungi Tani Jaya
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data })
          .replace(/</g, "\\u003c")
          .replace(/</g, "\\u003c"),
      }}
    />
  );
}
