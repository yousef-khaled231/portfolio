import React from 'react';
import { ArrowUp, Terminal, Heart } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-bg-dark border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-brand-cyan">
            <Terminal className="w-4 h-4" />
          </div>
          <p className="text-xs text-slate-400 font-mono">
            © {new Date().getFullYear()} <span className="text-white font-semibold">Youssef Khaled</span>. Engineered with React & Tailwind.
          </p>
        </div>

        {/* Navigation Quick Links & Back to Top */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/yousef-khaled231"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-400 hover:text-brand-cyan transition-colors font-mono"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/youssef-khaled"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-400 hover:text-brand-cyan transition-colors font-mono"
          >
            LinkedIn
          </a>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl glass-card border border-white/10 text-slate-300 hover:text-brand-cyan hover:border-brand-cyan/30 transition-all ml-2"
            aria-label="Back to Top"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
