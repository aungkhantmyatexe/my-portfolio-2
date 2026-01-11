'use client';
import Navbar from "../../../components/Navbar";
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const photoData = {
  'neon-rain': { title: 'Neon Rain', location: 'Tokyo', desc: "Rain reflecting neon lights." },
  'shadow-walker': { title: 'Shadow Walker', location: 'NYC', desc: "A figure in contrast." },
  'cyber-market': { title: 'Cyber Market', location: 'Hong Kong', desc: "Technology meets tradition." },
};

export default function PhotoDetail({ params }) {
  const photo = photoData[params.id];
  if (!photo) return <div className="min-h-screen bg-void-black text-white flex items-center justify-center">DATA_CORRUPTED</div>;

  return (
    <main className="min-h-screen bg-void-black text-white">
      <Navbar />
      <div className="pt-32 px-6 max-w-6xl mx-auto">
        <Link href="/gallery" className="inline-flex items-center gap-2 text-safety-orange hover:underline mb-8 font-mono text-sm"><ArrowLeft size={16} /> BACK</Link>
        <div className="h-96 w-full bg-neutral-900 rounded-lg flex items-center justify-center border border-white/10">[ IMG_LARGE_VIEW ]</div>
        <h1 className="text-5xl font-bold mt-8 mb-2">{photo.title}</h1>
        <p className="font-mono text-safety-orange mb-8">{photo.location}</p>
        <p className="text-gray-300 max-w-2xl">{photo.desc}</p>
      </div>
    </main>
  );
}