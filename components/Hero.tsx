"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { crops } from "@/lib/content";
import { Film, journeyFilm } from "./Film";

function WatchFilm() {
  const modal = useRef<HTMLDialogElement>(null);
  function play() {
    const dialog = modal.current;
    if (!dialog) return;
    dialog.showModal();
    const v = dialog.querySelector("video");
    if (v) {
      v.currentTime = 0;
      void v.play().catch(() => {
        /* Playback is also available via native controls. */
      });
    }
  }
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={play} className="button watch-film">
        <Play size={15} fill="currentColor" />
        Tonton Video
      </button>
      <dialog
        ref={modal}
        className="film-modal"
        aria-label={journeyFilm.title}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
        onClose={() => modal.current?.querySelector("video")?.pause()}
      >
        <div>
          <div className="film-head">
            <span>Perjalanan hasil panen</span>
            <button
              type="button"
              className="round"
              aria-label="Tutup video"
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
          </div>
          <Film video={journeyFilm} />
        </div>
      </dialog>
    </>
  );
}
function HarvestSelector() {
  const [i, setI] = useState(2);
  const crop = crops[i];
  const change = (direction: number) => setI((last) => (last + direction + crops.length) % crops.length);
  return (
    <div className="farm-pick">
      <Link href={"/komoditas/" + crop.file + "/"} className="pick-link" aria-label={"Lihat " + crop.name}>
        <motion.div
          className="pick-img"
          key={crop.file}
          initial={{ opacity: 0, y: 8, rotate: -9 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
        >
          <Image src={"/" + crop.file + ".webp"} alt="" width={128} height={104} />
        </motion.div>
        <span aria-live="polite">
          <small>Komoditas kami</small>
          <strong>{crop.name}</strong>
        </span>
      </Link>
      <button aria-label="Komoditas sebelumnya" onClick={() => change(-1)}>
        <ChevronLeft />
      </button>
      <button aria-label="Komoditas berikutnya" onClick={() => change(1)}>
        <ChevronRight />
      </button>
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "13%"]);
  return (
    <section className="valley" ref={ref} id="beranda">
      <motion.div className="valley-image" style={{ y: reduced ? 0 : y }}>
        <Image alt="" src="/photos/lembah.webp" fill priority fetchPriority="high" />
      </motion.div>
      <div className="valley-content">
        <h1>
          <span>Dari Kebun Petani,</span>
          <span>
            ke Pasar{" "}
            <em>
              Anda.
              <svg
                width="225"
                height="18"
                viewBox="0 0 225 18"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M3 15 Q98 -4 222 9 Q109 6 4 18Z"
                  initial={{ pathLength: 0, fillOpacity: 0 }}
                  animate={{ pathLength: 1, fillOpacity: 1 }}
                  transition={{ delay: 0.45, duration: 0.7 }}
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </em>
          </span>
        </h1>
        <p>
          Tani Jaya menyalurkan sayuran segar dari petani ke pembeli. Penjemputan hasil panen gratis di
          Candipuro, Lumajang.
        </p>
        <div className="actions">
          <Link href="/komoditas/" className="button pick-cta">
            Lihat Komoditas <ArrowUpRight size={19} />
          </Link>
          <WatchFilm />
        </div>
      </div>
      <div className="shell valley-bottom">
        <HarvestSelector />
        <a className="valley-scroll" href="#layanan" aria-label="Gulir ke perjalanan hasil panen">
          <ArrowDown size={22} />
        </a>
      </div>
    </section>
  );
}
