'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Code, Camera, Scissors, Terminal, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { name: '// Home', href: '/', icon: Terminal },
  { name: '// Cyber', href: '/cyber', icon: Code }, // UPDATED THIS LINK
  { name: '// Gallery', href: '/gallery', icon: Camera },
  { name: '// Atelier', href: '/atelier', icon: Scissors },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-40 bg-void-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-mono text-xl font-bold text-white tracking-tighter z-50">
          <span className="text-terminal-green">{`{`}</span> YOU <span className="text-terminal-green">{`}`}</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} className="font-mono text-sm text-gray-400 hover:text-terminal-green transition-colors flex items-center gap-2">
              <item.icon size={14} />
              {item.name}
            </Link>
          ))}
        </div>

        <Link href="/#contact" className="hidden md:block bg-white/5 hover:bg-terminal-green hover:text-black border border-white/20 px-4 py-2 rounded text-sm font-mono transition-all">
          Connect_
        </Link>

        {/* Mobile Hamburger Button */}
        <button className="md:hidden text-white z-50" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Full Screen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full h-screen bg-void-black flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                href={item.href} 
                onClick={() => setIsOpen(false)}
                className="text-2xl font-mono text-gray-400 hover:text-terminal-green flex items-center gap-4"
              >
                <item.icon size={24} />
                {item.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}