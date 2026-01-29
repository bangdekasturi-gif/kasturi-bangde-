
import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Mail, Github, Linkedin } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section className="py-48 px-6 bg-black relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2 
          className="text-6xl md:text-[10vw] font-syncopate font-black leading-none mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          LET’S CREATE <br/> <span className="text-[#00D1FF]">SOMETHING</span> <br/> INTERESTING.
        </motion.h2>

        <motion.p
          className="text-xl md:text-3xl text-zinc-400 mb-20 max-w-2xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Always open to conversations, collaborations, and creative explorations.
        </motion.p>

        <div className="flex flex-col md:flex-row gap-8 md:gap-24">
          <ContactLink icon={<Mail />} label="Email" value="hello@kasturi.design" href="mailto:hello@kasturi.design" />
          <ContactLink icon={<Instagram />} label="Instagram" value="@kasturi.visuals" href="#" />
          <ContactLink icon={<Linkedin />} label="LinkedIn" value="Kasturi Design" href="#" />
        </div>
      </div>

      {/* Background Animated Typography */}
      <div className="absolute bottom-[-10%] left-[-5%] whitespace-nowrap opacity-5 pointer-events-none select-none">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="text-[30vw] font-syncopate font-black text-white"
        >
          KASTURI KASTURI KASTURI KASTURI
        </motion.div>
      </div>
    </section>
  );
};

const ContactLink = ({ icon, label, value, href }: { icon: React.ReactNode, label: string, value: string, href: string }) => (
  <motion.a
    href={href}
    className="group"
    whileHover={{ x: 10 }}
  >
    <p className="text-[#0055FF] font-syncopate text-xs tracking-widest mb-2 flex items-center gap-2">
      {icon} {label}
    </p>
    <p className="text-3xl font-bold group-hover:text-[#00D1FF] transition-colors">{value}</p>
  </motion.a>
);
