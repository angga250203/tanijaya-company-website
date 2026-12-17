"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Minus, Play, Plus, X } from "lucide-react";
import { steps } from "@/lib/content";

export const ease = [0.2, 0.75, 0.24, 1] as const;

export function AnimationProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease }}>
      {children}
    </MotionConfig>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduced ? {} : { y: [32, 0], opacity: [0.25, 1] }}
      viewport={{ once: true, margin: "0px 0px -4% 0px" }}
      transition={{ duration: 0.68, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

export function MovingPhoto({ photo, alt }: { photo: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  return (
    <div className="moving-photo" ref={ref}>
      <motion.div style={{ y }}>
        <Image src={"/photos/" + photo + ".webp"} alt={alt} fill />
      </motion.div>
    </div>
  );
}

export function ProcessSteps() {
  const [selected, setSelected] = useState<number | null>(0);
  const [photo, setPhoto] = useState(0);
  return (
    <div className="process-wrapper">
      <div className="process-visual">
        <motion.div
          key={photo}
          initial={{ opacity: 0.65, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.62, ease }}
        >
          <Image src={"/photos/" + steps[photo].photo + ".webp"} fill alt={steps[photo].title} />
        </motion.div>
      </div>
      <div className="steps">
        {steps.map((step, i) => {
          const expanded = selected === i;
          return (
            <div className={"step " + (expanded ? "expanded" : "")} key={step.title}>
              <h3>
                <button
                  type="button"
                  id={"step-title-" + i}
                  aria-controls={"step-" + i}
                  aria-expanded={expanded}
                  onClick={() => {
                    setSelected(expanded ? null : i);
                    setPhoto(i);
                  }}
                >
                  <span className="step-num">0{i + 1}</span>
                  <span>{step.title}</span>
                  {expanded ? <Minus /> : <Plus />}
                </button>
              </h3>
              <div id={"step-" + i} role="region" aria-labelledby={"step-title-" + i}>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      className="overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                    >
                      <p>{step.text}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProcessTour() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const step = steps[index];
  function show() {
    setIndex(0);
    dialog.current?.showModal();
  }
  return (
    <>
      <button className="button glass" onClick={show} aria-haspopup="dialog">
        <Play size={16} fill="currentColor" />
        Lihat Proses
      </button>
      <dialog
        className="tour"
        ref={dialog}
        aria-labelledby="tour-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setIndex(Math.min(steps.length - 1, index + 1));
          if (e.key === "ArrowLeft") setIndex(Math.max(0, index - 1));
        }}
      >
        <div className="tour-body">
          <button
            type="button"
            className="close-photo round glass"
            onClick={() => dialog.current?.close()}
            aria-label="Tutup proses"
          >
            <X />
          </button>
          <motion.div key={index} className="tour-bg" initial={{ scale: 1.05 }} animate={{ scale: 1 }}>
            <Image src={"/photos/" + step.photo + ".webp"} fill alt="" />
          </motion.div>
          <div className="tour-copy">
            <div className="tour-dots">
              {steps.map((s, i) => (
                <button
                  key={s.title}
                  aria-label={s.title}
                  aria-current={index === i ? "step" : undefined}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <div aria-live="polite">
              <div className="eyebrow">
                Tahap {index + 1} dari {steps.length}
              </div>
              <h2 id="tour-title">{step.title}</h2>
              <p>{step.text}</p>
            </div>
            <div className="actions">
              <button
                className="round glass"
                disabled={index === 0}
                onClick={() => setIndex(index - 1)}
                aria-label="Tahap sebelumnya"
              >
                <ChevronLeft />
              </button>
              {index === steps.length - 1 ? (
                <button className="button primary" onClick={() => dialog.current?.close()}>
                  Selesai
                </button>
              ) : (
                <button
                  className="round glass"
                  onClick={() => setIndex(index + 1)}
                  aria-label="Tahap berikutnya"
                >
                  <ChevronRight />
                </button>
              )}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
