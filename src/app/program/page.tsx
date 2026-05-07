"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { motion } from "framer-motion";

export default function ProgramPage() {
  const days = [
    { day: "Monday", focus: "Mindset & Leadership", desc: "Setting the tone for the week. Identity coaching and clarity sessions." },
    { day: "Tuesday", focus: "Engineering & Tech", desc: "Hands-on building. Understanding systems and creating solutions." },
    { day: "Wednesday", focus: "Business & Entrepreneurship", desc: "Value creation, financial literacy, and scale." },
    { day: "Thursday", focus: "Health & Agriculture", desc: "Optimizing the vessel and understanding sustenance." },
    { day: "Friday", focus: "Execution & Review", desc: "Presenting projects, reviewing growth, and preparing for the next level." },
  ];

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-32 pb-20 flex-1">
        <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-24">
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">The Program</h1>
            <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
              A meticulously designed curriculum that bypasses memorization and focuses entirely on mastery and execution.
            </p>
          </div>

          {/* Hybrid Learning Model */}
          <section className="mb-32">
            <h2 className="text-3xl font-display font-bold mb-10 text-accent">The Hybrid Model</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-dark-surface/80 border-accent/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
                <h3 className="text-2xl font-bold mb-4">Digital Campus</h3>
                <p className="text-foreground/70 leading-relaxed">
                  Our state-of-the-art virtual environment where theoretical knowledge is acquired, global connections are made, and collaborative digital projects are built.
                </p>
              </Card>
              <Card className="bg-dark-surface/80 border-accent/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
                <h3 className="text-2xl font-bold mb-4">Physical Intensives</h3>
                <p className="text-foreground/70 leading-relaxed">
                  Quarterly physical gatherings designed for deep work, physical engineering projects, agricultural practice, and forging unbreakable bonds among the cohort.
                </p>
              </Card>
            </div>
          </section>

          {/* Weekly Structure */}
          <section>
            <h2 className="text-3xl font-display font-bold mb-10 text-accent">Weekly Experience</h2>
            <div className="space-y-6">
              {days.map((d, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <Card className="flex flex-col md:flex-row md:items-center gap-6 hover:border-accent/30 transition-colors">
                    <div className="md:w-48 shrink-0">
                      <span className="font-display text-2xl font-bold text-white/90">{d.day}</span>
                    </div>
                    <div className="w-px h-12 bg-white/10 hidden md:block" />
                    <div>
                      <h4 className="text-xl font-bold text-accent mb-2">{d.focus}</h4>
                      <p className="text-foreground/60">{d.desc}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
