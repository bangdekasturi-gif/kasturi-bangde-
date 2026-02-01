
import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';

export const About: React.FC = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { margin: "-20%", once: false });
  
  const springConfig = { stiffness: 50, damping: 20 };
  const mouseX = useSpring(0, springConfig);
  const mouseY = useSpring(0, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const bgMoveX = useTransform(mouseX, [-0.5, 0.5], [20, -20]);
  const bgMoveY = useTransform(mouseY, [-0.5, 0.5], [20, -20]);

  const phrases = [
    "I’m Kasturi — a Visual Communication student",
    "who enjoys turning ideas into motion,",
    "words into visuals, and curiosity into experiments.",
    "I love working with typography, illustration,",
    "animation, and AI to explore new ways",
    "of visual storytelling."
  ];

  const highlights = ["typography", "illustration", "animation", "AI"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  };

  return (
    <section ref={containerRef} className="relative min-h-screen py-32 px-6 flex flex-col justify-center bg-black overflow-hidden">
      {/* Consistent Background Interactive Layer */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div 
          style={{ x: bgMoveX, y: bgMoveY }}
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0055FF] rounded-full blur-[160px]"
        />
        
        {/* Parallax Dots */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/10 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              x: useTransform(mouseX, [-0.5, 0.5], [Math.random() * 60 - 30, Math.random() * -60 + 30]),
              y: useTransform(mouseY, [-0.5, 0.5], [Math.random() * 60 - 30, Math.random() * -60 + 30]),
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <motion.h2 
          className="text-outline font-syncopate text-6xl md:text-9xl font-black mb-16"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          whileHover={{ x: 10, transition: { duration: 0.4 } }}
        >
          MY STORY
        </motion.h2>

        <motion.div 
          className="flex flex-col gap-2 md:gap-4"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {phrases.map((phrase, i) => (
            <motion.p
              key={i}
              variants={itemVariants}
              className="text-2xl md:text-4xl lg:text-5xl font-medium text-white/90 leading-snug tracking-tight"
            >
              {phrase.split(" ").map((word, wordIdx) => {
                const cleanWord = word.replace(/[,.]/g, "").toLowerCase();
                const isHighlighted = highlights.includes(cleanWord);
                
                return (
                  <span key={wordIdx} className="inline-block mr-[0.25em]">
                    <span className={`relative transition-colors duration-500 ${isHighlighted ? 'text-[#00D1FF]' : 'hover:text-[#0055FF]'}`}>
                      {word}
                      {isHighlighted && (
                        <motion.span 
                          className="absolute bottom-0 left-0 w-full h-[1px] bg-[#00D1FF]/50"
                          initial={{ scaleX: 0 }}
                          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                          transition={{ delay: 1.5 + (i * 0.2), duration: 1 }}
                          style={{ originX: 0 }}
                        />
                      )}
                    </span>
                  </span>
                );
              })}
            </motion.p>
          ))}
        </motion.div>
      </div>

      <div className="mt-24 flex justify-end max-w-6xl mx-auto w-full relative z-10">
        <motion.div 
          className="w-1/3 h-[1px] bg-gradient-to-r from-transparent via-[#0055FF]/50 to-[#00D1FF]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 2, delay: 0.8 }}
          style={{ originX: 1 }}
        />
      </div>
    </section>
  );
};
