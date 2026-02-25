import React from 'react';
import { motion } from 'motion/react';
import { Zap, Shield, Users, Trophy, Clock, Heart } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'High-Tech Equipment',
    description: 'Train with the latest AI-integrated machines and smart tracking systems.',
    color: 'text-primary',
  },
  {
    icon: Shield,
    title: 'Expert Coaching',
    description: 'Certified trainers dedicated to helping you reach your peak performance.',
    color: 'text-accent',
  },
  {
    icon: Users,
    title: 'Vibrant Community',
    description: 'Join a group of like-minded individuals who motivate and inspire.',
    color: 'text-blue-400',
  },
  {
    icon: Trophy,
    title: 'Has a Sauna',
    description: 'Relax and detox in our premium sauna facilities after a hard workout.',
    color: 'text-yellow-400',
  },
  {
    icon: Clock,
    title: '24/7 Access',
    description: 'Your fitness journey doesn\'t sleep. Access our facilities anytime.',
    color: 'text-purple-400',
  },
  {
    icon: Heart,
    title: 'Holistic Wellness',
    description: 'Beyond lifting weights. We focus on mental health and recovery too.',
    color: 'text-red-400',
  },
];

export const Features: React.FC = () => {
  return (
    <section id="programs" className="py-32 bg-secondary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-6"
          >
            Why Choose <span className="text-primary">GenZ Fitness?</span>
          </motion.h2>
          <p className="text-white/40 max-w-3xl mx-auto text-lg leading-relaxed">
            GENZ Fitness Club is your ultimate destination for modern fitness and wellness. 
            Designed with the energy and lifestyle of Gen Z in mind, we offer cutting-edge equipment, 
            dynamic group classes, and personalized training programs to help you crush your goals. 
            Come for the workout, stay for the vibe!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-3xl hover:bg-white/10 transition-all group cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4 uppercase tracking-tight">{feature.title}</h3>
              <p className="text-white/50 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-display font-black text-white/[0.02] uppercase pointer-events-none select-none whitespace-nowrap">
        GENZ POWER
      </div>
    </section>
  );
};
