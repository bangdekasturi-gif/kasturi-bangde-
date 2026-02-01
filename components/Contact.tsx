
import React, { useEffect } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { Instagram, Mail, Linkedin } from 'lucide-react';

export const Contact: React.FC = () => {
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
    <section className="relative py-48 px-6 bg-black overflow-hidden">
      {/* Background Interactive Layer - Consistent with Hero/About */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#0055FF]/5 rounded-full blur-[180px]"
          style={{ 
            x: useTransform(mouseX, [-0.5, 0.5], [50, -50]), 
            y: useTransform(mouseY, [-0.5, 0.5], [50, -50]) 
          }}
        />
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#00D1FF]/20 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              x: useTransform(mouseX, [-0.5, 0.5], [Math.random() * 120 - 60, Math.random() * -120 + 60]),
              y: useTransform(mouseY, [-0.5, 0.5], [Math.random() * 120 - 60, Math.random() * -120 + 60]),
            }}
          />
        ))}
        {/* Slow rotating ring for depth */}
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] border border-white/5 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2 
          className="text-6xl md:text-[10vw] font-syncopate font-black leading-none mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ margin: "-100px" }}
        >
          LET’S CREATE <br/> 
          <motion.span 
            whileHover={{ color: '#0055FF', scale: 1.02 }} 
            className="text-[#00D1FF] transition-colors duration-500 inline-block cursor-default"
          >
            SOMETHING
          </motion.span> <br/> INTERESTING.
        </motion.h2>

        <motion.p
          className="text-xl md:text-3xl text-zinc-400 mb-20 max-w-2xl leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          Always open to conversations, collaborations, and creative explorations. Reach out if you want to build something together.
        </motion.p>

        <div className="flex flex-col md:flex-row gap-8 md:gap-24">
          <ContactLink 
            icon={<Mail />} 
            label="Email" 
            value="kasturibangde1230@gmail.com" 
            href="mailto:kasturibangde1230@gmail.com" 
            helperText="Click to mail me"
          />
          <ContactLink icon={<Instagram />} label="Instagram" value="@kasturi.visuals" href="#" />
          <ContactLink icon={<Linkedin />} label="LinkedIn" value="Kasturi Design" href="#" />
        </div>
      </div>

      {/* Background Animated Typography - Moving slower for depth and sophistication */}
      <div className="absolute bottom-[-10%] left-[-5%] whitespace-nowrap opacity-[0.03] pointer-events-none select-none z-0">
        <motion.div
          animate={{ x: [0, -2000] }}
          transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
          className="text-[35vw] font-syncopate font-black text-white"
        >
          KASTURI KASTURI KASTURI KASTURI KASTURI KASTURI KASTURI KASTURI
        </motion.div>
      </div>
    </section>
  );
};

const ContactLink = ({ icon, label, value, href, helperText }: { icon: React.ReactNode, label: string, value: string, href: string, helperText?: string }) => (
  <motion.a
    href={href}
    className="group relative block"
    whileHover={{ x: 10 }}
    transition={{ type: "spring", stiffness: 400, damping: 25 }}
  >
    {/* Subtle hover glow behind individual links */}
    <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#0055FF] rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
    
    <div className="flex items-center gap-3 mb-2">
      <p className="text-[#0055FF] font-syncopate text-xs tracking-widest flex items-center gap-2 group-hover:text-[#00D1FF] transition-colors duration-300">
        {icon} {label}
      </p>
      {helperText && (
        <span className="text-[9px] font-syncopate tracking-[0.2em] text-white opacity-0 group-hover:opacity-40 translate-y-1 group-hover:translate-y-0 transition-all duration-300 pointer-events-none uppercase">
          {helperText}
        </span>
      )}
    </div>
    
    <p className="text-2xl md:text-3xl font-bold transition-colors duration-300 group-hover:text-white break-all">{value}</p>
    
    {/* Underline Reveal */}
    <motion.div 
      className="h-[1px] w-0 bg-gradient-to-r from-[#0055FF] to-[#00D1FF] mt-2 group-hover:w-full transition-all duration-300 ease-in-out"
    />
  </motion.a>
);
