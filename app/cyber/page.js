'use client';
import Navbar from "../../components/Navbar";
import Link from 'next/link';
import { Terminal, Shield, Cpu, Lock } from 'lucide-react';

const projects = [
  { id: 'soc-lab', title: 'Home Lab SOC', category: 'Blue Team', stack: ['Splunk', 'PfSense'], status: 'Active' },
  { id: 'python-keylogger', title: 'Python Keylogger', category: 'Malware Dev', stack: ['Python', 'Win32API'], status: 'Archived' },
  { id: 'network-scanner', title: 'Go Port Scanner', category: 'Networking', stack: ['Go', 'TCP/IP'], status: 'Completed' },
  { id: 'vuln-analysis', title: 'EternalBlue Analysis', category: 'Research', stack: ['Wireshark', 'Metasploit'], status: 'Completed' },
];

export default function CyberPage() {
  return (
    <main className="min-h-screen bg-deep-charcoal text-white relative">
      {/* Matrix-like Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      
      <Navbar />
      
      <div className="pt-32 px-6 max-w-7xl mx-auto relative z-10">
        <div className="border-b border-terminal-green/30 pb-8 mb-12">
          <div className="flex items-center gap-4 mb-2">
            <Terminal className="text-terminal-green" />
            <h1 className="text-5xl font-display font-bold text-white">CYBER_LOGS</h1>
          </div>
          <p className="text-terminal-green font-mono text-sm tracking-widest">
            // PENETRATION_TESTING // MALWARE_ANALYSIS // NETWORK_DEFENSE
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pb-24">
          {projects.map((item) => (
            <Link key={item.id} href={`/cyber/${item.id}`}>
              <div className="group bg-void-black border border-white/10 p-6 h-64 flex flex-col justify-between hover:border-terminal-green hover:shadow-[0_0_15px_rgba(0,255,65,0.1)] transition-all cursor-pointer relative overflow-hidden">
                
                {/* Decoration */}
                <div className="absolute top-4 right-4 text-gray-800 group-hover:text-terminal-green transition-colors">
                  <Shield size={24} />
                </div>

                <div>
                  <div className="font-mono text-xs text-gray-500 mb-2">
                    {item.category.toUpperCase()}
                  </div>
                  <h3 className="text-2xl font-bold group-hover:text-terminal-green transition-colors">
                    {item.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-2 flex-wrap">
                    {item.stack.map(tech => (
                        <span key={tech} className="text-xs font-mono bg-white/5 px-2 py-1 rounded text-gray-400 group-hover:text-white">
                            {tech}
                        </span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono border-t border-white/10 pt-4">
                    <span className={item.status === 'Active' ? 'text-green-500 animate-pulse' : 'text-gray-500'}>
                      ● {item.status.toUpperCase()}
                    </span>
                    <span className="text-gray-500 group-hover:text-white transition-colors">
                      {/* FIX IS HERE: Changed -> to {'->'} */}
                      ACCESS_FILE {'->'}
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