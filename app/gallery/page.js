'use client';
import Navbar from "../../components/Navbar";
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const photos = [
  { id: 'neon-rain', title: 'Neon Rain', location: 'Tokyo, Japan', size: 'large' }, // Large item
  { id: 'shadow-walker', title: 'Shadow Walker', location: 'New York, USA', size: 'small' },
  { id: 'cyber-market', title: 'Cyber Market', location: 'Kowloon, HK', size: 'small' },
  { id: 'subway-glitch', title: 'Subway Glitch', location: 'London, UK', size: 'small' },
  { id: 'night-shift', title: 'Night Shift', location: 'Seoul, KR', size: 'large' },
  { id: 'concrete-jungle', title: 'Concrete Jungle', location: 'Berlin, DE', size: 'small' },
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-void-black text-white">
      <Navbar />
      
      {/* Header Section */}
      <div className="pt-32 px-6 max-w-7xl mx-auto mb-16">
        <h1 className="text-5xl md:text-8xl font-display font-bold mb-6 tracking-tighter">
          VISUAL <span className="text-safety-orange">LOGS</span>
        </h1>
        <div className="flex flex-col md:flex-row gap-8 text-gray-400 font-mono text-sm border-t border-white/10 pt-6">
          <p className="max-w-md">
            An archive of street entropy. Capturing the intersection of human life and urban infrastructure.
          </p>
          <div className="flex gap-4">
            <span>TOTAL_ASSETS: 06</span>
            <span>STATUS: ONLINE</span>
          </div>
        </div>
      </div>

      {/* Masonry Grid */}
      <div className="px-6 pb-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {photos.map((photo, i) => (
            <Link 
              key={photo.id} 
              href={`/gallery/${photo.id}`}
              className={`relative group overflow-hidden rounded border border-white/10 bg-neutral-900 ${photo.size === 'large' ? 'md:col-span-2' : ''}`}
            >
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="w-full h-full relative"
              >
                {/* Image Placeholder (Replace with <Image> when you have files) */}
                <div className="absolute inset-0 bg-neutral-800" />
                <div className="absolute inset-0 flex items-center justify-center text-gray-700 font-display text-4xl font-bold opacity-20 group-hover:opacity-40 transition-opacity">
                   {photo.title.toUpperCase()}
                </div>

                {/* Overlay Info */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                
                <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="font-mono text-xs text-safety-orange mb-1">{photo.location}</div>
                  <div className="flex justify-between items-end">
                    <h3 className="text-2xl font-bold">{photo.title}</h3>
                    <span className="text-xs font-mono border border-white/30 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">VIEW_DATA</span>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}