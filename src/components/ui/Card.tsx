"use client";

import { forwardRef, HTMLAttributes, useRef, useState, useEffect } from "react";
import { motion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

// Merge HTML attributes with motion props safely if needed, but for simplicity we'll wrap a regular div with motion logic
interface CardProps extends HTMLAttributes<HTMLDivElement> {
  disableTilt?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, disableTilt = false, children, ...props }, ref) => {
    const innerRef = useRef<HTMLDivElement>(null);
    
    const x = useSpring(0, { stiffness: 300, damping: 30 });
    const y = useSpring(0, { stiffness: 300, damping: 30 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (disableTilt) return;
      if (!innerRef.current) return;
      
      const rect = innerRef.current.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      
      const xPct = mouseX / width - 0.5;
      const yPct = mouseY / height - 0.5;
      
      x.set(xPct * 15); // max 15 deg tilt
      y.set(yPct * -15);
    };

    const handleMouseLeave = () => {
      if (disableTilt) return;
      x.set(0);
      y.set(0);
    };

    return (
      <motion.div
        ref={innerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateY: x,
          rotateX: y,
          transformStyle: "preserve-3d",
        }}
        className="relative group"
      >
        <div
          ref={ref}
          className={cn(
            "rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-lg p-6 shadow-sm transition-colors group-hover:bg-white/[0.05]",
            className
          )}
          style={{ transform: "translateZ(30px)" }}
          {...props}
        >
          {children}
        </div>
      </motion.div>
    );
  }
);
Card.displayName = "Card";

export { Card };
