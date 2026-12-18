// Jalankan dari akar proyek dengan Node.js, @napi-rs/canvas dan FFmpeg.
const { createCanvas, GlobalFonts, Path2D, loadImage } = require("@napi-rs/canvas");
const fs = require("node:fs"),
  { spawn } = require("node:child_process"),
  { once } = require("node:events");
const stories = fs
  .readFileSync(__dirname + "/stories.txt", "utf8")
  .trim()
  .split(/\n\s*\n/)
  .map((block) => {
    const [header, ...shots] = block.split("\n").map((line) => line.split("|"));
    return { key: header[0], crop: header[1], title: header[2], shots };
  });
if (!process.argv[2]) {
  const index = Object.fromEntries(
    stories.map(({ key, title, shots }) => [key, { file: key, title, seconds: shots.length * 6 }]),
  );
  fs.writeFileSync("lib/film-index.json", JSON.stringify(index, null, 2) + "\n");
}
for (const n of [400, 500, 600])
  GlobalFonts.registerFromPath("public/fonts/poppins-latin-" + n + "-normal.woff2", "Poppins");
const canvas = createCanvas(960, 540),
  c = canvas.getContext("2d"),
  pi = Math.PI;
const dark = "#17392f",
  green = "#438059",
  leaf = "#84b947",
  ink = "#384f46",
  sky = "#dbefee",
  orange = "#e98848",
  wood = "#b57440";
