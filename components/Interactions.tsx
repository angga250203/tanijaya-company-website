"use client";
import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { steps } from "@/lib/content";

export function AnimationProvider({children}:{children:React.ReactNode}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
export function Reveal({children,className=""}:{children:React.ReactNode;className?:string}) {
  return <motion.div className={className} initial={false} whileInView={{y:[14,0]}} viewport={{once:true,amount:.12}} transition={{duration:.6,ease:[.2,.8,.2,1]}}>{children}</motion.div>;
}
export function ProcessSteps() {
  const [selected, setSelected] = useState<number|null>(0);
  return <div className="steps">{steps.map((step,i) => {
    const expanded = selected === i;
    return <div className={'step ' + (expanded ? 'expanded' : '')} key={step.title}>
      <h3><button type="button" id={'step-title-'+i} aria-controls={'step-'+i} aria-expanded={expanded} onClick={() => setSelected(expanded ? null : i)}>
        <span className="step-num">0{i+1}</span><span>{step.title}</span>{expanded ? <Minus/> : <Plus/>}
      </button></h3>
      <div id={'step-'+i} role="region" aria-labelledby={'step-title-'+i}>
        <AnimatePresence initial={false}>{expanded && <motion.div style={{overflow:'hidden'}} initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.24}}><p>{step.text}</p></motion.div>}</AnimatePresence>
      </div>
    </div>;
  })}</div>;
}
