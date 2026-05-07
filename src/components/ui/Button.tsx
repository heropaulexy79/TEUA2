"use client";

import { ButtonHTMLAttributes, forwardRef, useRef } from "react";
import { motion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onAnimationStart" | "onDragStart" | "onDragEnd" | "onDrag"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  disableMagnetic?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", disableMagnetic = false, children, ...props }, ref) => {
    const innerRef = useRef<HTMLButtonElement>(null);
    const x = useSpring(0, { stiffness: 400, damping: 25 });
    const y = useSpring(0, { stiffness: 400, damping: 25 });

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disableMagnetic) return;
      if (!innerRef.current) return;
      
      const rect = innerRef.current.getBoundingClientRect();
      // Calculate distance from center
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;
      
      // Pull element towards cursor slightly (max 15px)
      x.set(distanceX * 0.3);
      y.set(distanceY * 0.3);
    };

    const handleMouseLeave = () => {
      if (disableMagnetic) return;
      x.set(0);
      y.set(0);
    };

    // Use a function to set both refs if needed, though for the motion div we can just wrap the button
    // Actually, applying motion directly to button works best
    return (
      <motion.button
        ref={(node) => {
          // @ts-ignore
          innerRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ x, y }}
        className={cn(
          "inline-flex items-center justify-center rounded-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-accent text-dark-surface hover:bg-[#b0902c]": variant === "primary",
            "bg-transparent text-foreground hover:bg-white/10": variant === "ghost",
            "border border-accent text-accent hover:bg-accent/10": variant === "outline",
            "h-9 px-4 text-sm": size === "sm",
            "h-11 px-8 text-base": size === "md",
            "h-14 px-10 text-lg": size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);
Button.displayName = "Button";

export { Button };
