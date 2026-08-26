import React from 'react';
import { ExternalLink, Github, Layers, ArrowUpRight, Star } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Spotly Event Booking Platform',
      category: 'FULL-STACK WEB APP',
      description: 'A modern event and ticket booking platform designed around multiple user roles including users, organizers and administrators with real-time ticket availability and dashboard controls.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
      github: 'https://github.com/yousef-khaled231/Spotly',
      featured: true,
      accent: 'from-brand-cyan to-brand-blue'
    },
    {
      title: 'Brewly Coffee Experience',
      category: 'FRONTEND / E-COMMERCE',
      description: 'A modern coffee experience web app focused on clean UI, responsive grid layouts, interactive product previews, and smooth cart state management.',
      tech: ['TypeScript', 'Tailwind CSS', 'HTML5', 'State Management'],
      github: 'https://github.com/yousef-khaled231/Brewly',
      featured: false,
      accent: 'from-brand-amber to-orange-500'
    },
    {
      title: 'JARVIS Voice Assistant',
      category: 'PYTHON / AI AUTOMATION',
      description: 'A Python-based desktop voice assistant designed to understand voice commands, automate operating system tasks, fetch web information, and provide a hands-free experience.',
      tech: ['Python', 'Speech Recognition', 'OS Automation', 'NLP'],
      github: 'https://github.com/yousef-khaled231/JARVIS',
      featured: false,
      accent: 'from-brand-blue to-purple-500'
    },
    {
      title: 'Grand Egyptian Museum',
      category: 'UI/UX & CULTURAL STORYTELLING',
      description: 'An immersive museum website concept inspired by the Grand Egyptian Museum, combining rich storytelling, ancient monument visual hierarchy, and responsive grid layouts.',
      tech: ['JavaScript', 'HTML5', 'CSS Grid', 'Custom FX'],
      github: 'https://github.com/yousef-khaled231/GEM-website',
      featured: false,
      accent: 'from-emerald-400 to-teal-500'
    }
  ];

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-bg-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-brand-cyan text-xs font-mono font-bold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-brand-cyan"></span>
              <span>03. FEATURED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
              Projects & <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-brand-cyan">Creations.</span>
            </h2>
          </div>
          <p className="max-w-md text-slate-300 text-sm font-normal leading-relaxed">
            A collection of projects where I turned ideas, real-world problems and concepts into polished digital experiences.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass-card glass-card-hover rounded-3xl p-8 border border-white/10 flex flex-col justify-between space-y-6 relative overflow-hidden group"
            >
              {/* Background Glow */}
              <div className={`absolute -top-12 -right-12 w-44 h-44 bg-gradient-to-br ${project.accent} opacity-10 rounded-full blur-3xl group-hover:opacity-25 transition-opacity`} />

              <div className="space-y-4 relative z-10">
                {/* Header Badge & Links */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold tracking-wider px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-cyan uppercase">
                    {project.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-brand-cyan/40 transition-colors"
                      aria-label="View Source Code on GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Project Title */}
                <h3 className="text-2xl font-heading font-bold text-white group-hover:text-brand-cyan transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-300 leading-relaxed font-normal">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack & Footer */}
              <div className="space-y-6 relative z-10 pt-4 border-t border-white/5">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-heading font-bold text-slate-200 hover:text-brand-cyan transition-colors"
                >
                  <span>VIEW REPOSITORY ON GITHUB</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
