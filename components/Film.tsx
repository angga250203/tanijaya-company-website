import type { Article } from "@/lib/articles";
export const journeyFilm = {
  file: "perjalanan-panen",
  title: "Perjalanan hasil panen Tani Jaya",
  seconds: 24,
};
export function Film({ video }: { video: NonNullable<Article["video"]> }) {
  const file = "/video/" + video.file;
  return (
    <video
      controls
      playsInline
      preload="none"
      width={960}
      height={540}
      poster={file + ".jpg"}
      aria-label={video.title}
    >
      <source src={file + ".mp4"} type="video/mp4" />
      <track src={file + ".vtt"} kind="captions" label="Bahasa Indonesia" srcLang="id" />
      <a href={file + ".mp4"}>Buka video {video.title}</a>
    </video>
  );
}
