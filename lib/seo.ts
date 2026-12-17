import type { Metadata } from "next";

export const baseUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://tani-jaya-agribisnis.mapleflour8.chatgpt.site/",
);
export const absoluteUrl = (path: string) => new URL(path, baseUrl).toString();

export function pageMeta(
  path: string,
  title: string,
  description: string,
  image = "petani",
  article = false,
): Metadata {
  const label = title + " | Tani Jaya";
  const images = [absoluteUrl("/photos/" + image + ".webp")];
  return {
    title: label,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: article ? "article" : "website",
      locale: "id_ID",
      title: label,
      description,
      url: absoluteUrl(path),
      siteName: "Tani Jaya",
      images,
    },
    twitter: { card: "summary_large_image", title: label, description, images },
  };
}
