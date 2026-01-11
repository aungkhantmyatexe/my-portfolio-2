'use client';
import Image from 'next/image';

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 bg-void-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-display font-bold mb-12 text-right">
          VISUAL DATA <span className="text-safety-orange">_02</span>
        </h2>
        
        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className={`relative overflow-hidden group bg-neutral-900 ${item === 2 || item === 5 ? 'md:col-span-2' : ''}`}>
              
              {/* PERFORMANCE UPDATE: Using Next.js Image component */}
              {/* Ensure you have photo1.jpg, photo2.jpg etc in public folder to see real images */}
              <Image 
                src={`/photo${item}.jpg`} 
                alt={`Street Photography ${item}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 opacity-80 group-hover:opacity-100"
                
                // This handles missing images gracefully by showing a fallback color
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              
              {/* Placeholder text if image is missing */}
              <div className="absolute inset-0 flex items-center justify-center -z-10">
                <span className="text-white/10 font-mono text-4xl font-bold">{item}</span>
              </div>

              <div className="absolute bottom-0 left-0 p-4 bg-black/60 w-full translate-y-full group-hover:translate-y-0 transition-transform z-20">
                <p className="font-mono text-xs text-safety-orange">ISO 400 -- f/2.8</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}