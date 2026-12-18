// Cek berkas HTML setelah build. Tidak mengirim halaman atau data kontak ke internet.
import { readFileSync, existsSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import { join } from "node:path";

const load = (path) => readFileSync(join("out", path), "utf8");
const sitemap = load("sitemap.xml");
const collect = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);
const urls = collect(sitemap, /<loc>([^<]+)<\/loc>/g);
assert(urls.length > 0, "Sitemap kosong");
assert.equal(urls.length, new Set(urls).size, "Ada URL ganda dalam sitemap");
const origin = new URL(urls[0]).origin;
if (process.argv[2]) assert.equal(origin, new URL(process.argv[2]).origin);
assert(load("robots.txt").includes("Sitemap: " + origin + "/sitemap.xml"));
const titles = new Set(),
  descriptions = new Set(),
  targets = new Map(),
  links = [];
const fileExists = (url) => existsSync(join("out", decodeURIComponent(new URL(url, origin).pathname)));
const photos = collect(sitemap, /<image:loc>([^<]+)<\/image:loc>/g);
const videos = collect(sitemap, /<video:content_loc>([^<]+)<\/video:content_loc>/g);
for (const src of [
  ...photos,
  ...videos,
  ...collect(sitemap, /<video:thumbnail_loc>([^<]+)<\/video:thumbnail_loc>/g),
]) {
  assert.equal(new URL(src).origin, origin, src);
  assert(fileExists(src), "Media tidak ditemukan " + src);
}
assert.equal(
  new Set(videos).size,
  readdirSync("out/video").filter((n) => n.endsWith(".mp4")).length,
  "Periksa video di sitemap",
);
let articles = 0;
for (const url of urls) {
  const { pathname, origin: host } = new URL(url);
  assert.equal(origin, host);
  const html = load(join(pathname, "index.html"));
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert(title && !titles.has(title), "Judul kosong atau ganda " + url);
  assert(description && !descriptions.has(description), "Deskripsi kosong atau ganda " + url);
  titles.add(title);
  descriptions.add(description);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, url);
  assert(html.includes('<link rel="canonical" href="' + url + '"'), "URL kanonis berbeda " + url);
  assert(html.includes('<meta property="og:url" content="' + url + '"'), "Open Graph berbeda " + url);
  assert(!/<meta name="(?:robots|googlebot)" content="[^"]*noindex/.test(html), "Periksa noindex " + url);
  const data = collect(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g).map((s) =>
    JSON.parse(s),
  );
  const item = (type) => data.find((d) => d["@type"] === type);
  const business = item("LocalBusiness");
  assert(business?.address?.streetAddress && business?.email && business.url === origin + "/", url);
  assert(html.includes('href="mailto:' + business.email + '"'), url);
  if (pathname.split("/").filter(Boolean).length > 1) {
    assert.equal(item("BreadcrumbList")?.itemListElement?.at(-1)?.item, url);
  }
  if (/^\/blog\/.+\/$/.test(pathname)) {
    articles++;
    const article = item("BlogPosting");
    assert.equal(article?.mainEntityOfPage, url);
    if (article.video) {
      assert(videos.includes(article.video.contentUrl) && fileExists(article.video.thumbnailUrl), url);
      assert(fileExists(article.video.contentUrl.replace(/\.mp4$/, ".vtt")), url);
    }
  }
  if (item("Service")) {
    assert.equal(item("Service").provider["@id"], business["@id"]);
    assert.equal(item("Service").offers.price, 0);
  }
  targets.set(pathname, new Set(collect(html, /\sid="([^"]+)"/g)));
  for (const href of collect(html, /<a [^>]*?href="([^"]+)"/g)) links.push([url, href]);
  for (const src of collect(html, /<img [^>]*?src="([^"]+)"/g))
    if (src.startsWith("/")) assert(fileExists(src), src);
}
for (const [from, href] of links) {
  const target = new URL(href, from);
  if (target.origin !== origin) continue;
  if (videos.includes(target.href)) continue;
  assert(targets.has(target.pathname), "Tujuan belum ada dalam sitemap " + target);
  if (target.hash)
    assert(
      targets.get(target.pathname).has(decodeURIComponent(target.hash.slice(1))),
      "Bagian halaman tidak ditemukan " + target,
    );
}
console.log("Pemeriksaan SEO selesai untuk " + origin);
console.log(
  urls.length +
    " halaman, " +
    articles +
    " artikel, " +
    videos.length +
    " video dan " +
    photos.length +
    " entri gambar.",
);
if (new URL(origin).hostname === "localhost")
  console.log("Pratinjau lokal. Atur NEXT_PUBLIC_SITE_URL dan buat ulang versi publik sebelum tayang.");