let t, p, crop, logo;
const ease = (x) => 1 - (1 - Math.max(0, Math.min(1, x))) ** 3;
function draw(fn) {
  c.save();
  fn();
  c.restore();
}
function at(x, y, a, s, fn) {
  draw(() => {
    c.translate(x, y);
    c.rotate(a);
    c.scale(s, s);
    fn();
  });
}
function paint(path, fill, stroke, w = 3) {
  if (fill) {
    c.fillStyle = fill;
    c.fill(path);
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = w;
    c.stroke(path);
  }
}
function path(d, f, s, w) {
  paint(new Path2D(d), f, s, w);
}
function oval(x, y, rx, ry, f, s, w) {
  let a = new Path2D();
  a.ellipse(x, y, rx, ry, 0, 0, 2 * pi);
  paint(a, f, s, w);
}
function rect(x, y, w, h, r, f, s, l) {
  let a = new Path2D();
  a.roundRect(x, y, w, h, r);
  paint(a, f, s, l);
}
function text(str, x, y, size, weight = 500, color = dark, width = 0) {
  c.font = weight + " " + size + "px Poppins";
  c.fillStyle = color;
  let line = "",
    dy = 0;
  for (let word of str.split(" ")) {
    const trial = line ? line + " " + word : word;
    if (width && c.measureText(trial).width > width && line) {
      c.fillText(line, x, y + dy);
      dy += size * 1.22;
      line = word;
    } else line = trial;
  }
  c.fillText(line, x, y + dy);
  return y + dy;
}
function blade(x, y, angle, s, f = green) {
  at(x, y, angle, s, () => {
    path("M0 0 Q-59 -59 -2 -120 Q55 -59 0 0", f);
    path("M1 0 Q-7 -56 -2 -108 M-3 -33 L-18 -60 M-4 -52 L14 -81", null, "#d5ec9a", 2);
  });
}
function fruit(x, y, s, a = 0) {
  at(x, y, a, s, () => {
    if (crop === "tomat") {
      oval(0, 28, 34, 31, "#e65333");
      oval(-10, 23, 19, 24, "#f9673c");
      oval(-18, 13, 5, 7, "#ffb699");
      path("M-23 6 L-4 2 L0 -12 L5 2 L26 8 L5 8 L-7 18 L-5 8Z", green);
    } else if (crop === "kubis") {
      oval(0, 10, 67, 62, "#a8c963");
      for (let i = -2; i <= 2; i++)
        blade(i * 6, 70, i * 0.56, i === 0 ? 0.92 : 0.83, i % 2 ? "#90bd51" : "#5c9c55");
      path("M-56 -12 Q-39 46 15 58 Q-54 51 -56 -12", "#c8dc83");
    } else if (crop === "brokoli") {
      path("M-8 60 L0 -20 M0 36 L39 -8 M-3 22 L-35 -9", null, "#82ae53", 20);
      for (let j = 0; j < 12; j++) {
        const u = 49 * Math.sin(j * 2.4),
          v = -18 - 30 * Math.cos(j * 2.4);
        oval(u, v, 24, 22, j % 2 ? "#2d7349" : "#448750");
        for (let i = 0; i < 9; i++)
          oval(u + Math.cos(i * 3.6) * 14, v + Math.sin(i * 3.6) * 12, 5, 5, "#73aa57");
      }
    } else if (crop === "bawang-daun") {
      for (let j = -2; j <= 2; j++)
        at(j * 7, 44, j * 0.19, 0.8, () => {
          rect(-7, -136, 14, 152, 7, j % 2 ? green : "#5f9c4b");
          rect(-7, -22, 14, 64, 6, "#eeefc7");
        });
    } else if (crop === "jagung") {
      rect(-23, -52, 46, 113, 22, "#f1a833");
      for (let i = -2; i < 3; i++)
        for (let j = 0; j < 10; j++) oval(i * 8, -38 + j * 9, 3.6, 4.2, j % 2 ? "#ffe268" : "#ffce47");
      blade(3, 68, -0.35, 0.87, green);
      blade(-1, 68, 0.44, 0.92, leaf);
    } else if (["terong", "cabai", "cabai-rawit"].includes(crop)) {
      const aub = crop === "terong";
      path(
        aub
          ? "M0 0 C-15 0 -12 31 -34 63 C-65 121 12 131 18 79 Q32 0 0 0"
          : "M0 0 C-31 -1 -4 70 -40 99 Q8 86 15 29 Q20 1 0 0",
        aub ? "#683570" : crop === "cabai" ? "#df3e26" : "#fc7133",
      );
      path("M-16 10 Q0 -12 16 11 L4 8 L-3 18 L-7 8Z", green);
      path("M0 -10 L1 4", null, green, 5);
      path(aub ? "M-21 68 Q-36 96 -22 101" : "M-6 20 Q-5 35 -11 53", null, "#ffffff80", 4);
    } else {
      const bean = crop === "buncis" || crop === "kacang-panjang",
        l = crop === "kacang-panjang" ? 185 : crop === "timun-baby" ? 66 : 104;
      if (bean) {
        for (let i = -1; i <= 1; i++) {
          path(
            "M0 0 Q" + (i * 45 - 12) + " 60 " + i * 26 + " " + l,
            null,
            i === 0 ? "#4a9341" : "#86bc43",
            9,
          );
        }
      } else {
        rect(-19, 0, 38, l, 18, "#367045");
        rect(-12, 5, 7, l - 11, 4, "#8acc56");
        for (let i = 1; i < l / 9; i++) oval(5 + 4 * Math.sin(i), i * 9, 1.8, 2, "#9ebc5d");
      }
    }
  });
}
// A simplified symptom close-up for each crop, shown only in the disease films.
function closeUp() {
  c.beginPath();
  c.arc(0, 0, 50, 0, 2 * pi);
  c.clip();
  c.fillStyle = "#759b45";
  c.fillRect(-51, -51, 102, 102);
  c.translate(3 * Math.sin(t * 1.9), 2 * Math.cos(t * 1.2));
  const gold = "#e7d458",
    ochre = "#875038",
    light = "#c6d886";
  if (crop === "kubis") {
    rect(-80, -80, 160, 160, 0, "#99663d");
    path("M-6 -60 Q-4 0 12 58 M0 -5 Q-34 0 -33 47 M3 0 Q36 -8 33 52", null, "#f2d599", 5);
    oval(-3, -15, 14, 31, "#f4e5b6");
    oval(-18, 1, 15, 12, "#f7deb0");
    oval(17, 6, 16, 10, "#f1cd8a");
    oval(8, 21, 8, 16, "#edd5a0");
  } else if (crop === "jagung") {
    for (let i = -3; i <= 3; i++)
      path("M" + (i * 14 - 30) + " 65 l58 -130", null, i % 2 ? "#f2edb1" : "#bbd481", i % 2 ? 6 : 3);
  } else if (crop === "bawang-daun") {
    rect(-25, -77, 50, 145, 7, "#a8bc5b");
    for (let i = 0; i < 90; i++)
      oval(
        12 * Math.sin(2.4 * i) + 6 * Math.cos(i * 1.2),
        i * 0.72 - 32,
        4,
        2.5,
        i % 3 ? "#c8bbd9b0" : "#9584a6b0",
      );
  } else if (crop === "cabai" || crop === "buncis") {
    const red = crop === "cabai";
    path("M-42 69 Q0 -16 20 -72", null, red ? "#ee532b" : "#8ec74d", red ? 72 : 47);
    for (const [x, y, r] of [
      [-5, 0, 12],
      [-21, 26, 6],
      [9, -22, 7],
    ]) {
      oval(x, y, r, r * 1.15, red ? "#8a3021" : "#77342e", red ? "#c33722" : "#a6564a", 3);
      oval(x - 1, y + 1, r * 0.64, r * 0.71, red ? "#c16947" : "#b57763");
      oval(x + 1, y - 1, 2, 2, "#432b21");
    }
  } else {
    if (crop === "terong") {
      path("M-55 -60 L64 -60 L-49 65 Z", "#d5c844");
    }
    if (crop === "cabai-rawit") {
      rect(-60, -60, 120, 120, 0, "#dfd04d");
      path("M-59 12 Q-18 -2 -26 -54 Q47 -14 66 -56 L48 -6 Q-18 12 -58 62Z", "#8aad42");
    }
    path(
      "M-46 49 L44 -48 M-21 23 L-20 -50 M-1 1 L-2 -55 M17 -16 L18 -56 M-22 23 L63 19 M-1 1 L53 0 M18 -17 L53 -19",
      null,
      light,
      2,
    );
    if (crop === "mentimun") {
      path("M-18 -26 L-3 -30 L-3 0 L-18 15 Z M6 6 L29 4 L28 17 L-9 18Z M20 -20 L19 -39 L36 -36Z", gold);
    } else if (crop === "kacang-panjang") {
      for (let i = 0; i < 50; i++)
        oval(
          Math.sin(i * 4.5) * 38,
          Math.cos(i * 1.23) * 34,
          (i % 3) + 5,
          5,
          i % 3 ? "#ebdb63" : "#afc54c",
        );
    } else if (crop === "timun-baby") {
      for (let i = 0; i < 120; i++) {
        const j = i % 3;
        oval(
          [-20, 10, 24][j] + Math.sin(i * 1.16) * 12,
          [0, 22, -21][j] + Math.cos(i * 2.36) * 12,
          4,
          3,
          "#fffef0ae",
        );
      }
    } else if (crop === "brokoli" || crop === "tomat") {
      for (const [x, y, r] of [
        [-14, -11, 16],
        [16, 14, 12],
        [-25, 20, 5],
        [16, -23, 5],
      ]) {
        oval(x, y, r, r, ochre, "#cdbc52", 2);
        for (let k = 3; k < r; k += 4) oval(x, y, k, k, null, "#593c2e", 1.5);
      }
    }
  }
}

