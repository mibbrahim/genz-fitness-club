import React from 'react';
import { motion } from 'motion/react';

const gymImages = ['/img1.png', '/img2.png', '/img3.png', '/img4.png'];
const loopImages = [...gymImages, ...gymImages];

export const GymCarousel: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-secondary py-14 md:py-16">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-secondary to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-secondary to-transparent" />

      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className="flex w-max gap-6 px-6 md:gap-8 md:px-10"
      >
        {loopImages.map((image, index) => (
          <div
            key={`${image}-${index}`}
            className="group relative w-48 shrink-0 overflow-hidden rounded-3xl border border-white/15 bg-black/30 shadow-[0_18px_45px_rgba(0,0,0,0.45)] md:w-64"
          >
            <div className="aspect-square">
              <img
                src={image}
                alt={`GenZ Fitness gym view ${((index % gymImages.length) + 1).toString()}`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          </div>
        ))}
      </motion.div>
    </section>
  );
};
