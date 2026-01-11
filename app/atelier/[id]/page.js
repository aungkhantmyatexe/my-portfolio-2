'use client';
import Navbar from "../../../components/Navbar";
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const atelierData = {
  'tech-jacket': { title: 'Proto-01 Jacket', story: "Waterproof techwear shell.", materials: ['Nylon', 'YKK Zips'] },
  'denim-repair': { title: 'Sashiko Denim', story: "Japanese mending technique.", materials: ['Denim', 'Cotton Thread'] },
};

export default function AtelierDetail({ params }) {
  const item = atelierData[params.id];
  if (!item) return <div className="min-h-screen bg-void-black text-white flex items-center justify-center">DATA_CORRUPTED</div>;

  return (
    <main className="min-h-screen bg-void-black text-white">
      <Navbar />
      <div className="pt-32 px-6 max-w-4xl mx-auto">
        <Link href="/atelier" className="inline-flex items-center gap-2 text-digital-lavender hover:underline mb-12 font-mono text-sm"><ArrowLeft size={16} /> BACK</Link>
        <h1 className="text-5xl font-bold mb-8">{item.title}</h1>
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <h3 className="font-mono text-digital-lavender text-sm mb-4">/ DESIGN_STORY</h3>
            <p className="text-gray-300">{item.story}</p>
            <div className="mt-8 h-64 bg-deep-charcoal border border-dashed border-gray-700 rounded flex items-center justify-center text-gray-500">[ PROCESS_PHOTOS ]</div>
          </div>
          <aside className="bg-deep-charcoal p-6 rounded h-fit border border-white/5">
            <h4 className="font-mono text-xs text-gray-400 mb-4">MATERIALS</h4>
            <ul className="space-y-2 font-mono text-sm text-terminal-green">
              {item.materials.map(mat => <li key={mat}>- {mat}</li>)}
            </ul>
          </aside>
        </div>
      </div>
    </main>
  );
}