const { createCanvas, GlobalFonts, Path2D, loadImage } = require("@napi-rs/canvas");
const fs = require("fs"),
  { spawn } = require("child_process");
const { once } = require("events");
for (const weight of [400, 500, 600])
  GlobalFonts.registerFromPath("public/fonts/poppins-latin-" + weight + "-normal.woff2", "Poppins");
const canvas = createCanvas(1280, 720),
  ctx = canvas.getContext("2d");
const stroke = "#253832",
  k = Math.PI;
const scenes = [
  [
    "Cek tanah",
    "sebelum menyiram.",
    "Raba tanah di bawah permukaan.",
    "Jika masih lembap, tunda penyiraman.",
  ],
  ["Arahkan air", "ke pangkal.", "Siram perlahan agar air meresap.", "Hentikan jika air mulai menggenang."],
  [
    "Lindungi tanah",
    "dengan mulsa.",
    "Gunakan jerami bersih untuk menjaga",
    "kelembapan dan menekan gulma.",
  ],
  [
    "Periksa daun",
    "dan buah.",
    "Amati bagian bawah daun dan buah.",
    "Tandai perubahan untuk diperiksa lagi.",
  ],
];
const clamp = (x) => Math.min(1, Math.max(0, x)),
  ease = (x) => 1 - (1 - clamp(x)) ** 3;
