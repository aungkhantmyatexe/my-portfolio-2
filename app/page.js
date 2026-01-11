import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Contact from "../components/Contact";
import Link from "next/link";
import { ArrowRight, Terminal, Shield, Cpu, Camera, Scissors } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-void-black">
      <Navbar />
      <Hero />
      <About />
      
      {/* 1. CYBERSECURITY SECTION (Updated to link to /cyber) */}
      <section className="py-24 px-6 bg-deep-charcoal border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex justify-between items-end mb-12">
            <div className="flex items-center gap-4">
              <Terminal className="text-terminal-green" />
              <div>
                <div className="font-mono text-terminal-green text-sm mb-2">/ SYSTEM_LOGS</div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white">RECENT_PROJECTS</h2>
              </div>
            </div>
            
            <Link href="/cyber" className="hidden md:flex items-center gap-2 text-white hover:text-terminal-green transition-colors font-mono text-sm">
              VIEW ALL PROJECTS <ArrowRight size={16} />
            </Link>
          </div>

          {/* Cyber Preview Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Project 1 */}
            <Link href="/cyber/soc-lab" className="group bg-void-black border border-white/10 p-6 rounded hover:border-terminal-green hover:shadow-[0_0_15px_rgba(0,255,65,0.1)] transition-all cursor-pointer">
              <div className="font-mono text-xs text-terminal-green mb-2">01_LOG</div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-terminal-green transition-colors">Home Lab SOC</h3>
              <p className="text-gray-400 text-sm mb-4">Virtualized network monitoring environment using Splunk & PfSense.</p>
              <div className="flex gap-2 text-xs font-mono text-gray-500">
                <span className="bg-white/5 px-2 py-1 rounded">Blue Team</span>
                <span className="bg-white/5 px-2 py-1 rounded">Splunk</span>
              </div>
            </Link>

            {/* Project 2 */}
            <Link href="/cyber/python-keylogger" className="group bg-void-black border border-white/10 p-6 rounded hover:border-terminal-green hover:shadow-[0_0_15px_rgba(0,255,65,0.1)] transition-all cursor-pointer">
              <div className="font-mono text-xs text-terminal-green mb-2">02_LOG</div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-terminal-green transition-colors">Python Keylogger</h3>
              <p className="text-gray-400 text-sm mb-4">Educational malware analysis project understanding Win32API hooks.</p>
              <div className="flex gap-2 text-xs font-mono text-gray-500">
                <span className="bg-white/5 px-2 py-1 rounded">Malware Dev</span>
                <span className="bg-white/5 px-2 py-1 rounded">Python</span>
              </div>
            </Link>

            {/* Project 3 */}
            <Link href="/cyber/vuln-analysis" className="group bg-void-black border border-white/10 p-6 rounded hover:border-terminal-green hover:shadow-[0_0_15px_rgba(0,255,65,0.1)] transition-all cursor-pointer">
              <div className="font-mono text-xs text-terminal-green mb-2">03_LOG</div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-terminal-green transition-colors">Vuln Analysis</h3>
              <p className="text-gray-400 text-sm mb-4">Deep dive into EternalBlue exploit mechanics and packet analysis.</p>
              <div className="flex gap-2 text-xs font-mono text-gray-500">
                <span className="bg-white/5 px-2 py-1 rounded">Research</span>
                <span className="bg-white/5 px-2 py-1 rounded">Wireshark</span>
              </div>
            </Link>
          </div>

          <Link href="/cyber" className="md:hidden mt-8 flex items-center gap-2 text-white hover:text-terminal-green transition-colors font-mono text-sm">
            VIEW ALL PROJECTS <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      
      {/* 2. GALLERY PREVIEW SECTION */}
      <section className="py-24 px-6 bg-void-black border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-safety-orange/5 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <div className="font-mono text-safety-orange text-sm mb-2">/ VISUAL_LOGS</div>
              <h2 className="text-4xl font-display font-bold">STREET_ARCHIVE</h2>
            </div>
            <Link href="/gallery" className="hidden md:flex items-center gap-2 text-white hover:text-safety-orange transition-colors font-mono text-sm">
              VIEW FULL GALLERY <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-auto md:h-96">
            <Link href="/gallery" className="relative group overflow-hidden rounded-lg border border-white/10 md:col-span-2 bg-neutral-900 min-h-[250px]">
               <div className="absolute inset-0 bg-neutral-800 group-hover:bg-neutral-700 transition-colors" />
               <div className="absolute inset-0 flex items-center justify-center text-gray-600 group-hover:text-safety-orange font-mono transition-colors">
                 <Camera className="mb-2 mr-2" /> [ LATEST_CAPTURE: TOKYO ]
               </div>
               <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-black/80 to-transparent w-full">
                 <h3 className="text-xl font-bold group-hover:text-safety-orange transition-colors">Neon Rain</h3>
                 <p className="font-mono text-xs text-gray-400">Shinjuku, 2025</p>
               </div>
            </Link>

            <Link href="/gallery" className="relative group overflow-hidden rounded-lg border border-white/10 bg-neutral-900 min-h-[250px]">
               <div className="absolute inset-0 flex items-center justify-center text-gray-600 group-hover:text-safety-orange font-mono transition-colors">
                 [ LATEST_CAPTURE: NYC ]
               </div>
               <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-black/80 to-transparent w-full">
                 <h3 className="text-xl font-bold group-hover:text-safety-orange transition-colors">Subway Glitch</h3>
                 <p className="font-mono text-xs text-gray-400">Brooklyn, 2024</p>
               </div>
            </Link>
          </div>
          
          <Link href="/gallery" className="md:hidden mt-8 flex items-center gap-2 text-white hover:text-safety-orange transition-colors font-mono text-sm">
              VIEW FULL GALLERY <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* 3. ATELIER PREVIEW SECTION */}
      <section className="py-24 px-6 bg-deep-charcoal border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <div className="font-mono text-digital-lavender text-sm mb-2">/ FABRICATION</div>
              <h2 className="text-4xl font-display font-bold">THE ATELIER</h2>
            </div>
            <Link href="/atelier" className="hidden md:flex items-center gap-2 text-white hover:text-digital-lavender transition-colors font-mono text-sm">
              ENTER WORKSHOP <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/atelier" className="group bg-void-black border border-white/10 p-8 rounded hover:border-digital-lavender transition-all">
              <div className="flex justify-between items-start mb-8">
                <Scissors className="text-digital-lavender" />
                <span className="font-mono text-xs text-green-500 bg-green-500/10 px-2 py-1 rounded">COMPLETED</span>
              </div>
              <h3 className="text-2xl font-bold mb-2 group-hover:text-digital-lavender transition-colors">Proto-01 Jacket</h3>
              <p className="text-gray-400 text-sm mb-6">Technical outerwear shell constructed from upcycled military surplus.</p>
              <div className="font-mono text-xs text-gray-500">REF: 2025-AX-01</div>
            </Link>

            <Link href="/atelier" className="group bg-void-black border border-white/10 p-8 rounded hover:border-digital-lavender transition-all">
              <div className="flex justify-between items-start mb-8">
                <Scissors className="text-gray-500" />
                <span className="font-mono text-xs text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded">IN_PROGRESS</span>
              </div>
              <h3 className="text-2xl font-bold mb-2 group-hover:text-digital-lavender transition-colors">Sashiko Denim</h3>
              <p className="text-gray-400 text-sm mb-6">Restoration project using traditional Japanese mending techniques.</p>
              <div className="font-mono text-xs text-gray-500">REF: 2026-DN-04</div>
            </Link>
          </div>
          
           <Link href="/atelier" className="md:hidden mt-8 flex items-center gap-2 text-white hover:text-digital-lavender transition-colors font-mono text-sm">
              ENTER WORKSHOP <ArrowRight size={16} />
           </Link>
        </div>
      </section>

      <Contact />
    </main>
  );
}