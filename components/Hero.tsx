"use client";
import { useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Leaf, MapPinned, MessageCircle, Sprout } from "lucide-react";

const scenes = [
  { src: "hero", label: "Lanskap pertanian" }, { src: "panen", label: "Aktivitas panen" }, { src: "tomat", label: "Komoditas sayuran" },
];
export default function Hero() {
  const [slide, setSlide] = useState(0);
  const { scrollY } = useScroll();
  const reduced = useReducedMotion();
  const y = useTransform(scrollY,[0,850],[0,75]);
  const change = (amount: number) => setSlide(i => (i + amount + scenes.length) % scenes.length);
  return <section id="beranda" data-nav="beranda" className="hero" aria-labelledby="headline">
    <motion.div className="hero-visual" style={{y:reduced ? 0 : y}} aria-hidden="true">
      {scenes.map((s,i) => <div key={s.src} className={'scene scene-' + i + (slide === i ? ' visible' : '')} style={{backgroundImage:'url(/photos/' + s.src + '.webp)'}} />)}
    </motion.div>
    <div className="hero-shade"/>
    <div className="shell hero-inner">
      <div className="hero-copy">
        <div className="hero-tag"><Sprout size={16}/> Perdagangan Hasil Pertanian</div>
        <h1 id="headline">Menjembatani Petani<br className="wide-break"/> dengan Peluang Pasar<br className="wide-break"/> <em>yang Lebih Luas.</em></h1>
        <p>Tani Jaya bergerak dalam pengumpulan, perdagangan, dan distribusi hasil pertanian untuk mendukung rantai pasok sayuran yang lebih terorganisasi.</p>
        <div className="actions"><a className="button primary" href="#tentang"><Leaf size={17}/>Kenali Tani Jaya</a><a className="button glass" href="#kontak"><MessageCircle size={17}/>Hubungi Kami</a></div>
      </div>
      <div className="hero-foot">
        <div className="photo-caption" aria-live="polite"><MapPinned size={17}/>{scenes[slide].label}</div>
        <div className="slider"><span className="slide-count"><b>{String(slide+1).padStart(2,'0')}</b><i/>03</span>
          <button onClick={() => change(-1)} aria-label="Foto sebelumnya"><ChevronLeft size={18}/></button><button onClick={() => change(1)} aria-label="Foto berikutnya"><ChevronRight size={18}/></button>
        </div>
      </div>
    </div>
  </section>;
}
