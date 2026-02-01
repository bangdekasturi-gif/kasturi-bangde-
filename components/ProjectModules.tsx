
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion';
import { MODULES } from '../constants';
import { Module } from '../types';
import { X, ArrowRight } from 'lucide-react';

export const ProjectModules: React.FC = () => {
  const [activeModule, setActiveModule] = useState<Module | null>(null);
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

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModule(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <section className="relative py-32 px-6 bg-black overflow-hidden">
      {/* Background Interactive Layer */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div 
          className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[#0055FF]/5 rounded-full blur-[140px]"
          style={{ x: useTransform(mouseX, [-0.5, 0.5], [-40, 40]), y: useTransform(mouseY, [-0.5, 0.5], [-40, 40]) }}
        />
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/5 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              x: useTransform(mouseX, [-0.5, 0.5], [Math.random() * 100 - 50, Math.random() * -100 + 50]),
              y: useTransform(mouseY, [-0.5, 0.5], [Math.random() * 100 - 50, Math.random() * -100 + 50]),
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ margin: "-100px" }}
          className="mb-16"
        >
          <motion.h2 
            className="text-5xl md:text-7xl font-syncopate font-black mb-4"
            whileHover={{ x: 10 }}
          >
            PROJECT MODULES
          </motion.h2>
          <p className="text-[#00D1FF] tracking-widest font-medium uppercase text-xs md:text-sm">Each module opens into a deeper set of explorations.</p>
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
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[5000] bg-zinc-950 overflow-y-auto px-6 py-12 md:p-24 backdrop-blur-xl"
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
                transition={{ delay: 0.2, duration: 0.8 }}
                className="mb-20"
              >
                <h3 className="text-6xl md:text-8xl font-syncopate font-black mb-6">{activeModule.title}</h3>
                <p className="text-xl md:text-3xl text-zinc-400 max-w-2xl leading-relaxed">{activeModule.description}</p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {activeModule.projects.map((project, pIdx) => (
                  <motion.div
                    key={project.id}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 + pIdx * 0.1, duration: 0.8 }}
                    className="group cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900 mb-6 rounded-lg">
                      <motion.img 
                        src={project.imageUrl} 
                        alt={project.title}
                        className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[#0055FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-2xl font-bold mb-1 transition-colors group-hover:text-[#00D1FF]">{project.title}</h4>
                        <p className="text-zinc-500">{project.description}</p>
                      </div>
                      <ArrowRight className="text-[#0055FF] opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500" />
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
  const isTypography = module.id === 'typography';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - card.left;
    const y = e.clientY - card.top;
    const centerX = card.width / 2;
    const centerY = card.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2, duration: 1 }}
      viewport={{ once: false, margin: "-50px" }}
      className="perspective-1000"
    >
      <motion.div
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX: rotate.x, rotateY: rotate.y }}
        whileHover={{ scale: 1.03 }}
        className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer bg-zinc-900 group shadow-2xl transition-shadow duration-500 hover:shadow-[0_0_50px_rgba(0,85,255,0.2)]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="absolute inset-0 z-0 bg-zinc-900">
          <motion.img 
            src={module.previewImage} 
            alt={module.title}
            className={`transition-all w-full h-full object-cover
              ${isTypography 
                ? 'duration-[400ms] object-center grayscale group-hover:grayscale-0' 
                : 'duration-700 grayscale group-hover:grayscale-0 group-hover:scale-110'
              }`}
          />
          {/* Subtle 20% bottom gradient for Typography readability, established style for others */}
          <div className={`absolute inset-0 bg-gradient-to-t 
            ${isTypography 
              ? 'from-black/90 via-transparent to-transparent' 
              : 'from-black/80 via-black/30 to-transparent'
            }`} 
            style={isTypography ? { backgroundSize: '100% 25%', backgroundPosition: 'bottom', backgroundRepeat: 'no-repeat' } : {}}
          />
        </div>

        <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end" style={{ transform: 'translateZ(50px)' }}>
          <h3 className="text-4xl font-black font-syncopate text-white leading-none break-words group-hover:text-[#00D1FF] transition-colors duration-500">
            {module.title}
          </h3>
          <div className="h-1 w-0 group-hover:w-full bg-[#0055FF] transition-all duration-700 mt-4" />
        </div>
        
        {/* Hover Glow */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity duration-700 bg-[radial-gradient(circle_at_var(--x)_var(--y),#0055FF_0%,transparent_60%)]" 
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
