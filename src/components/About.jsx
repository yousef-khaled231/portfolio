import React from 'react';
import { User, Code2, Server, ShieldCheck, Flame, ArrowUpRight, Compass, Cpu, Layers } from 'lucide-react';

const About = () => {
  const stats = [
    {
      number: '10+',
      label: 'PROJECTS BUILT',
      description: 'End-to-end web apps, desktop tools & full-stack platforms',
      icon: Code2,
      accent: 'from-brand-cyan to-blue-500'
    },
    {
      number: '8+',
      label: 'CORE TECHNOLOGIES',
      description: 'React, Next.js, Node.js, Express, Python, SQL, Mongo, Tailwind',
      icon: Layers,
      accent: 'from-brand-blue to-purple-500'
    },
    {
      number: '∞',
      label: 'IDEAS TO BUILD',
      description: 'Always brainstorming innovative features & engineering concepts',
      icon: Flame,
      accent: 'from-brand-amber to-orange-500'
    },
    {
      number: '24/7',
      label: 'CURIOUS MIND',
      description: 'Continuously refining system architecture & security fundamentals',
      icon: Compass,
      accent: 'from-emerald-400 to-teal-500'
    }
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-bg-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-brand-cyan text-xs font-mono font-bold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-brand-cyan"></span>
              <span>01. GET TO KNOW ME</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
              More than <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-blue">just code.</span>
            </h2>
          </div>
          <span className="text-slate-400 text-sm font-mono tracking-wider">
            SOFTWARE ENGINEERING STUDENT & DEVELOPER
          </span>
        </div>

        {/* About Details & Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Bio Text */}
          <div className="lg:col-span-7 space-y-6 text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
            <p className="text-xl sm:text-2xl font-heading font-medium text-white leading-snug">
              I'm <strong className="text-brand-cyan font-semibold">Youssef Khaled</strong>, a Software Engineering student and Full-Stack Developer who enjoys turning abstract ideas into resilient digital products.
            </p>

            <p>
              I love building things from the ground up — from clean, responsive user interfaces to structured backend APIs and well-optimized database schemas.
            </p>

            <p>
              My current focus is expanding my expertise as a versatile full-stack engineer while diving deeper into cloud infrastructure, networking, DevOps pipelines, and cybersecurity principles.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-brand-cyan hover:text-bg-dark border border-white/10 text-white font-heading font-bold text-xs uppercase tracking-wider transition-all duration-300"
              >
                <span>LET'S BUILD SOMETHING</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Feature Card / Highlight Box */}
          <div className="lg:col-span-5">
            <div className="glass-card p-8 rounded-2xl relative overflow-hidden border border-white/10 group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/10 rounded-full blur-2xl group-hover:bg-brand-cyan/20 transition-all" />
              
              <div className="space-y-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan">
                  <Cpu className="w-6 h-6" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-heading font-bold text-white">Engineering Mindset</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Combining clean code practices, modular design systems, and rigorous security awareness to deliver software that scales gracefully.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-300 pb-1 border-b border-white/5">
                    <span>Core Focus</span>
                    <span className="text-brand-cyan">Full-Stack & APIs</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-300 pb-1 border-b border-white/5">
                    <span>Degree</span>
                    <span className="text-brand-cyan">Software Engineering</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                    <span>Passion</span>
                    <span className="text-brand-amber">Cybersecurity & Cloud</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Stats Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="glass-card glass-card-hover p-6 rounded-2xl border border-white/10 relative group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
                    {stat.label}
                  </span>
                  <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 group-hover:text-brand-cyan transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className={`text-4xl sm:text-5xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r ${stat.accent}`}>
                    {stat.number}
                  </div>
                  <p className="text-xs text-slate-400 font-normal leading-relaxed pt-1">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default About;
