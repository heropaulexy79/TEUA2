"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  
  const cursorX = useSpring(0, { damping: 25, stiffness: 120 });
  const cursorY = useSpring(0, { damping: 25, stiffness: 120 });
  
  const cursorXDelayed = useSpring(cursorX, { damping: 40, stiffness: 80 });
  const cursorYDelayed = useSpring(cursorY, { damping: 40, stiffness: 80 });

  useEffect(() => {
    setMounted(true);
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, [cursorX, cursorY]);

  if (!mounted) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[100] hidden md:block"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      >
        <div className="w-full h-full bg-accent/40 rounded-full blur-[8px]" />
      </motion.div>
      <motion.div
        className="fixed top-0 left-0 w-[400px] h-[400px] pointer-events-none z-[0] hidden md:block"
        style={{
          x: cursorXDelayed,
          y: cursorYDelayed,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-accent)_0%,_transparent_60%)] opacity-[0.03]" />
      </motion.div>
    </>
  );
}
