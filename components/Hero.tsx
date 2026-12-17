"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Sprout } from "lucide-react";
import { crops } from "@/lib/content";
import { ProcessTour } from "./Interactions";

const scenes = [
  {
    photo: "petani",
    top: "Menghubungkan",
    bottom: "Petani & Pasar.",
    label: "Mitra Perdagangan Hasil Pertanian",
    text: "Tani Jaya mengumpulkan, mengelola, dan menyalurkan sayuran segar dari petani kepada pembeli dan mitra usaha.",
    href: "/tentang/",
    action: "Kenali Tani Jaya",
  },
  {
    photo: "panen",
    top: "Mengelola",
    bottom: "Hasil Panen.",
    label: "Pengumpulan & Pengelolaan",
    text: "Dari penerimaan hingga penimbangan, kami mencatat hasil panen agar persediaan siap memenuhi kebutuhan pembeli.",
    href: "/layanan/",
    action: "Jelajahi Layanan",
  },
  {
    photo: "hero",
    top: "Bertumbuh",
    bottom: "Bersama Petani.",
    label: "Kemitraan Tani Jaya",
    text: "Kami membuka peluang kerja sama bagi petani, pemasok, dan pembeli yang ingin membangun hubungan dagang secara langsung.",
    href: "/kemitraan/",
    action: "Lihat Kemitraan",
  },
];

function CropSpotlight() {
  const [current, setCurrent] = useState(0);
  const crop = crops[current];
  const reduced = useReducedMotion();
  const tilt = useSpring(0, { stiffness: 200, damping: 20 });
  return (
    <motion.div
      className="spotlight glass"
      style={{ rotateY: tilt, transformPerspective: 780 }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        tilt.set(((event.clientX - box.left) / box.width - 0.5) * 13);
      }}
      onPointerLeave={() => tilt.set(0)}
    >
      <Link
        className="spotlight-link"
        href={"/komoditas/" + crop.file + "/"}
        aria-label={"Lihat komoditas " + crop.name}
      >
        <motion.div
          key={crop.file}
          className="produce-cutout"
          initial={{ rotate: -10, y: 10, opacity: 0.25 }}
          animate={{ rotate: 0, y: 0, opacity: 1 }}
        >
          <Image src={"/" + crop.file + ".webp"} width={165} height={140} alt="" />
        </motion.div>
        <div aria-live="polite">
          <span>Komoditas kami</span>
          <strong>{crop.name}</strong>
        </div>
      </Link>
      <button
        className="round glass"
        aria-label="Komoditas berikutnya"
        onClick={() => setCurrent((current + 1) % crops.length)}
      >
        <ChevronRight />
      </button>
    </motion.div>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const { scrollY } = useScroll();
  const reduced = useReducedMotion();
  const y = useTransform(scrollY, [0, 970], [0, 110]);
  const offset = useMotionValue(0);
  const x = useSpring(offset, { stiffness: 55, damping: 20 });
  const scene = scenes[index];
  const change = (by: number) => setIndex((i) => (i + by + scenes.length) % scenes.length);
  return (
    <section
      id="beranda"
      className="hero"
      aria-label="Tani Jaya"
      onPointerMove={(e) => {
        if (e.pointerType === "mouse" && !reduced) offset.set((0.5 - e.clientX / window.innerWidth) * 13);
      }}
      onPointerLeave={() => offset.set(0)}
      onTouchStart={(e) => {
        touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        if (!touch.current || document.querySelector("dialog[open]")) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) change(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <motion.div className="hero-visual" style={{ y, x }} aria-hidden="true">
        {scenes.map((s, i) => (
          <Image
            key={s.photo}
            className={"scene scene-" + i + (index === i ? " current" : "")}
            src={"/photos/" + s.photo + ".webp"}
            alt=""
            fill
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "low"}
          />
        ))}
      </motion.div>
      <div className="hero-shade" />
      <div className="shell hero-inner">
        <div className="hero-copy" aria-live="polite">
          <div key={scene.photo} className="intro">
            <div className="eyebrow">
              <Sprout size={20} strokeWidth={1.8} />
              {scene.label}
            </div>
            <h1>
              {[scene.top, scene.bottom].map((line) => (
                <span className="line" key={line}>
                  <span>{line}</span>
                </span>
              ))}
            </h1>
            <p>{scene.text}</p>
          </div>
          <div className="actions">
            <Link className="button primary" href={scene.href}>
              {scene.action}
            </Link>
            <ProcessTour />
          </div>
        </div>
        <div className="hero-base">
          <div className="photo-controls">
            <button className="glass round" onClick={() => change(-1)} aria-label="Foto sebelumnya">
              <ChevronLeft />
            </button>
            <button className="glass round" onClick={() => change(1)} aria-label="Foto berikutnya">
              <ChevronRight />
            </button>
            <div className="photo-track">
              <span>0{index + 1}</span>
              <div>
                {scenes.map((s, i) => (
                  <button
                    key={s.photo}
                    aria-label={"Tampilkan " + s.label}
                    onClick={() => setIndex(i)}
                    aria-current={index === i ? "true" : undefined}
                  >
                    {index === i && (
                      <motion.span
                        layoutId="photo-index"
                        transition={{ type: "spring", stiffness: 190, damping: 26 }}
                      />
                    )}
                  </button>
                ))}
              </div>
              <span>0{scenes.length}</span>
            </div>
          </div>
          <CropSpotlight />
        </div>
      </div>
    </section>
  );
}
