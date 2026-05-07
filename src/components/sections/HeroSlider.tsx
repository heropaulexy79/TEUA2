"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

import { MaskedText } from "@/components/ui/MaskedText";

const slides = [
  {
    id: 1,
    headline: "We Are Not Raising Students.",
    subHeadline: "We Are Raising a Generation.",
    description: "Redefining how children think, lead, and build. A transformational movement for the future.",
    image: "/images/hero-1.png",
  },
  {
    id: 2,
    headline: "Engineers of Tomorrow.",
    subHeadline: "Builders of the Future.",
    description: "Equipping young minds with the systems, logic, and frameworks to solve global problems.",
    image: "/images/hero-2.png",
  },
  {
    id: 3,
    headline: "Unconventional By Design.",
    subHeadline: "Pioneers By Execution.",
    description: "Bypassing the industrial age education model to foster true innovation and mastery.",
    image: "/images/hero-3.png",
  }
];

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden bg-background">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <Image 
            src={slides[currentSlide].image}
            alt={slides[currentSlide].headline}
            fill
            className="object-cover opacity-60"
            priority
          />
          {/* Gradient Overlay for Cinematic Feel */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full flex flex-col md:w-3/4 lg:w-2/3 pb-24"
          >
            <div className="font-display text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-4 md:mb-6 leading-tight text-white drop-shadow-xl">
              <div>
                {slides[currentSlide].headline}
              </div>
              <div className="text-gradient mt-2">
                {slides[currentSlide].subHeadline}
              </div>
            </div>
            
            <p className="text-lg md:text-xl text-foreground/90 max-w-2xl mb-10 font-light h-20 md:h-auto drop-shadow-md">
              {slides[currentSlide].description}
            </p>
            
            <div className="flex flex-col sm:flex-row items-start gap-6 mt-4">
              <Link href="/apply">
                <Button size="lg" className="w-full sm:w-auto text-lg group px-10 py-6 shadow-xl shadow-accent/20 border border-accent/50">
                  Apply for Early Access
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/program">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-10 py-6 bg-background/50 backdrop-blur-sm border-white/20 text-white hover:bg-white/10 hover:border-white/50">
                  Join Founding Cohort
                </Button>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-6 md:left-12 lg:left-20 flex gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 transition-all duration-500 rounded-full ${
                i === currentSlide ? "w-12 bg-accent shadow-[0_0_10px_rgba(212,175,55,0.8)]" : "w-4 bg-white/40 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
