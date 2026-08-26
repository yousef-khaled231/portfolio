import React, { useState } from 'react';
import { Layout, Server, Database, Wrench, CheckCircle2, Cpu, Code2 } from 'lucide-react';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('frontend');

  const categories = [
    { id: 'frontend', name: 'Frontend', icon: Layout, count: '6 Tools' },
    { id: 'backend', name: 'Backend & APIs', icon: Server, count: '5 Tools' },
    { id: 'database', name: 'Databases', icon: Database, count: '4 Engines' },
    { id: 'tools', name: 'Tools & DevOps', icon: Wrench, count: '6 Services' },
  ];

  const skillData = {
    frontend: [
      { name: 'React.js / Next.js', level: 'Advanced', desc: 'Component architecture, Hooks, SSR & state management' },
      { name: 'TypeScript / JavaScript', level: 'Advanced', desc: 'Strongly typed code, ES6+, async workflows' },
      { name: 'Angular Framework', level: 'Intermediate', desc: 'RxJS, Services, Routing & Modular architecture' },
      { name: 'Tailwind CSS', level: 'Advanced', desc: 'Custom utility design systems, responsive layouts' },
      { name: 'HTML5 & Modern CSS3', level: 'Expert', desc: 'Semantic layout, animations, accessibility (a11y)' },
      { name: 'State Management', level: 'Intermediate', desc: 'Context API, Redux Toolkit, React Query' },
    ],
    backend: [
      { name: 'Node.js & Express', level: 'Advanced', desc: 'RESTful API endpoints, middleware & backend services' },
      { name: 'Python', level: 'Intermediate', desc: 'Automation scripts, AI integration & voice assistants' },
      { name: 'REST API Architecture', level: 'Advanced', desc: 'Clean endpoint structure, JWT authentication, OpenAPI' },
      { name: 'Authentication & Security', level: 'Intermediate', desc: 'JWT tokens, OAuth 2.0, password hashing & CORS' },
      { name: 'Server Architecture', level: 'Intermediate', desc: 'MVC pattern, error handling & async middleware' },
    ],
    database: [
      { name: 'MongoDB', level: 'Advanced', desc: 'NoSQL document modeling, Mongoose aggregation pipelines' },
      { name: 'PostgreSQL', level: 'Intermediate', desc: 'Relational schema design, SQL joins & indexing' },
      { name: 'MySQL', level: 'Intermediate', desc: 'Relational data queries, foreign key constraints' },
      { name: 'Firebase', level: 'Intermediate', desc: 'Firestore real-time DB, Auth & Cloud Storage' },
    ],
    tools: [
      { name: 'Git & GitHub', level: 'Advanced', desc: 'Version control, branching strategies, PR reviews' },
      { name: 'Docker', level: 'Basic / Learning', desc: 'Containerizing web applications & environment setup' },
      { name: 'Postman & Insomnia', level: 'Advanced', desc: 'API testing, collection suites & environment variables' },
      { name: 'Vercel / Deployment', level: 'Advanced', desc: 'CI/CD auto-deployments, environment secrets' },
      { name: 'VS Code & Linux CLI', level: 'Advanced', desc: 'Shell scripting, extensions, productivity workflow' },
      { name: 'Cybersecurity Fundamentals', level: 'Enthusiast', desc: 'Basic network scanning, OWASP Top 10 awareness' },
    ],
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-bg-dark/50 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-brand-cyan text-xs font-mono font-bold uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-brand-cyan"></span>
            <span>02. MY TOOLKIT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight">
            Technologies & <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-amber">Stack.</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Technologies and tools I use to turn ideas into scalable, reliable and polished digital products.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-3 border-b border-white/10 pb-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-xl font-heading text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-brand-cyan text-bg-dark shadow-lg shadow-brand-cyan/20 scale-[1.02]'
                    : 'glass-card text-slate-300 hover:text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-bg-dark' : 'text-brand-cyan'}`} />
                <span>{cat.name}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                    isActive ? 'bg-bg-dark/20 text-bg-dark' : 'bg-white/10 text-slate-400'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillData[activeTab].map((skill, index) => (
            <div
              key={index}
              className="glass-card glass-card-hover p-6 rounded-2xl border border-white/10 space-y-4 relative group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan group-hover:bg-brand-cyan group-hover:text-bg-dark transition-colors">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-white text-base group-hover:text-brand-cyan transition-colors">
                    {skill.name}
                  </h3>
                </div>
                <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400">
                  {skill.level}
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                {skill.desc}
              </p>

              <div className="pt-2 flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Core Skill</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
