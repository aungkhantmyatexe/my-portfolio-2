'use client';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

const projects = [
  { title: "Home Lab SOC", stack: "Splunk, Ubuntu", desc: "Network monitoring environment." },
  { title: "Python Keylogger", stack: "Python, Win32API", desc: "Malware analysis project." },
  { title: "Techwear Jacket", stack: "Sewing, Design", desc: "Custom functional garment." }
];

export default function CyberPortfolio() {
  return (
    <section className="py-24 px-6 bg-deep-charcoal border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-display font-bold mb-12 flex items-center gap-4">
          <Terminal className="text-terminal-green" /> RECENT_PROJECTS
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-void-black border border-white/10 p-6 rounded hover:border-terminal-green/50 transition-colors group cursor-pointer"
            >
              <div className="font-mono text-xs text-terminal-green mb-2">0{i+1}_LOG</div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-terminal-green transition-colors">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{project.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}