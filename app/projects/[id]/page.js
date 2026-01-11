'use client';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

// This is "Mock Data" - in a real app, this might come from a database
const projects = {
  "soc-lab": {
    title: "Home Lab SOC",
    date: "2024",
    role: "Blue Team Engineer",
    description: "Built a fully functional Security Operations Center using Splunk and PfSense to monitor home network traffic. Simulated attacks using Kali Linux to test detection rules.",
    tech: ["Splunk", "Wireshark", "PfSense", "Linux"],
    content: "Full project write-up goes here. I started by configuring the firewall..."
  },
  "python-malware": {
    title: "Python Keylogger",
    date: "2023",
    role: "Researcher",
    description: "Developed a Python-based keylogger for educational purposes to understand Windows API hooks and malware behavior signatures.",
    tech: ["Python", "Win32API", "Cryptography"],
    content: "This project explores how malware captures keystrokes..."
  },
  "techwear-jacket": {
    title: "Upcycled Techwear Jacket",
    date: "2024",
    role: "Designer",
    description: "A waterproof jacket constructed from upcycled military tents. Features RFID-blocking pockets and magnetic fidlock buckles.",
    tech: ["Sewing", "Pattern Drafting", "Upcycling"],
    content: "The design process started with a sketch..."
  }
};

export default function ProjectDetail({ params }) {
  const project = projects[params.id];

  if (!project) {
    return <div className="min-h-screen flex items-center justify-center text-white">Project not found</div>;
  }

  return (
    <main className="min-h-screen bg-void-black text-white p-6 md:p-24 font-sans">
      <Link href="/" className="inline-flex items-center gap-2 text-terminal-green hover:underline mb-12 font-mono">
        <ArrowLeft size={16} /> RETURN_HOME
      </Link>
      
      <header className="mb-16 border-b border-white/10 pb-8">
        <div className="font-mono text-sm text-gray-500 mb-4">
          {project.date} // {project.role}
        </div>
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">{project.title}</h1>
        <div className="flex gap-2 flex-wrap">
          {project.tech.map(t => (
            <span key={t} className="bg-white/10 px-3 py-1 rounded text-sm font-mono text-terminal-green">
              {t}
            </span>
          ))}
        </div>
      </header>

      <article className="prose prose-invert max-w-3xl mx-auto">
        <p className="text-xl text-gray-300 leading-relaxed mb-8">{project.description}</p>
        <div className="bg-deep-charcoal p-6 rounded border border-white/10 font-mono text-sm text-gray-400">
          {project.content}
        </div>
      </article>
    </main>
  );
}