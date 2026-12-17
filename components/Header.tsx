"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import Brand from "./Brand";
import { navigation } from "@/lib/content";

export default function Header() {
  const path = usePathname();
  const router = useRouter();
  useEffect(() => {
    if (path !== "/") return;
    // Preserve bookmarks from the original one-page site.
    const destinations: Record<string, string> = {
      "#proses": "/layanan/#proses",
      "#kontak": "/kontak/",
      "#layanan-1": "/layanan/#pengumpulan",
      "#layanan-2": "/layanan/#perdagangan",
      "#layanan-3": "/layanan/#pengelolaan",
      "#layanan-4": "/layanan/#distribusi",
    };
    const followBookmark = () => {
      const target = destinations[window.location.hash];
      if (target) router.replace(target);
    };
    followBookmark();
    window.addEventListener("hashchange", followBookmark);
    return () => window.removeEventListener("hashchange", followBookmark);
  }, [path, router]);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function scroll() {
      setSolid(window.scrollY > 45);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && trigger.current?.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        trigger.current.focus();
      }
    }
    const desktop = matchMedia("(min-width: 1060px)");
    const close = () => setOpen(false);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("keydown", escape);
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("keydown", escape);
      desktop.removeEventListener("change", close);
    };
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [path]);

  function links(mobile: boolean) {
    return navigation.map(([name, url]) => {
      const active = url === "/" ? path === "/" : path.split("/")[1] === url.split("/")[1];
      return (
        <Link
          href={url}
          key={url}
          onClick={() => setOpen(false)}
          aria-current={active ? "page" : undefined}
        >
          {active && !mobile && (
            <motion.span
              className="active-link"
              layoutId="nav-active"
              transition={{ type: "spring", bounce: 0.18, duration: 0.48 }}
            />
          )}
          <span>{name}</span>
        </Link>
      );
    });
  }

  return (
    <header
      className={"header" + (solid || open ? " solid" : "")}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="shell nav-shell">
        <Brand />
        <nav aria-label="Navigasi utama" className="desktop-nav glass">
          {links(false)}
        </nav>
        <Link href="/kontak/" onClick={() => setOpen(false)} className="nav-cta">
          <MessageCircle size={18} />
          Hubungi Kami
        </Link>
        <button
          className="menu-trigger glass round"
          ref={trigger}
          aria-controls="mobile-nav"
          aria-expanded={open}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Navigasi seluler"
            className="mobile-nav shell"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            {links(true)}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
