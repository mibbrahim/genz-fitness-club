import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GymCarousel } from './components/GymCarousel';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { MembershipForm } from './components/MembershipForm';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar onJoinClick={() => setIsFormOpen(true)} />
      
      <main>
        <Hero onJoinClick={() => setIsFormOpen(true)} />
        
        {/* Marquee Section */}
        <div className="bg-primary py-4 overflow-hidden whitespace-nowrap border-y-2 border-black">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 items-center"
          >
            {[...Array(10)].map((_, i) => (
              <span key={i} className="text-black font-display font-black text-2xl uppercase tracking-tighter">
                Push Your Limits • GenZ Fitness • No Excuses • Train Harder • Stay Focused •
              </span>
            ))}
          </motion.div>
        </div>

        <GymCarousel />
        <Features />

        {/* Call to Action Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass p-16 md:p-24 rounded-[3rem] border-primary/20"
            >
              <h2 className="text-5xl md:text-8xl font-display font-black uppercase tracking-tighter mb-8 leading-none">
                Ready to <span className="text-primary italic">Transform?</span>
              </h2>
              <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
                Join thousands of others who have already started their journey with GenZ Fitness. 
                Your future self will thank you.
              </p>
              <button
                onClick={() => setIsFormOpen(true)}
                className="bg-primary text-black px-12 py-6 rounded-full font-black text-xl hover:bg-white transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(0,255,0,0.3)]"
              >
                JOIN THE CLUB NOW
              </button>
            </motion.div>
          </div>
          
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
        </section>
      </main>

      <Footer />

      <MembershipForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </div>
  );
}
