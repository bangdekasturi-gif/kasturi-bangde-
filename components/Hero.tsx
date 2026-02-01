
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export const Hero: React.FC = () => {
  const name = "KASTURI";
  const { scrollY } = useScroll();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Parallax scroll effects
  const contentY = useTransform(scrollY, [0, 500], [0, -100]);
  const contentOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  // Smooth mouse tracking for parallax
  const springConfig = { stiffness: 50, damping: 20 };
  const mouseX = useSpring(0, springConfig);
  const mouseY = useSpring(0, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse position from -0.5 to 0.5
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Transform mouse position into subtle movement for background elements
  const bgMoveX = useTransform(mouseX, [-0.5, 0.5], [30, -30]);
  const bgMoveY = useTransform(mouseY, [-0.5, 0.5], [30, -30]);
  const bgMoveXReverse = useTransform(mouseX, [-0.5, 0.5], [-50, 50]);
  const bgMoveYReverse = useTransform(mouseY, [-0.5, 0.5], [-50, 50]);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-black px-6">
      {/* Background Interactive Layer */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Soft floating glow circles */}
        <motion.div 
          style={{ x: bgMoveX, y: bgMoveY }}
          className="absolute top-[20%] left-[15%] w-96 h-96 bg-[#0055FF]/10 rounded-full blur-[100px]"
        />
        <motion.div 
          style={{ x: bgMoveXReverse, y: bgMoveYReverse }}
          className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-[#00D1FF]/5 rounded-full blur-[120px]"
        />

        {/* Minimal thin rings */}
        <motion.div 
          style={{ x: bgMoveX, y: bgMoveY }}
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] border border-white/5 rounded-full"
        />
        <motion.div 
          style={{ x: bgMoveXReverse, y: bgMoveYReverse }}
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] border border-[#0055FF]/10 rounded-full"
        />

        {/* Floating dots (stars-like) */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              x: useTransform(mouseX, [-0.5, 0.5], [Math.random() * 100 - 50, Math.random() * -100 + 50]),
              y: useTransform(mouseY, [-0.5, 0.5], [Math.random() * 100 - 50, Math.random() * -100 + 50]),
            }}
          />
        ))}
      </div>

      <motion.div 
        style={{ y: contentY, opacity: contentOpacity }}
        className="z-10 text-center relative"
      >
        <div className="flex space-x-2 md:space-x-4 relative">
          {name.split("").map((letter, i) => (
            <div key={i} className="relative group">
              {/* Background Glow Reaction behind letter */}
              <motion.div 
                className="absolute inset-0 bg-[#0055FF]/0 rounded-full blur-2xl group-hover:bg-[#0055FF]/20 transition-colors duration-500"
                style={{ transform: 'scale(1.5)' }}
              />
              <motion.span
                className="text-[18vw] md:text-[15vw] font-syncopate font-black leading-none block text-white relative z-10"
                initial={{ y: 200, opacity: 0, scale: 0.5 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.8,
                  type: 'spring',
                  bounce: 0.4
                }}
                whileHover={{ 
                  scale: 1.1, 
                  color: '#00D1FF', 
                  rotate: i % 2 === 0 ? 3 : -3,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
              >
                {letter}
              </motion.span>
            </div>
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
        className="absolute bottom-10 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-zinc-500 text-[10px] tracking-widest uppercase animate-bounce">
          Scroll to enter my world ↓
        </span>
      </motion.div>

      {/* Decorative static floating elements preserved as secondary layers */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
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
