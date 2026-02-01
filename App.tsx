
import React, { useEffect } from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { ProjectModules } from './components/ProjectModules';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';

function App() {
  // Smooth scroll logic or any global effects
  useEffect(() => {
    // Handle initial load or anchor links
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="relative bg-zinc-950 text-white selection:bg-[#0055FF] selection:text-white">
      <CustomCursor />
      
      {/* Navigation - Minimal fixed pill */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-[5000] mix-blend-difference">
        <div className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex gap-8 items-center">
          <a href="#" className="text-xs font-syncopate font-bold tracking-widest hover:text-[#00D1FF] transition-colors">HOME</a>
          <a href="#projects" className="text-xs font-syncopate font-bold tracking-widest hover:text-[#00D1FF] transition-colors">PROJECTS</a>
          <a href="#contact" className="text-xs font-syncopate font-bold tracking-widest hover:text-[#00D1FF] transition-colors">HIRE ME</a>
        </div>
      </nav>

      <section id="home">
        <Hero />
      </section>
      
      <section id="about">
        <About />
      </section>

      <section id="education">
        <Education />
      </section>

      <section id="projects">
        <ProjectModules />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <footer className="py-12 border-t border-white/5 px-6 text-center text-zinc-600 text-xs tracking-[0.3em] font-syncopate">
        &copy; {new Date().getFullYear()} KASTURI DESIGN. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
}

export default App;
