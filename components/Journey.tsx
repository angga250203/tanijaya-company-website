"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { services } from "@/lib/content";

const stages = [
  {
    photo: "petik",
    name: "Panen",
    alt: "Petani mengangkat kubis dari kebun",
    text: "Petani memberi kabar waktu petik dan jumlah sayuran yang siap dikumpulkan.",
  },
  {
    photo: "sepakat",
    name: "Pemilihan",
    alt: "Pembeli dan petani memeriksa tomat bersama",
    text: "Petani dan pembeli menyepakati ukuran, warna, serta tingkat kematangan sayuran.",
  },
  {
    photo: "timbang",
    name: "Penimbangan",
    alt: "Cabai merah dalam keranjang di atas timbangan",
    text: "Setiap kelompok ditimbang dan dicatat agar berat bersihnya sesuai dengan pesanan.",
  },
  {
    photo: "antar",
    name: "Pengiriman",
    alt: "Mobil bak terbuka mengangkut sayuran melintasi perbukitan",
    text: "Sayuran dikemas dan dikirim sesuai jadwal, lalu diperiksa bersama saat tiba.",
  },
];
export default function Journey() {
  const [active, select] = useState(0);
  return (
    <div className="stages">
      {stages.map((s, i) => {
        const expanded = i === active;
        return (
          <article key={s.photo} className={"stage" + (expanded ? " is-open" : "")}>
            <Image src={"/photos/" + s.photo + ".webp"} alt={s.alt} fill />
            <button
              className="stage-choose"
              type="button"
              onClick={() => select(i)}
              aria-expanded={expanded}
              aria-controls={"phase-" + i}
              aria-label={"Tahap " + (i + 1) + ", " + s.name}
            >
              <span>0{i + 1}</span>
              {!expanded && <Plus size={20} />}
            </button>
            <div className="stage-caption">
              <h3>{s.name}</h3>
              <div id={"phase-" + i}>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.23, duration: 0.36 }}
                    >
                      <p>{s.text}</p>
                      <Link href={"/layanan/#" + services[i].slug}>
                        Detail layanan <ArrowUpRight size={17} />
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
