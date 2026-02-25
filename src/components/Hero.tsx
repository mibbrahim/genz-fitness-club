import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Activity, Flame, Instagram } from 'lucide-react';

interface HeroProps {
  onJoinClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onJoinClick }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Static Background */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-black via-secondary to-black">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 pb-32 md:pb-48">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                The Ultimate Destination for Modern Fitness
              </span>
              <h1 className="text-6xl md:text-8xl font-display font-black leading-[0.9] tracking-tighter uppercase mb-8">
                Crush Your <br />
                <span className="text-primary italic">Fitness Goals</span>
              </h1>
              <p className="text-xl text-white/60 mb-10 max-w-xl leading-relaxed">
                GENZ Fitness Club is designed with the energy and lifestyle of Gen Z in mind. 
                We offer cutting-edge equipment, dynamic group classes, and personalized training 
                programs to help you stay ahead of the game.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <button
                  onClick={onJoinClick}
                  className="bg-primary text-black px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-white transition-all group"
                >
                  Become a Member
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="https://www.instagram.com/genzfitness.club/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-white/10 transition-all"
                >
                  <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center">
                    <Instagram className="w-3 h-3" />
                  </div>
                  View Instagram Page
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative hidden lg:flex justify-center"
          >
            <div className="relative h-[440px] w-[440px]">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 rounded-full border border-primary/30"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-12 rounded-full border border-white/15"
              />
              <div className="absolute inset-20 rounded-full glass flex items-center justify-center shadow-[0_0_70px_rgba(135,206,235,0.2)]">
                <img
                  src="/genz1.png"
                  alt="GenZ Fitness"
                  className="h-24 w-24 rounded-full object-cover"
                />
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-8 right-4 glass rounded-2xl px-4 py-3 flex items-center gap-2"
              >
                <Activity className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold uppercase tracking-wider text-white/80">High Energy</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-12 left-0 glass rounded-2xl px-4 py-3 flex items-center gap-2"
              >
                <Flame className="w-4 h-4 text-accent" />
                <span className="text-xs font-bold uppercase tracking-wider text-white/80">No Excuses</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="absolute bottom-12 left-0 right-0 z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-12 md:gap-24">
          {[
            { label: 'Active Members', value: '2.5k+' },
            { label: 'Expert Trainers', value: '40+' },
            { label: 'Workout Programs', value: '150+' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl font-display font-bold">{stat.value}</div>
              <div className="text-xs text-white/40 uppercase tracking-widest font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-accent/20 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
};

