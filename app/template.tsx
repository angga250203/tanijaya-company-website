"use client";
import { motion } from "framer-motion";
import { ease } from "@/components/Interactions";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0.78 }} animate={{ opacity: 1 }} transition={{ ease, duration: 0.32 }}>
      {children}
    </motion.div>
  );
}
