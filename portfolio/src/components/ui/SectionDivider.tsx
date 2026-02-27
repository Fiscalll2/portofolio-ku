"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function SectionDivider({ accent = "#6366f1" }: { accent?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="relative flex items-center justify-center py-2">
      <motion.div
        className="h-px flex-1 max-w-xs"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}40)` }}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      <motion.div
        className="w-2 h-2 rounded-full mx-3"
        style={{ background: accent }}
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.4 }}
      />
      <motion.div
        className="h-px flex-1 max-w-xs"
        style={{ background: `linear-gradient(90deg, ${accent}40, transparent)` }}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </div>
  );
}
