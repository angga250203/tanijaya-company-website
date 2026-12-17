"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { crops } from "@/lib/content";

export default function CropGallery() {
  const [group, setGroup] = useState("Semua");
  const groups = ["Semua", ...new Set(crops.map((c) => c.group))];
  return (
    <>
      <div className="filter-bar" role="group" aria-label="Jenis komoditas">
        {groups.map((item) => (
          <button key={item} aria-pressed={group === item} onClick={() => setGroup(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="crop-grid">
        {crops
          .filter((c) => group === "Semua" || c.group === group)
          .map((c) => (
            <motion.div
              layout="position"
              key={c.file}
              initial={{ opacity: 0.4, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Link className="crop-card" href={"/komoditas/" + c.file + "/"}>
                <div className="cutout-stage">
                  <Image src={"/" + c.file + ".webp"} alt="" width={370} height={325} />
                </div>
                <div>
                  <h2>{c.name}</h2>
                  <p>{c.detail}</p>
                  <span className="text-link">Lihat detail</span>
                </div>
              </Link>
            </motion.div>
          ))}
      </div>
    </>
  );
}
