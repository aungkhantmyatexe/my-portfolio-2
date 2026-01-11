'use client';
import Navbar from "../../../components/Navbar";
import Link from 'next/link';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';

const projectData = {
  'soc-lab': {
    title: 'Home Lab SOC',
    date: '2024-11-20',
    role: 'Blue Team Engineer',
    description: "Built a fully functional Security Operations Center using Splunk and PfSense to monitor home network traffic. Simulated attacks using Kali Linux to test detection rules.",
    tech: ["Splunk", "Wireshark", "PfSense", "Linux"],
    content: "Full write-up goes here. I started by configuring the firewall rules to log all incoming traffic..."
  },
  'python-keylogger': {
    title: 'Python Keylogger',
    date: '2023-05-15',
    role: 'Researcher',
    description: "Developed a Python-based keylogger for educational purposes to understand Windows API hooks and malware behavior signatures.",
    tech: ["Python", "Win32API", "Cryptography"],
    content: "This project explores how malware captures keystrokes using the SetWindowsHookEx API..."
  }
  // Add other projects here matching the IDs in the main list
};

export default function CyberDetail({ params }) {
  const project = projectData[params.id];

  if (!project) {
    return <div className="min-h-screen bg-void-black text-white flex items-center justify-center font-mono text-red-500">ERROR: DATA_NOT_FOUND</div>;
  }

  return (
    <main className="min-h-screen bg-void-black text-white p-6 md:p-24 font-sans">
      <Navbar />
      
      <div className="pt-20 max-w-4xl mx-auto">
        <Link href="/cyber" className="inline-flex items-center gap-2 text-terminal-green hover:underline mb-12 font-mono text-sm">
            <ArrowLeft size={16} /> RETURN_TO_ROOT
        </Link>
        
        <header className="mb-16 border-b border-white/10 pb-8">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <div className="font-mono text-sm text-gray-500 mb-2">
                    {project.date} // {project.role}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
                    {project.title}
                    </h1>
                </div>
                <div className="flex gap-4">
                    <button className="p-3 border border-white/20 rounded-full hover:bg-white hover:text-black transition-colors">
                        <Github size={20} />
                    </button>
                    <button className="p-3 border border-white/20 rounded-full hover:bg-white hover:text-black transition-colors">
                        <ExternalLink size={20} />
                    </button>
                </div>
            </div>

            <div className="flex gap-2 flex-wrap">
            {project.tech.map(t => (
                <span key={t} className="bg-terminal-green/10 border border-terminal-green/20 px-3 py-1 rounded text-sm font-mono text-terminal-green">
                {t}
                </span>
            ))}
            </div>
        </header>

        <article className="prose prose-invert max-w-none">
            <p className="text-xl text-gray-300 leading-relaxed mb-8 border-l-4 border-terminal-green pl-6">
                {project.description}
            </p>
            
            <div className="bg-deep-charcoal p-8 rounded border border-white/10 font-mono text-sm text-gray-400 whitespace-pre-line">
                {'>'} BEGIN_TRANSMISSION... <br/><br/>
                {project.content}
            </div>
        </article>
      </div>
    </main>
  );
}