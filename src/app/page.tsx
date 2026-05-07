"use client";

import { useRef } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MaskedText } from "@/components/ui/MaskedText";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Lightbulb, Users, Leaf, Cpu, Briefcase, Heart } from "lucide-react";

import { HeroSlider } from "@/components/sections/HeroSlider";

export default function Home() {
  const containerRef = useRef(null);
  
  // Parallax scroll setup
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const parallaxY1 = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const parallaxY2 = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <div ref={containerRef} className="relative">
      <Navbar />
      
      {/* Subtle global parallax background noise/gradient */}
      <motion.div 
        style={{ y: parallaxY1 }}
        className="fixed inset-0 z-[-1] bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent opacity-50 pointer-events-none" 
      />

      <div className="flex-1 relative z-10">
        <HeroSlider />

        {/* DECLARATION SECTION */}
        <section className="py-32 bg-dark-surface/30 border-y border-white/5 relative overflow-hidden">
          <motion.div style={{ y: parallaxY2 }} className="absolute -left-32 top-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] z-[-1]" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 text-center">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-sm font-bold tracking-[0.3em] text-accent mb-6 uppercase"
            >
              The Declaration
            </motion.h2>
            <div className="mb-8">
              <h3 className="font-display text-4xl md:text-6xl font-medium tracking-wide">
                <MaskedText text="WE ARE SEEDS" delay={0.1} /> <br className="md:hidden" />
                <MaskedText text="AND WE GROW" delay={0.3} />
              </h3>
            </div>
            <div className="flex items-center justify-center gap-4 text-2xl md:text-4xl font-light text-foreground/50">
              <motion.span whileHover={{ color: "var(--foreground)", scale: 1.05 }} className="transition-all cursor-default">Clarity</motion.span>
              <span className="opacity-50">→</span>
              <motion.span whileHover={{ color: "var(--foreground)", scale: 1.05 }} className="transition-all cursor-default">Vision</motion.span>
              <span className="opacity-50">→</span>
              <motion.span whileHover={{ color: "var(--foreground)", scale: 1.05 }} className="transition-all cursor-default">Courage</motion.span>
            </div>
          </div>
        </section>

        {/* PROBLEM CONTRAST SECTION */}
        <section className="py-32 relative">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div className="space-y-8">
                <h3 className="text-3xl font-display font-bold text-foreground/40 line-through">
                  <MaskedText text="Traditional Education" />
                </h3>
                <ul className="space-y-6 text-foreground/60 text-lg">
                  <li className="flex items-start gap-4"><span className="text-red-500/50 mt-1">✕</span> Memorize to pass exams</li>
                  <li className="flex items-start gap-4"><span className="text-red-500/50 mt-1">✕</span> Follow instructions blindly</li>
                  <li className="flex items-start gap-4"><span className="text-red-500/50 mt-1">✕</span> Fit into the existing system</li>
                </ul>
              </div>
              <div className="space-y-8 md:border-l border-accent/20 md:pl-16">
                <h3 className="text-3xl font-display font-bold text-accent">
                  <MaskedText text="The TEUA Way" />
                </h3>
                <ul className="space-y-6 text-foreground/90 text-lg">
                  <li className="flex items-start gap-4"><span className="text-accent mt-1">✓</span> Think to solve real problems</li>
                  <li className="flex items-start gap-4"><span className="text-accent mt-1">✓</span> Create, innovate, and lead</li>
                  <li className="flex items-start gap-4"><span className="text-accent mt-1">✓</span> Build the systems of tomorrow</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SIX PILLARS SECTION */}
        <section className="py-32 bg-dark-surface/40 border-y border-white/5 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-sm font-bold tracking-[0.3em] text-accent mb-4 uppercase">Core Foundation</h2>
              <h3 className="font-display text-4xl md:text-5xl font-bold">
                <MaskedText text="The Six Pillars" />
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Lightbulb, title: "Entrepreneurship", desc: "Building value from the ground up." },
                { icon: Cpu, title: "Engineering", desc: "Understanding the mechanics of the world." },
                { icon: Briefcase, title: "Business", desc: "Mastering systems, scale, and strategy." },
                { icon: Heart, title: "Health", desc: "Optimizing the human vessel." },
                { icon: Users, title: "Technology", desc: "Leveraging tools for global impact." },
                { icon: Leaf, title: "Agriculture", desc: "Sustaining life and natural resources." },
              ].map((pillar, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <Card className="h-full group cursor-default">
                    <pillar.icon className="w-10 h-10 text-accent mb-6 group-hover:scale-110 group-hover:text-white transition-all duration-300" />
                    <h4 className="text-xl font-bold mb-3 text-white">{pillar.title}</h4>
                    <p className="text-foreground/60">{pillar.desc}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TRANSFORMATION MODEL */}
        <section className="py-32 overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 text-center">
            <h2 className="text-sm font-bold tracking-[0.3em] text-accent mb-16 uppercase">Transformation Model</h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
              {[
                { step: "1", title: "Belief", text: "Rewiring the mind" },
                { step: "2", title: "Identity", text: "Forging the character" },
                { step: "3", title: "Behaviour", text: "Executing with excellence" },
              ].map((phase, i) => (
                <div key={i} className="flex items-center flex-col relative z-10 group">
                  <div className="w-24 h-24 rounded-full border border-accent/30 bg-white/[0.02] backdrop-blur-md flex items-center justify-center text-2xl font-display font-bold text-accent mb-6 group-hover:border-accent group-hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] group-hover:scale-110 transition-all duration-500">
                    {phase.step}
                  </div>
                  <h4 className="text-2xl font-bold mb-2 text-white">{phase.title}</h4>
                  <p className="text-foreground/60">{phase.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STUDENT JOURNEY TIMELINE */}
        <section className="py-32 bg-dark-surface/20">
          <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20">
            <h2 className="text-center font-display text-4xl font-bold mb-20">
              <MaskedText text="The Journey" />
            </h2>
            <div className="space-y-16 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
              {[
                { title: "Seedlings", desc: "Discovering potential and planting core values." },
                { title: "Builders", desc: "Constructing skills and understanding systems." },
                { title: "Torchbearers", desc: "Leading initiatives and demonstrating excellence." },
                { title: "Pioneers", desc: "Breaking new ground and graduating into the world." },
              ].map((stage, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 group-hover:border-accent transition-colors">
                    <div className="w-2 h-2 bg-accent rounded-full group-hover:scale-150 transition-transform" />
                  </div>
                  <Card disableTilt className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 group-hover:border-accent/40 transition-colors">
                    <h4 className="text-xl font-bold text-accent mb-2">{stage.title}</h4>
                    <p className="text-foreground/70">{stage.desc}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-40 relative overflow-hidden">
          <motion.div style={{ y: parallaxY1 }} className="absolute right-0 bottom-0 w-full h-[500px] bg-accent/5 blur-[120px] z-[-1] rounded-full" />
          <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20 text-center">
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 text-white drop-shadow-lg">
              <MaskedText text="The Future Begins" /> <br />
              <MaskedText text="In April 2027" delay={0.2} />
            </h2>
            <p className="text-xl text-foreground/70 mb-12 max-w-2xl mx-auto">
              For visionary parents who refuse to settle for ordinary. <br className="hidden md:block" />
              Secure a place for your child in our founding cohort.
            </p>
            <Link href="/apply">
              <Button size="lg" className="text-lg px-12 py-6 shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_50px_rgba(212,175,55,0.5)] transition-shadow">
                Apply Now
              </Button>
            </Link>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
