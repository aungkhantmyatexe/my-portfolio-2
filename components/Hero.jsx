'use client';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern bg-[length:40px_40px] opacity-[0.1]" />
      
      <div className="text-center z-10 px-4">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-terminal-green mb-4 tracking-widest"
        >
          INITIALIZING PORTFOLIO...
        </motion.p>
        
        <h1 className="text-6xl md:text-8xl font-display font-bold mb-6 tracking-tighter glitch-hover cursor-default transition-all duration-200">
          SECURE. <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-white">CAPTURE.</span> <br className="md:hidden" />
          CREATE.
        </h1>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center mt-8 text-gray-400 font-mono text-sm">
          <span>Cybersecurity</span>
          <span className="hidden md:block">|</span>
          <span>Street Photography</span>
          <span className="hidden md:block">|</span>
          <span>Fashion / Sewing</span>
        </div>

        <div className="mt-10">
          <a 
            href="/resume.pdf" 
            download
            className="inline-flex items-center gap-2 border border-terminal-green/50 text-terminal-green px-6 py-3 font-mono text-sm rounded hover:bg-terminal-green hover:text-black transition-all group"
          >
            <Download size={16} className="group-hover:animate-bounce" />
            [ DOWNLOAD_CV.pdf ]
          </a>
        </div>
      </div>
    </section>
  );
}