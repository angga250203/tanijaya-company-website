import type { MetadataRoute } from "next";
import { crops, pickupPath } from "@/lib/content";
import { articles, type Article } from "@/lib/articles";
import { absoluteUrl } from "@/lib/seo";
import { journeyFilm } from "@/components/Film";

export const dynamic = "force-static";
const photo = (file: string) => absoluteUrl("/photos/" + file + ".webp");
function videoEntry(video: NonNullable<Article["video"]>, description: string) {
  return {
    title: video.title,
    description,
    thumbnail_loc: absoluteUrl("/video/" + video.file + ".jpg"),
    content_loc: absoluteUrl("/video/" + video.file + ".mp4"),
    duration: video.seconds,
  };
}
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      images: [photo("lembah"), ...["petik", "sepakat", "timbang", "antar"].map(photo)],
    },
    { url: absoluteUrl("/tentang/"), images: [photo("petani")] },
    {
      url: absoluteUrl("/layanan/"),
      images: [photo("panen")],
      videos: [videoEntry(journeyFilm, "Perjalanan hasil panen dari kebun hingga ke pembeli.")],
    },
    { url: absoluteUrl(pickupPath), images: [photo("antar")] },
    { url: absoluteUrl("/komoditas/"), images: crops.map((c) => absoluteUrl("/" + c.file + ".webp")) },
    { url: absoluteUrl("/kemitraan/"), images: [photo("mitra")] },
    { url: absoluteUrl("/blog/"), images: [photo("kebun-cabai")] },
    { url: absoluteUrl("/kontak/") },
    ...articles.map((a) => ({
      url: absoluteUrl("/blog/" + a.slug + "/"),
      images: [photo(a.photo)],
      videos: a.video ? [videoEntry(a.video, a.description)] : undefined,
    })),
    ...crops.map((c) => ({ url: absoluteUrl("/komoditas/" + c.file + "/"), images: [photo(c.file)] })),
  ];
}
