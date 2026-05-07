"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MaskedTextProps {
  text: string;
  className?: string;
  delay?: number;
  animateOnMount?: boolean;
}

const maskVariants = {
  hidden: { y: "110%" },
  visible: { y: "0%" }
};

export function MaskedText({ text, className, delay = 0, animateOnMount = false }: MaskedTextProps) {
  return (
    <motion.span
      initial="hidden"
      whileInView={!animateOnMount ? "visible" : undefined}
      animate={animateOnMount ? "visible" : undefined}
      viewport={!animateOnMount ? { once: true, margin: "-10%" } : undefined}
      className="overflow-hidden relative inline-block"
    >
      <motion.span
        variants={maskVariants}
        transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1], delay }}
        className={cn("inline-block pb-2", className)}
      >
        {text}
      </motion.span>
    </motion.span>
  );
}