function shape(path, fill, line, w = 2) {
  const p = new Path2D(path);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill(p);
  }
  if (line) {
    ctx.strokeStyle = line;
    ctx.lineWidth = w;
    ctx.stroke(p);
  }
}
function ellipse(x, y, rx, ry, c) {
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, k * 2);
  ctx.fill();
}
function grad(x, y, x2, y2, a, b) {
  const g = ctx.createLinearGradient(x, y, x2, y2);
  g.addColorStop(0, a);
  g.addColorStop(1, b);
  return g;
}
function label(text, x, y, size, weight, color) {
  ctx.fillStyle = color;
  ctx.font = weight + " " + size + "px Poppins";
  ctx.fillText(text, x, y);
}
function leaf(x, y, angle, len, t, i) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle + 0.032 * Math.sin(t * 2 + i));
  ctx.scale(len / 140, len / 140);
  shape(
    "M0 0 Q27 -66 141 -9 Q51 63 0 0",
    grad(30, -30, 85, 25, i % 2 ? "#35694d" : "#609c50", i % 2 ? "#85b556" : "#c5d873"),
  );
  shape("M1 0 Q60 -4 128 -9 M35 -2 L58 -22 M55 -3 L75 15 M72 -5 L90 -18", null, "#ebf6b38c", 1.8);
  ctx.restore();
}
function pepper(x, y, a, t, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a + Math.sin(t * 1.8) * 0.04);
  ctx.scale(s, s);
  shape(
    "M0 0 Q-25 5 -19 47 C-17 76 -1 95 -27 128 Q11 110 18 64 Q30 0 0 0",
    grad(-19, 30, 20, 25, "#ff5d35", "#bc2412"),
  );
  shape("M0 -17 Q-4 -11 0 1 M-19 13 Q-17 1 -1 1 Q14 0 19 12 L3 8 L-4 19 L-7 10 Z", "#49763b", "#4a763b", 4);
  shape("M-8 22 Q-14 38 -7 58", null, "#ffb094", 3.5);
  ctx.restore();
}
function lens(x, y, r) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(r, r);
  shape("M43 45 L105 107", null, "#2c3e44", 20);
  ellipse(0, 0, 77, 77, "#ffffff2e");
  ctx.beginPath();
  ctx.arc(0, 0, 78, 0, k * 2);
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#304b52";
  ctx.stroke();
  shape("M-52 -23 Q-40 -52 -14 -56", null, "#ffffffbb", 6);
  ctx.restore();
}
function draw(frame, logo) {
  const time = frame / 24,
    scene = Math.min(3, Math.floor(time / 6)),
    t = time - 6 * scene;
  const text = scenes[scene],
    fade = ease(t / 0.64) * ease((6 - t) / 0.52);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.fillStyle = "#faf8f2";
  ctx.fillRect(0, 0, 1280, 720);
  ellipse(966, 348, 280, 280, grad(800, 80, 1100, 600, "#e4edd2", "#f3eccf"));
  ctx.drawImage(logo, 78, 62, 33, 41);
  label("Tani Jaya", 126, 95, 31, 600, "#26332e");
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.translate(-16 * (1 - fade), 0);
  label("PERAWATAN CABAI     /     " + (scene + 1) + " DARI 4", 80, 220, 22, 600, "#51784b");
  for (let i = 0; i < 2; i++) label(text[i], 76, 303 + 72 * i, 59, 600, "#1a3327");
  for (let i = 0; i < 2; i++) label(text[i + 2], 80, 451 + i * 41, 27, 400, "#42574d");
  ctx.restore();
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = "#dcded4";
    ctx.fillRect(80 + i * 139, 587, 128, 6);
    ctx.fillStyle = "#648853";
    ctx.fillRect(80 + i * 139, 587, 128 * clamp((time - i * 6) / 6), 6);
  }
  ellipse(961, 585, 158, 23, "#293e2425");
  shape("M855 434 L1072 434 L1037 574 Q965 603 888 574 Z", grad(848, 450, 1065, 530, "#eea67b", "#ac512f"));
  shape("M849 424 Q844 458 856 461 Q965 490 1072 461 Q1081 449 1076 424 Z", "#c77149");
  ellipse(962, 425, 115, 31, "#f5b687");
  ellipse(962, 425, 103, 22, grad(900, 400, 1020, 440, "#573828", "#8b5c3c"));
  for (let i = 0; i < 27; i++)
    ellipse(960 + Math.cos(i * 2.52) * i * 3.6, 427 + Math.sin(i * 2.52) * i * 0.63, 3, 1.4, "#d296655e");
  ctx.save();
  ctx.translate(963, 425);
  const grow = 0.72 + 0.28 * ease(time / 2);
  ctx.scale(grow, grow);
  ctx.translate(-963, -425);
  shape(
    "M963 426 Q956 360 963 297 Q972 229 951 153 M964 328 Q918 273 837 248 M964 300 Q1006 239 1087 239 M964 262 Q930 206 893 202 M959 203 Q1005 157 1038 160",
    null,
    "#3b7044",
    7,
  );
  for (const [i, l] of [
    [951, 155, -2.58, 108],
    [956, 183, -0.86, 118],
    [914, 211, -2.79, 108],
    [896, 263, -2.25, 93],
    [878, 259, 2.92, 112],
    [938, 300, 2.32, 103],
    [1016, 253, -0.82, 112],
    [1024, 252, 0.38, 118],
    [1086, 239, -0.22, 94],
    [986, 175, -0.12, 104],
    [963, 337, 0.27, 120],
    [960, 372, 2.96, 83],
  ].entries())
    leaf(...l, time, i);
  pepper(838, 261, 0.12, time, 0.98);
  pepper(1084, 250, -0.18, time, 1.1);
  pepper(899, 222, -0.25, time, 0.78);
  pepper(1037, 165, 0.02, time, 0.73);
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = fade;
  if (scene === 0) lens(905 + Math.sin(t * 1.2) * 36, 430 + 7 * Math.cos(t * 1.7), 0.84);
  if (scene === 1) {
    ctx.save();
    ctx.translate(1173, 329);
    ctx.rotate(-0.2 * fade);
    shape("M-3 -28 Q68 -94 61 0 Q57 35 -2 40", null, "#418598", 11);
    shape("M-55 -18 L-87 45 L-133 9 L-147 15 L-74 88 L-30 88 L13 -17 Z", "#4790a3");
    shape("M-70 -25 H25 L18 63 Q-19 81 -63 64 Z", "#529caf");
    ellipse(-22, -24, 47, 9, "#73b8c8");
    ctx.restore();
    for (let i = 0; i < 7; i++) {
      const d = (i / 7 + t * 1.3) % 1;
      ellipse(1040 - d * 43, 370 + 55 * d * d, 3.6, 5, "#4bacc8");
    }
  }
  if (scene >= 2) {
    for (let i = 0; i < 36; i++) {
      ctx.save();
      let progress = scene === 3 ? 1 : ease((t - i * 0.055) / 0.9);
      ctx.translate(
        964 + Math.cos(i * 2.55) * i * 2.5,
        427 + Math.sin(i * 2.55) * i * 0.52 - (1 - progress) * 70,
      );
      ctx.globalAlpha = fade * progress;
      ctx.rotate(Math.sin(i * 11) * 0.25);
      ctx.fillStyle = i % 2 ? "#cf9c4e" : "#edd081";
      ctx.fillRect(-13, 0, 26, 4);
      ctx.restore();
    }
    if (scene === 3) lens(858 + 197 * ease((t - 1.6) / 2), 264 + 41 * Math.cos(t * 1.25), 1);
  }
  ctx.restore();
}
(async () => {
  const logo = await loadImage("public/leaf.png");
  draw(50, logo);
  fs.writeFileSync("public/video/perawatan-cabai.jpg", canvas.toBuffer("image/jpeg", 90));
  const proc = spawn(
    process.env.FFMPEG || "ffmpeg",
    [
      "-v",
      "error",
      "-f",
      "rawvideo",
      "-pixel_format",
      "rgba",
      "-video_size",
      "1280x720",
      "-framerate",
      "24",
      "-i",
      "pipe:0",
      "-vcodec",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "19",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      "-y",
      "public/video/perawatan-cabai.mp4",
    ],
    { stdio: ["pipe", "inherit", "inherit"] },
  );
  const close = once(proc, "close");
  for (let frame = 0; frame < 576; frame++) {
    draw(frame, logo);
    if (!proc.stdin.write(canvas.data())) await once(proc.stdin, "drain");
  }
  proc.stdin.end();
  const [code] = await close;
  process.exitCode = code;
})();
