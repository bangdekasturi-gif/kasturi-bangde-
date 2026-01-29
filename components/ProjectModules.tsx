
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MODULES } from '../constants';
import { Module } from '../types';
import { X, ArrowRight } from 'lucide-react';

export const ProjectModules: React.FC = () => {
  const [activeModule, setActiveModule] = useState<Module | null>(null);

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModule(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <section className="py-32 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-syncopate font-black mb-4">PROJECT MODULES</h2>
          <p className="text-[#00D1FF] tracking-widest font-medium">Each module opens into a deeper set of explorations.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MODULES.map((module, idx) => (
            <Flashcard 
              key={module.id} 
              module={module} 
              index={idx}
              onClick={() => setActiveModule(module)} 
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeModule && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[5000] bg-zinc-950 overflow-y-auto px-6 py-12 md:p-24"
          >
            <motion.button
              onClick={() => setActiveModule(null)}
              className="fixed top-8 right-8 z-[5100] p-4 bg-white/10 hover:bg-[#0055FF] rounded-full transition-colors text-white"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={32} />
            </motion.button>

            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-20"
              >
                <h3 className="text-6xl md:text-8xl font-syncopate font-black mb-6">{activeModule.title}</h3>
                <p className="text-xl md:text-3xl text-zinc-400 max-w-2xl">{activeModule.description}</p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {activeModule.projects.map((project, pIdx) => (
                  <motion.div
                    key={project.id}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 + pIdx * 0.1 }}
                    className="group cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900 mb-6 rounded-lg">
                      <img 
                        src={project.imageUrl} 
                        alt={project.title}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-[#0055FF]/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-2xl font-bold mb-1">{project.title}</h4>
                        <p className="text-zinc-500">{project.description}</p>
                      </div>
                      <ArrowRight className="text-[#0055FF] opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

interface FlashcardProps {
  module: Module;
  index: number;
  onClick: () => void;
}

const Flashcard: React.FC<FlashcardProps> = ({ module, index, onClick }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - card.left;
    const y = e.clientY - card.top;
    const centerX = card.width / 2;
    const centerY = card.height / 2;
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 }}
      viewport={{ once: true }}
      className="perspective-1000"
    >
      <motion.div
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX: rotate.x, rotateY: rotate.y }}
        whileHover={{ scale: 1.05 }}
        className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer bg-zinc-900 group shadow-2xl"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="absolute inset-0 z-0">
          <img 
            src={module.previewImage} 
            alt={module.title}
            className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        </div>

        <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end" style={{ transform: 'translateZ(50px)' }}>
          <h3 className="text-4xl font-black font-syncopate text-white leading-none break-words">
            {module.title}
          </h3>
          <div className="h-1 w-0 group-hover:w-full bg-[#0055FF] transition-all duration-500 mt-4" />
        </div>
        
        {/* Hover Glow */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-40 transition-opacity duration-500 bg-[radial-gradient(circle_at_var(--x)_var(--y),#0055FF_0%,transparent_50%)]" 
             style={{
               //@ts-ignore
               '--x': '50%',
               '--y': '50%'
             }}
        />
      </motion.div>
    </motion.div>
  );
};
