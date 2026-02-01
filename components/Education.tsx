
import React, { useEffect, useRef } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';

export const Education: React.FC = () => {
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

  return (
    <section className="relative py-32 px-6 bg-zinc-950 overflow-hidden">
      {/* Background Interactive Layer */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div 
          className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#00D1FF]/5 rounded-full blur-[120px]"
          style={{ x: useTransform(mouseX, [-0.5, 0.5], [-30, 30]), y: useTransform(mouseY, [-0.5, 0.5], [-30, 30]) }}
        />
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#0055FF]/20 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              x: useTransform(mouseX, [-0.5, 0.5], [Math.random() * 80 - 40, Math.random() * -80 + 40]),
              y: useTransform(mouseY, [-0.5, 0.5], [Math.random() * 80 - 40, Math.random() * -80 + 40]),
            }}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: false, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          <div className="space-y-8">
            <motion.h3 
              className="text-[#00D1FF] font-syncopate text-2xl font-bold flex items-center gap-3"
              whileHover={{ x: 5 }}
            >
              <GraduationCap /> EDUCATION
            </motion.h3>
            <div className="relative pl-8 border-l-2 border-[#0055FF]/30">
              <motion.div 
                className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-[#0055FF]"
                whileInView={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
              <motion.h4 
                className="text-4xl font-black mb-2"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                B.Des – Visual Communication
              </motion.h4>
              <motion.p 
                className="text-xl text-zinc-400 flex items-center gap-2 mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <MapPin size={18} /> UID, Karnavati University
              </motion.p>
              <motion.p 
                className="text-zinc-500 leading-relaxed max-w-md"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                Focused on visual storytelling, typography, motion design, and experimental design approaches. Actively exploring how AI can augment the creative workflow.
              </motion.p>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center md:items-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              whileHover={{ 
                borderColor: '#00D1FF', 
                backgroundColor: 'rgba(0, 85, 255, 0.05)',
                boxShadow: '0 0 40px rgba(0, 85, 255, 0.1)'
              }}
              className="w-64 h-64 border-2 border-dashed border-[#0055FF]/50 rounded-full flex items-center justify-center p-8 text-center transition-all duration-500"
            >
              <p className="text-sm font-syncopate text-white/50 tracking-widest leading-relaxed">
                CURRENTLY <br/> PUSHING THE <br/> LIMITS OF <br/> <span className="text-[#00D1FF]">MOTION</span>
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
