import React, { useState, useEffect } from 'react';
import { ArrowDown, Github, Linkedin, Mail, Sparkles, Code, Shield, Cpu, ChevronRight } from 'lucide-react';

const Hero = () => {
  const roles = [
    'SOFTWARE ENGINEER',
    'FULL-STACK DEVELOPER',
    'CYBERSECURITY EXPLORER',
    'SYSTEM ARCHITECT'
  ];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-grid-pattern overflow-hidden">
      {/* Dynamic Background Glowing Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-brand-cyan/20 to-brand-blue/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-brand-amber/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center z-10 space-y-8">
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card border border-brand-cyan/30 text-xs font-semibold text-slate-200 tracking-wide uppercase shadow-lg shadow-brand-cyan/10">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span>AVAILABLE FOR OPPORTUNITIES</span>
          <Sparkles className="w-3.5 h-3.5 text-brand-cyan ml-0.5" />
        </div>

        {/* Main Heading */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-heading font-extrabold tracking-tight text-white leading-none">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400">Youssef Khaled</span>
          </h1>

          {/* Cycling Role Subtitle */}
          <div className="h-12 flex items-center justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-white/5 border border-white/10 text-brand-cyan font-heading font-semibold text-lg sm:text-2xl tracking-wider">
              <Code className="w-5 h-5 text-brand-cyan shrink-0" />
              <span className="transition-all duration-500 animate-in fade-in slide-in-from-bottom-2">
                {roles[currentRoleIndex]}
              </span>
            </div>
          </div>
        </div>

        {/* Paragraph */}
        <p className="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg md:text-xl font-normal leading-relaxed">
          I build modern digital experiences with clean code, thoughtful architecture, and a passion for technology — bridging responsive frontends with robust backend microservices.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <a
            href="#projects"
            className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-indigo text-bg-dark font-heading font-bold text-sm uppercase tracking-wider shadow-lg shadow-brand-cyan/25 hover:shadow-brand-cyan/40 hover:scale-[1.02] transition-all duration-300"
          >
            <span>Explore My Work</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl glass-card text-white font-heading font-semibold text-sm uppercase tracking-wider hover:bg-white/10 hover:border-white/20 transition-all duration-300"
          >
            <span>Let's Connect</span>
          </a>
        </div>

        {/* Social Links & Quick Tags */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-slate-400">
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/yousef-khaled231"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-brand-cyan hover:border-brand-cyan/40 transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/youssef-khaled"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-brand-cyan hover:border-brand-cyan/40 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:yousefk231600298@gmail.com"
              className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-brand-cyan hover:border-brand-cyan/40 transition-colors"
              aria-label="Email Contact"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <div className="hidden sm:block w-px h-5 bg-white/10" />

          <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
              <Cpu className="w-3.5 h-3.5 text-brand-cyan" /> Full-Stack
            </span>
            <span className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
              <Shield className="w-3.5 h-3.5 text-brand-amber" /> Security Aware
            </span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="pt-12 flex justify-center">
          <a
            href="#about"
            className="p-3 rounded-full glass-card text-slate-400 hover:text-white hover:border-brand-cyan/30 animate-bounce transition-colors"
            aria-label="Scroll Down"
          >
            <ArrowDown className="w-5 h-5 text-brand-cyan" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
