"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { motion } from "framer-motion";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function ApplyPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    parentName: "",
    email: "",
    phone: "",
    childName: "",
    age: "",
    goals: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 3));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      nextStep();
      return;
    }
    
    setLoading(true);
    try {
      await addDoc(collection(db, "applications"), {
        ...formData,
        createdAt: new Date().toISOString()
      });
      setSuccess(true);
    } catch (error) {
      console.error("Error submitting application:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-32 pb-20 flex-1 flex flex-col items-center justify-center">
        <div className="w-full max-w-2xl px-6 md:px-12 lg:px-20">
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 text-gradient">Join the Movement</h1>
            <p className="text-foreground/60">Apply for early access to the TEUA founding cohort.</p>
          </div>

          {success ? (
            <Card className="text-center py-16">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 text-accent text-2xl">
                ✓
              </div>
              <h2 className="text-2xl font-bold mb-4">Application Received</h2>
              <p className="text-foreground/60 mb-8">
                Thank you for applying. We will review your submission and contact you soon.
              </p>
              <Button onClick={() => window.location.href = "/"}>Return to Home</Button>
            </Card>
          ) : (
            <Card className="relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
                <div 
                  className="h-full bg-accent transition-all duration-500" 
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
              
              <form onSubmit={handleSubmit} className="p-2 md:p-6 mt-4">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {step === 1 && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold border-b border-white/5 pb-4 mb-6">Parent Information</h3>
                      <div className="space-y-2">
                        <label className="text-sm text-foreground/80">Full Name</label>
                        <input 
                          required
                          name="parentName"
                          value={formData.parentName}
                          onChange={handleInputChange}
                          className="w-full bg-background border border-white/10 rounded-md px-4 py-3 focus:outline-none focus:border-accent transition-colors" 
                          placeholder="Jane Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm text-foreground/80">Email Address</label>
                        <input 
                          required
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full bg-background border border-white/10 rounded-md px-4 py-3 focus:outline-none focus:border-accent transition-colors" 
                          placeholder="jane@example.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm text-foreground/80">Phone Number</label>
                        <input 
                          required
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full bg-background border border-white/10 rounded-md px-4 py-3 focus:outline-none focus:border-accent transition-colors" 
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold border-b border-white/5 pb-4 mb-6">Child Information</h3>
                      <div className="space-y-2">
                        <label className="text-sm text-foreground/80">Child's Name</label>
                        <input 
                          required
                          name="childName"
                          value={formData.childName}
                          onChange={handleInputChange}
                          className="w-full bg-background border border-white/10 rounded-md px-4 py-3 focus:outline-none focus:border-accent transition-colors" 
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm text-foreground/80">Age Group</label>
                        <input 
                          required
                          type="number"
                          name="age"
                          min="5"
                          max="18"
                          value={formData.age}
                          onChange={handleInputChange}
                          className="w-full bg-background border border-white/10 rounded-md px-4 py-3 focus:outline-none focus:border-accent transition-colors" 
                          placeholder="e.g. 10"
                        />
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold border-b border-white/5 pb-4 mb-6">Goals & Expectations</h3>
                      <div className="space-y-2">
                        <label className="text-sm text-foreground/80">Why are you choosing TEUA over a traditional school?</label>
                        <textarea 
                          required
                          name="goals"
                          value={formData.goals}
                          onChange={handleInputChange}
                          rows={5}
                          className="w-full bg-background border border-white/10 rounded-md px-4 py-3 focus:outline-none focus:border-accent transition-colors resize-none" 
                          placeholder="Share your vision for your child's future..."
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
                
                <div className="mt-10 flex items-center justify-between pt-6 border-t border-white/5">
                  {step > 1 ? (
                    <Button type="button" variant="ghost" onClick={prevStep}>Back</Button>
                  ) : (
                    <div />
                  )}
                  <Button type="submit" disabled={loading}>
                    {loading ? "Submitting..." : step === 3 ? "Submit Application" : "Continue"}
                  </Button>
                </div>
              </form>
            </Card>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
