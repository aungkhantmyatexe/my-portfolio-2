'use client';
import Navbar from "../../components/Navbar";
import Link from 'next/link';
import { Scissors, FileText, Ruler } from 'lucide-react';

const projects = [
  { id: 'tech-jacket', title: 'Proto-01 Jacket', type: 'Outerwear', status: 'Completed', date: 'DEC_2024' },
  { id: 'denim-repair', title: 'Sashiko Denim', type: 'Restoration', status: 'In Progress', date: 'JAN_2025' },
  { id: 'modular-bag', title: 'Modular Sling', type: 'Accessory', status: 'Drafting', date: 'FEB_2025' },
  { id: 'cargo-pant', title: 'V2 Cargo Pant', type: 'Bottoms', status: 'Completed', date: 'NOV_2024' },
];

export default function AtelierPage() {
  return (
    <main className="min-h-screen bg-deep-charcoal text-white relative">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
      
      <Navbar />
      
      <div className="pt-32 px-6 max-w-7xl mx-auto relative z-10">
        <div className="border-b border-digital-lavender/30 pb-8 mb-12">
          <div className="flex items-center gap-4 mb-2">
            <Scissors className="text-digital-lavender" />
            <h1 className="text-5xl font-display font-bold text-white">THE ATELIER</h1>
          </div>
          <p className="text-digital-lavender font-mono text-sm tracking-widest">
            // PATTERN_DRAFTING // TEXTILE_MANIPULATION // UPCYCLING
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pb-24">
          {projects.map((item) => (
            <Link key={item.id} href={`/atelier/${item.id}`}>
              <div className="group bg-void-black border border-white/10 p-6 h-64 flex flex-col justify-between hover:border-digital-lavender hover:shadow-[0_0_20px_rgba(230,230,250,0.1)] transition-all cursor-pointer relative overflow-hidden">
                
                {/* Decorative Tech Lines */}
                <div className="absolute top-4 right-4 text-gray-700 group-hover:text-digital-lavender transition-colors">
                  <Ruler size={20} />
                </div>

                <div>
                  <div className="font-mono text-xs text-gray-500 mb-2">{item.date} // {item.type.toUpperCase()}</div>
                  <h3 className="text-2xl font-bold group-hover:text-digital-lavender transition-colors">{item.title}</h3>
                </div>

                <div className="space-y-4">
                  <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                    <div className={`h-full ${item.status === 'Completed' ? 'bg-green-500 w-full' : 'bg-yellow-500 w-1/2'} `} />
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className={item.status === 'Completed' ? 'text-green-500' : 'text-yellow-500'}>
                      [{item.status.toUpperCase()}]
                    </span>
                    <span className="text-gray-500 group-hover:text-white transition-colors flex items-center gap-1">
                      VIEW_SPECS <FileText size={12} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}