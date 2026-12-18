"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight, MessageCircle, Truck } from "lucide-react";
import Brand from "./Brand";
import { navigation, pickupPath } from "@/lib/content";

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
  const header = useRef<HTMLElement>(null);
  const panel = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  function close() {
    setOpen(false);
  }

  useEffect(() => {
    const scroll = () => setSolid(window.scrollY > 45);
    const desktop = matchMedia("(min-width: 1060px)");
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("scroll", scroll);
      desktop.removeEventListener("change", close);
    };
  }, []);
  useEffect(close, [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        trigger.current?.focus({ preventScroll: true });
      }
    };
    const onFocus = (e: FocusEvent) => {
      if (!header.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open]);

  const ease = [0.22, 0.78, 0.23, 1] as const;
  const active = (url: string) => (url === "/" ? path === "/" : path.split("/")[1] === url.split("/")[1]);
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="menu-veil"
        initial={false}
        animate={{ opacity: open ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : open ? 0.29 : 0.21, ease }}
        style={{ pointerEvents: open ? "auto" : "none" }}
        onClick={close}
      />
      <header ref={header} className={"header" + (solid ? " solid" : "")}>
        <div className="shell nav-shell">
          <Brand onClick={close} />
          <nav aria-label="Navigasi utama" className="desktop-nav">
            {navigation.map(([name, url]) => (
              <Link href={url} key={url} aria-current={active(url) ? "page" : undefined}>
                {active(url) && (
                  <motion.span
                    className="active-link"
                    layoutId="nav-active"
                    transition={{ type: "spring", bounce: 0.18, duration: 0.48 }}
                  />
                )}
                <span>{name}</span>
              </Link>
            ))}
          </nav>
          <Link href="/kontak/" onClick={close} className="nav-cta">
            <MessageCircle size={18} />
            Hubungi Kami
          </Link>
          <button
            className="menu-trigger round"
            type="button"
            ref={trigger}
            aria-controls="mobile-nav"
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => {
              if (!open && panel.current) panel.current.scrollTop = 0;
              setOpen((value) => !value);
            }}
          >
            <span className="menu-glyph" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
        <motion.nav
          id="mobile-nav"
          ref={panel}
          aria-label="Navigasi seluler"
          className="mobile-nav"
          inert={!open}
          aria-hidden={!open}
          initial={false}
          animate={{
            opacity: open ? 1 : 0,
            y: open || reduced ? 0 : -12,
            scale: open || reduced ? 1 : 0.97,
          }}
          transition={{
            duration: reduced ? 0 : open ? 0.34 : 0.23,
            ease: open ? ease : [0.35, 0, 0.45, 1],
          }}
        >
          {navigation.map(([name, url], index) => (
            <Link
              key={url}
              href={url}
              prefetch={false}
              onClick={close}
              aria-current={active(url) ? "page" : undefined}
              style={{ transitionDelay: open && !reduced ? 30 + index * 22 + "ms" : "0ms" }}
            >
              {name}
              <ChevronRight size={17} aria-hidden="true" />
            </Link>
          ))}
          <Link className="menu-pickup" href={pickupPath} prefetch={false} onClick={close}>
            <Truck size={20} aria-hidden="true" />
            <span>
              Jemput panen gratis<small>Wilayah Candipuro</small>
            </span>
            <ChevronRight size={17} aria-hidden="true" />
          </Link>
        </motion.nav>
      </header>
    </>
  );
}
