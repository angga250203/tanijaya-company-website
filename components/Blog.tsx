"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Search, X } from "lucide-react";
import { motion, useScroll } from "framer-motion";
import { crops } from "@/lib/content";
import type { PostSummary } from "@/lib/articles";
import { PostGrid } from "./Common";

export function BlogLibrary({ posts }: { posts: PostSummary[] }) {
  const [category, setCategory] = useState("Semua");
  const [crop, setCrop] = useState("");
  const [query, setQuery] = useState("");
  const categories = ["Semua", ...new Set(posts.map((p) => p.category))];
  const search = query.trim().toLocaleLowerCase("id");
  const matching = posts.filter(
    (p) =>
      (!crop || p.crop === crop) &&
      (category === "Semua" || category === p.category) &&
      [p.title, p.description, p.category, ...(p.keywords ?? [])]
        .join(" ")
        .toLocaleLowerCase("id")
        .includes(search),
  );
  return (
    <section className="section shell catalog">
      <div className="blog-filters">
        <div className="filter-bar" role="group" aria-label="Kategori artikel">
          {categories.map((c) => (
            <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="blog-tools">
          <select value={crop} onChange={(e) => setCrop(e.target.value)} aria-label="Filter komoditas">
            <option value="">Semua komoditas</option>
            {crops.map((c) => (
              <option key={c.file} value={c.file}>
                {c.name}
              </option>
            ))}
          </select>
          <div className="search">
            <Search size={18} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari artikel…"
              aria-label="Cari artikel"
            />
            {query && (
              <button aria-label="Hapus pencarian" onClick={() => setQuery("")}>
                <X size={17} />
              </button>
            )}
          </div>
        </div>
      </div>
      <div aria-live="polite" className="sr-only">
        {matching.length} artikel
      </div>
      {matching.length ? (
        <PostGrid posts={matching} />
      ) : (
        <div className="empty-state">
          <h2>Artikel belum ditemukan.</h2>
          <p>Coba kata kunci lain atau buka semua kategori.</p>
          <button
            className="button dark"
            onClick={() => {
              setQuery("");
              setCrop("");
              setCategory("Semua");
            }}
          >
            Semua Artikel
          </button>
        </div>
      )}
    </section>
  );
}

export function CopyButton({ text, label }: { text?: string; label: string }) {
  const [state, setState] = useState<"ready" | "done" | "manual">("ready");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copy() {
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text ?? window.location.href.split("#")[0]);
      setState("done");
      timer.current = setTimeout(() => setState("ready"), 2500);
    } catch {
      setState("manual");
    }
  }
  return (
    <div className="copy-control">
      <button type="button" className="button outline" onClick={copy} aria-live="polite">
        {state === "done" ? (
          <>
            <Check size={17} />
            Tersalin
          </>
        ) : (
          <>
            <Copy size={16} />
            {label}
          </>
        )}
      </button>
      {state === "manual" && (
        <label className="manual-copy">
          Pilih dan salin teks berikut secara manual.
          <textarea
            aria-label="Salin teks ini secara manual"
            readOnly
            value={text ?? window.location.href}
            onFocus={(e) => e.target.select()}
            autoFocus
          />
        </label>
      )}
    </div>
  );
}

export function ReadingProgress({ children }: { children: React.ReactNode }) {
  const article = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: article, offset: ["start start", "end end"] });
  return (
    <article ref={article}>
      <motion.div aria-hidden="true" className="read-progress" style={{ scaleX: scrollYProgress }} />
      {children}
    </article>
  );
}
