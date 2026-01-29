
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const Hero: React.FC = () => {
  const name = "KASTURI";
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-black px-6">
      <motion.div 
        style={{ y: y1, opacity }}
        className="z-10 text-center"
      >
        <div className="flex space-x-2 md:space-x-4">
          {name.split("").map((letter, i) => (
            <motion.span
              key={i}
              className="text-[18vw] md:text-[15vw] font-syncopate font-black leading-none block text-white"
              initial={{ y: 200, opacity: 0, scale: 0.5 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{
                delay: i * 0.1,
                duration: 0.8,
                type: 'spring',
                bounce: 0.4
              }}
              whileHover={{ 
                scale: 1.2, 
                color: '#0055FF', 
                rotate: i % 2 === 0 ? 5 : -5,
                transition: { duration: 0.2 }
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-8 flex flex-col items-center gap-2"
        >
          <p className="text-[#00D1FF] font-syncopate text-sm md:text-xl tracking-[0.3em] font-bold">
            VISUAL COMMUNICATION DESIGNER
          </p>
          <p className="text-zinc-500 text-xs md:text-base font-medium tracking-widest uppercase">
            Typography • Motion • AI
          </p>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-zinc-500 text-[10px] tracking-widest uppercase animate-bounce">
          Scroll to enter my world ↓
        </span>
      </motion.div>

      {/* Decorative floating elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <motion.div 
          animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-32 h-32 border border-[#0055FF] rounded-full"
        />
        <motion.div 
          animate={{ y: [0, -30, 0], x: [0, -15, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-48 h-48 border border-white/20"
        />
      </div>
    </section>
  );
};
