"use client";

import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-32 pb-20 flex-1">
        <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24"
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">Our Story</h1>
            <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
              A vision born out of the necessity to redefine the future of African leadership and innovation.
            </p>
          </motion.div>

          <div className="space-y-32">
            {/* The Founder Section */}
            <motion.section
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              <div className="aspect-[4/5] bg-dark-border rounded-2xl overflow-hidden relative border border-white/5 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
                <Image 
                  src="/images/founder.png"
                  alt="Coach Toluwalope Eunice"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-6">
                <h2 className="text-sm font-bold tracking-[0.3em] text-accent uppercase">The Visionary</h2>
                <h3 className="font-display text-4xl font-bold">Coach Toluwalope Eunice</h3>
                <div className="space-y-4 text-foreground/70 text-lg font-light leading-relaxed">
                  <p>
                    Coach Toluwalope Eunice recognized a fundamental flaw in traditional education: it was designed for an industrial era that no longer exists.
                  </p>
                  <p>
                    With a deep conviction to raise a different kind of generation, she founded TEUA. Not as a school, but as an incubator for greatness. A place where children are not just taught what to think, but how to think.
                  </p>
                  <p>
                    Her philosophy is simple: Every child is a seed containing forests of potential. They do not need to be forced to grow; they need the right environment to flourish.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Mission & Vision */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="p-10 rounded-2xl bg-dark-surface border border-white/5">
                <h3 className="text-3xl font-display font-bold text-accent mb-6">Our Mission</h3>
                <p className="text-foreground/70 text-lg leading-relaxed">
                  To cultivate a generation of innovative thinkers, resilient builders, and empathetic leaders equipped with the knowledge, mindset, and skills to solve global challenges and create sustainable value.
                </p>
              </div>
              <div className="p-10 rounded-2xl bg-dark-surface border border-white/5">
                <h3 className="text-3xl font-display font-bold text-accent mb-6">Our Vision</h3>
                <p className="text-foreground/70 text-lg leading-relaxed">
                  To be the premier transformational academy in Africa, redefining education and raising pioneers who will shape the future of industries, governance, and society.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
