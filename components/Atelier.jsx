'use client';
export default function Atelier() {
  return (
    <section id="atelier" className="py-24 px-6 bg-deep-charcoal relative overflow-hidden">
      {/* Stitching Line Decoration */}
      <div className="absolute top-0 left-1/2 w-px h-full border-r border-dashed border-digital-lavender/30 -translate-x-1/2 hidden md:block" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-3xl font-display font-bold mb-12 text-center text-digital-lavender">
          THE ATELIER
        </h2>
        
        <div className="space-y-12">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2 h-64 bg-white/5 border border-dashed border-digital-lavender/50 rounded flex items-center justify-center">
              <span className="font-mono text-xs text-digital-lavender">[ PATTERN_DRAFT_01 ]</span>
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-2xl font-bold mb-2">Upcycled Techwear</h3>
              <p className="text-gray-400 mb-4">Reconstructing surplus military gear into modern functional aesthetic wear. Embedding RFID blocking pockets.</p>
              {/* FIX IS HERE: We changed ">" to "{'->'}" */}
              <button className="text-sm font-mono text-digital-lavender hover:underline">View Process {'->'}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}