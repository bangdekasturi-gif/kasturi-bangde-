
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

export const About: React.FC = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { margin: "-20%" });

  const text = "I’m Kasturi — a Visual Communication student who enjoys turning ideas into motion, words into visuals, and curiosity into experiments. I love working with typography, illustration, animation, and AI to explore new ways of visual storytelling.";
  const words = text.split(" ");

  return (
    <section ref={containerRef} className="min-h-screen py-32 px-6 flex flex-col justify-center bg-black">
      <div className="max-w-6xl mx-auto w-full">
        <motion.h2 
          className="text-outline font-syncopate text-6xl md:text-9xl font-black mb-16"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          MY STORY
        </motion.h2>

        <div className="flex flex-wrap leading-tight">
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="text-3xl md:text-6xl font-bold text-white mr-4 mb-4"
              initial={{ opacity: 0.1, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.1, y: 10 }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              whileHover={{ color: '#00D1FF', scale: 1.05 }}
            >
              {word}
            </motion.span>
          ))}
        </div>
      </div>

      <div className="mt-20 flex justify-end max-w-6xl mx-auto w-full">
        <motion.div 
          className="w-1/2 h-1 bg-[#0055FF]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          style={{ originX: 1 }}
        />
      </div>
    </section>
  );
};