function plant(mode) {
  const sway = 0.035 * Math.sin(2 * t);
  if (mode === "stake") {
    for (let i = -1; i <= 1; i += 2) path("M" + i * 105 + " 112 l0 -243", null, wood, 9);
    for (let j = -1; j < 2; j++) rect(-108, j * 75 - 20, 216, 4, 2, "#d3a672");
  }
  const head = ["kubis", "brokoli", "bawang-daun"].includes(crop);
  at(0, 112, sway * 0.34, 0.65 + 0.35 * ease(t / 1.8), () => {
    if (head) {
      if (crop !== "bawang-daun") for (let i of [-1, 1]) blade(0, 0, i * 0.89, 1.35, green);
      fruit(0, -94, 1.36);
    } else {
      path("M0 0 Q14 -110 0 -228 M1 -149 Q-42 -211 -74 -175 M2 -129 Q34 -187 77 -153", null, green, 8);
      for (let j = 0; j < 8; j++) {
        const dir = j % 2 === 0 ? -1 : 1;
        blade(0, -38 - j * 26, dir * (1.22 - 0.09 * j) + sway, 0.9, j % 3 ? green : leaf);
      }
      if (crop === "jagung") {
        fruit(-32, -136, 0.95, -0.34);
        fruit(42, -100, 0.86, 0.32);
      } else {
        for (let i of [-1, 1])
          fruit(i * 74, -164 + i * 11, crop === "cabai-rawit" ? 0.64 : 1, sway + i * 0.11);
      }
    }
  });
  if (mode === "inspect" || mode === "symptom") {
    const x = Math.sin(t * 1.45) * 75,
      y = -36 + 32 * Math.cos(t * 1.68);
    const detail = mode === "symptom" ? ease((t - 0.6) / 1.2) : 0;
    at(x * (1 - 0.88 * detail), y * (1 - 0.82 * detail), 0, ease(t / 0.7) * (1 + 0.54 * detail), () => {
      path("M36 35 L83 82", null, dark, 19);
      oval(0, 0, 54, 54, "#def7ff57", dark, 8);
      if (detail > 0)
        draw(() => {
          c.globalAlpha = detail;
          closeUp();
        });
      path("M-36 -9 Q-27 -34 -9 -36", null, "white", 5);
    });
  }
  if (mode === "water") {
    at(130, 6, -0.3 + 0.13 * Math.cos(t * 2), 0.84, () => {
      rect(-41, -35, 80, 79, 13, "#448698");
      rect(27, -22, 53, 44, 20, null, "#448698", 10);
      path("M-38 21 L-88 -34 L-107 -19 L-43 45", "#448698");
      rect(-47, -37, 93, 10, 5, "#79bdce");
    });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7 + t * 1.4) % 1;
      oval(46 - 24 * a, 10 + 104 * a * a, 3.6, 6, "#409dbb");
    }
  }
}
function crate(y, scale) {
  at(0, y, 0, scale, () => {
    rect(-111, -38, 222, 102, 6, "#855437");
    for (let i = -2; i < 3; i++) {
      const q = ease((t - 0.13 * (i + 2)) / 0.7);
      fruit(i * 39, -36 - (1 - q) * 180, 0.61, i * 0.25);
    }
    for (let j = 0; j < 3; j++) {
      rect(-119, -20 + 30 * j, 238, 25, 4, j % 2 ? "#c78245" : "#e4a35b");
      for (let d of [-105, 105]) oval(d, -8 + j * 30, 3, 3, "#855437");
    }
    rect(-41, 1, 82, 31, 4, "#fffaeb");
    text("Tani Jaya", -35, 23, 15, 600);
  });
}
function prop(mode) {
  if (mode === "list" || mode === "seed") {
    rect(-87, -119, 187, 249, 18, "#235447");
    rect(-75, -106, 163, 224, 10, "#fffdf4");
    if (mode === "list") {
      rect(-36, -128, 83, 29, 8, "#edb45f");
      for (let i = 0; i < 3; i++) {
        const y = -57 + i * 52;
        rect(-52, y, 24, 24, 5, null, "#81a987");
        rect(-9, y + 7, 73, 8, 4, "#c5d8bb");
        draw(() => {
          c.setLineDash([48, 48]);
          c.lineDashOffset = 48 * (1 - ease((t - 0.3 - i * 0.85) / 0.8));
          path("M-49 " + (y + 11) + " l9 9 l19 -24", null, green, 6);
        });
      }
    } else {
      rect(-75, -106, 163, 44, 6, green);
      text("BENIH", -27, -76, 21, 600, "white");
      fruit(6, crop === "jagung" ? 17 : -32, 0.95, 0.1 * Math.sin(t * 2));
      rect(-47, 86, 107, 9, 4, "#c4db92");
    }
  } else if (mode === "clock") {
    oval(0, 0, 120, 120, "#fdfff8", green, 12);
    for (let i = 0; i < 12; i++) at(0, 0, (pi * i) / 6, 1, () => rect(-3, -104, 6, 12, 3, dark));
    at(0, 0, t * 0.82, 1, () => rect(-4, -81, 8, 90, 4, orange));
    at(0, 0, t * 0.15 + 1, 1, () => rect(-6, -61, 12, 72, 6, dark));
    oval(0, 0, 10, 10, dark);
  } else if (mode === "shield") {
    path("M0 -126 Q57 -84 111 -85 Q130 66 0 132 Q-130 66 -111 -85 Q-57 -84 0 -126Z", green, "#c5e49b", 9);
    draw(() => {
      c.setLineDash([175, 175]);
      c.lineDashOffset = 175 * (1 - ease((t - 0.3) / 1.65));
      path("M-53 0 L-12 44 L59 -45", null, "white", 18);
    });
  } else if (mode === "truck") {
    at(-44 + 13 * t, 24 + Math.sin(10 * t) * 1.4, 0, 0.91, () => {
      crate(-40, 0.83);
      rect(-141, 12, 305, 52, 10, "#fffae7");
      rect(45, -57, 95, 103, 10, orange);
      rect(60, -45, 65, 49, 7, "#285751");
      rect(78, -45, 5, 48, 1, "#fff2d5");
      for (let i of [-91, 105]) {
        oval(i, 67, 29, 29, dark);
        at(i, 67, t * 5, 1, () => {
          oval(0, 0, 16, 16, "#c3c5b6");
          rect(-2, -16, 4, 32, 2, "#849688");
        });
      }
    });
  } else if (mode === "weigh") {
    rect(-80, 27, 160, 100, 18, green);
    oval(0, 75, 45, 45, "#fffcdf", dark, 3);
    for (let i = -4; i <= 4; i++) at(0, 75, (pi * i) / 7, 1, () => rect(-1.5, -39, 3, 7, 1, dark));
    at(0, 75, -1.67 + 2.59 * ease(t / 2) + 0.14 * Math.sin(8 * t) * Math.exp(-t), 1, () =>
      rect(-3, -33, 6, 37, 3, "#de6734"),
    );
    oval(0, 75, 6, 6, dark);
    rect(-130, 12, 260, 15, 7, dark);
    crate(-45, 0.87);
  } else if (mode === "box") crate(29, 1.3);
  else plant(mode);
}
function frame(story, index, sec) {
  crop = story.crop;
  t = sec;
  p = ease(t / 0.6);
  const [mode, headline, hint] = story.shots[index],
    count = story.shots.length;
  c.lineCap = "round";
  c.lineJoin = "round";
  c.fillStyle = "#fbf9f1";
  c.fillRect(0, 0, 960, 540);
  c.drawImage(logo, 47, 42, 25, 31);
  text("Tani Jaya", 80, 67, 23, 600);
  text(story.title, 48, 146, 19, 600, green);
  draw(() => {
    c.globalAlpha = p;
    c.translate((1 - p) * 22, 0);
    const y = text(headline, 45, 213, 40, 600, dark, 425);
    const end = text(hint, 48, y + 53, 21, 400, ink, 404);
    if (end > 428) throw Error(story.key + " overset text " + end);
  });
  at(703, 269, 0, 1, () => {
    draw(() => {
      c.beginPath();
      c.arc(0, 0, 209, 0, 2 * pi);
      c.clip();
      rect(-214, -214, 428, 428, 0, index % 2 ? sky : "#e5efdb");
      oval(-104, -111 - 7 * Math.sin(t), 39, 39, "#ffcc72");
      for (let i = 0; i < 3; i++) oval(65 + i * 31 - t * 5, -124 - (i % 2) * 13, 34, 15, "#ffffffbe");
      for (let i = 0; i < 2; i++)
        oval(
          (i ? 129 : -131) - (mode === "truck" ? t * 12 : 0),
          195 - i * 23,
          235,
          149,
          i ? "#a0c78a" : "#bed99a",
        );
      rect(-211, 110, 422, 101, 0, mode === "truck" ? "#aa9d83" : "#cdab72");
      oval(0, 133, 136, 13, "#6754343d");
      if (mode === "truck")
        for (let i = -1; i < 6; i++) rect(i * 111 - ((t * 155) % 111) - 194, 136, 59, 5, 2, "#fff7df");
      at(0, (1 - p) * 18, 0, 0.91 + 0.09 * p, () => prop(mode));
    });
  });
  text("0" + (index + 1) + "   /   0" + count, 48, 478, 16, 600);
  for (let j = 0; j < count; j++) {
    const w = 305 / count,
      x = 136 + w * j;
    rect(x, 469, w - 7, 5, 3, "#dce4d2");
    let value = j < index ? 1 : j === index ? t / 6 : 0;
    if (value) rect(x, 469, (w - 7) * value, 5, 3, green);
  }
}
async function render(story) {
  const path = "public/video/" + story.key;
  const seconds = (i) => "00:00:" + String(i * 6).padStart(2, "0") + ".000";
  let vtt = "WEBVTT\n\n";
  story.shots.forEach(([_, title, detail], i) => {
    frame(story, i, 2);
    vtt += seconds(i) + " --> " + seconds(i + 1) + "\n" + title + ". " + detail + "\n\n";
  });
  fs.writeFileSync(path + ".vtt", vtt);
  frame(story, 0, 2.1);
  fs.writeFileSync(path + ".jpg", canvas.toBuffer("image/jpeg", 91));
  if (process.env.POSTERS_ONLY) return;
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
      "960x540",
      "-framerate",
      "24",
      "-i",
      "pipe:0",
      "-vcodec",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "20",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      "-y",
      path + ".mp4",
    ],
    { stdio: ["pipe", "inherit", "inherit"] },
  );
  const closed = once(proc, "close");
  for (let f = 0; f < 144 * story.shots.length; f++) {
    frame(story, Math.floor(f / 144), (f % 144) / 24);
    if (!proc.stdin.write(canvas.data())) await once(proc.stdin, "drain");
  }
  proc.stdin.end();
  if ((await closed)[0] !== 0) throw Error(path);
  console.log(story.key);
}
(async () => {
  logo = await loadImage("public/leaf.png");
  for (const st of stories)
    if (
      !process.argv[2] ||
      st.key === process.argv[2] ||
      (process.argv[2] === "symptoms" && st.shots[0][0] === "symptom")
    )
      await render(st);
})();
