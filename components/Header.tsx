"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import Brand from "./Brand";
import { navigation } from "@/lib/content";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const groups = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    function sync() {
      setSolid(window.scrollY > 24);
      const current = groups.filter(el => el.getBoundingClientRect().top < window.innerHeight * .35).at(-1);
      setActive(current?.dataset.nav || "beranda");
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && trigger.current?.getAttribute("aria-expanded") === "true") { setOpen(false); trigger.current.focus(); }
    }
    const desktop = matchMedia("(min-width: 901px)");
    const resize = () => { if(desktop.matches) setOpen(false); };
    sync(); window.addEventListener("scroll", sync, { passive: true }); document.addEventListener("keydown", escape);
    desktop.addEventListener("change",resize);
    return () => { window.removeEventListener("scroll", sync); document.removeEventListener("keydown",escape); desktop.removeEventListener("change",resize); };
  }, []);
  const links = navigation.map(([name, id]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)} aria-current={active === id ? "location" : undefined}>{name}</a>);
  return <header className={'header ' + (solid || open ? 'solid' : '')}>
    <div className="shell nav-shell">
      <Brand/><nav className="desktop-nav" aria-label="Navigasi utama">{links}</nav>
      <a className="nav-cta" href="#kontak"><MessageCircle size={16}/>Hubungi Kami</a>
      <button ref={trigger} className="menu-trigger" onClick={() => setOpen(!open)} aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} aria-controls="mobile-nav">{open ? <X/> : <Menu/>}</button>
    </div>
    <AnimatePresence>{open && <motion.nav id="mobile-nav" aria-label="Navigasi seluler" className="mobile-nav" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.2}}>{links}</motion.nav>}</AnimatePresence>
  </header>;
}
