'use client';
import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('SENDING...');
    setTimeout(() => {
      setStatus('TRANSMISSION_RECEIVED');
      e.target.reset();
    }, 1500);
  }

  return (
    <section id="contact" className="py-24 px-6 bg-void-black text-center border-t border-white/10">
      <h2 className="text-4xl font-display font-bold mb-6">INITIATE CONNECTION</h2>
      <p className="text-gray-400 mb-12 max-w-md mx-auto">Available for security audits and collaborations.</p>
      <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-4 text-left font-mono">
        <input type="email" required className="w-full bg-deep-charcoal border border-white/10 p-3 rounded focus:border-terminal-green focus:outline-none text-white" placeholder="EMAIL_ADDRESS" />
        <textarea rows="5" required className="w-full bg-deep-charcoal border border-white/10 p-3 rounded focus:border-terminal-green focus:outline-none text-white" placeholder="MESSAGE_PAYLOAD" />
        <button type="submit" className="w-full bg-terminal-green text-black font-bold py-4 rounded hover:bg-white transition-colors">{status || 'SEND_TRANSMISSION'}</button>
      </form>
      <footer className="mt-24 pt-8 text-xs font-mono text-gray-600"><p>© 2026 YOUR NAME. SYSTEM SECURE.</p></footer>
    </section>
  );
}