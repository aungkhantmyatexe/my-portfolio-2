'use client';

export default function About() {
  return (
    <section className="py-24 px-6 bg-void-black">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="aspect-square bg-neutral-900 rounded grayscale hover:grayscale-0 transition-all duration-500 relative overflow-hidden">
          {/* Placeholder for your image */}
          <div className="absolute inset-0 bg-gradient-to-tr from-terminal-green/20 to-transparent" />
        </div>
        <div>
          <h2 className="text-3xl font-display font-bold mb-6">THE ARCHITECT OF <br/>CODE & CANVAS</h2>
          <p className="text-gray-400 mb-6 leading-relaxed">
            I don't just look at the world; I analyze its patterns. Whether I'm hunting for vulnerabilities in a Linux server, waiting for perfect light on a rainy street, or drafting a sewing pattern.
          </p>
          <div className="font-mono text-sm text-terminal-green">
            {/* The fix is here: we use {' > '} instead of just > */}
            {'>'} CURRENT_STATUS: STUDENT<br/>
            {'>'} LOCATION: WORLDWIDE
          </div>
        </div>
      </div>
    </section>
  );
}