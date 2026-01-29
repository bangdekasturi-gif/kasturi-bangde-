
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-zinc-950">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          <div className="space-y-8">
            <h3 className="text-[#00D1FF] font-syncopate text-2xl font-bold flex items-center gap-3">
              <GraduationCap /> EDUCATION
            </h3>
            <div className="relative pl-8 border-l-2 border-[#0055FF]/30">
              <motion.div 
                className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-[#0055FF]"
                whileInView={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
              <h4 className="text-4xl font-black mb-2">B.Des – Visual Communication</h4>
              <p className="text-xl text-zinc-400 flex items-center gap-2 mb-6">
                <MapPin size={18} /> UID, Karnavati University
              </p>
              <p className="text-zinc-500 leading-relaxed max-w-md">
                Focused on visual storytelling, typography, motion design, and experimental design approaches. Actively exploring how AI can augment the creative workflow.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center md:items-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="w-64 h-64 border-2 border-dashed border-[#0055FF]/50 rounded-full flex items-center justify-center p-8 text-center"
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
