import React from 'react';
import { Briefcase, GraduationCap, ShieldCheck, Calendar, ArrowRight } from 'lucide-react';

const Experience = () => {
  const timeline = [
    {
      type: 'TRAINING',
      title: 'NTI Summer Training',
      subtitle: 'Full-Stack Web Development',
      period: 'Summer Training',
      description: 'Hands-on intensive training program focusing on building full-stack web applications, RESTful API architecture, relational & NoSQL database design, and modern frontend frameworks.',
      skills: ['Full-Stack Web Development', 'RESTful APIs', 'Database Architecture'],
      icon: Briefcase,
      color: 'text-brand-cyan border-brand-cyan/30'
    },
    {
      type: 'CYBERSECURITY',
      title: 'Cyber Security Participant',
      subtitle: 'Sessions & Fundamental Activities',
      period: 'Workshops & Practical Sessions',
      description: 'Participated in cybersecurity activities and technical sessions, gaining practical knowledge of security fundamentals, networking protocols, web vulnerability principles, and secure coding practices.',
      skills: ['Security Fundamentals', 'Networking', 'Vulnerability Awareness'],
      icon: ShieldCheck,
      color: 'text-brand-amber border-brand-amber/30'
    },
    {
      type: 'EDUCATION',
      title: 'Software Engineering Major',
      subtitle: 'Faculty of Computers & AI / Engineering',
      period: 'Academic Degree',
      description: 'Pursuing a comprehensive Software Engineering curriculum focused on data structures, core algorithms, system design patterns, software lifecycle, and database management.',
      skills: ['Software Engineering', 'Algorithms', 'System Design'],
      icon: GraduationCap,
      color: 'text-brand-blue border-brand-blue/30'
    }
  ];

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-bg-dark/50 border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-brand-cyan text-xs font-mono font-bold uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-brand-cyan"></span>
            <span>04. JOURNEY & EDUCATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
            Experience & <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-purple-400">Growth.</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Every experience has been another step toward becoming a stronger, more complete engineer.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-white/10 ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
          {timeline.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="relative group">
                
                {/* Pulsing Timeline Node */}
                <div className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-10 h-10 rounded-xl glass-card border flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform shadow-lg shadow-black/50`}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Timeline Content Card */}
                <div className="glass-card glass-card-hover p-8 rounded-2xl border border-white/10 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-4">
                    <div className="space-y-1">
                      <span className="text-xs font-mono font-bold text-brand-cyan uppercase tracking-wider">
                        {item.type}
                      </span>
                      <h3 className="text-2xl font-heading font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm font-medium text-slate-300">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-brand-cyan" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono text-slate-300 bg-white/5 px-3 py-1 rounded-md border border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Experience;
