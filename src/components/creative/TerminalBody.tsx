import { Command, Cpu, Maximize2 } from 'lucide-react';
import { TERMINAL_DATA } from '../../constants';

interface TerminalBodyProps {
  text: string;
}

export const TerminalBody = ({ text }: TerminalBodyProps) => {
  const { profile, socials, skills, projects, cvPath } = TERMINAL_DATA;

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-8 font-mono text-xs sm:text-sm leading-relaxed custom-scrollbar">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="space-y-8">
          <section className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md text-[10px] uppercase font-black tracking-widest">
              {profile.identityLabel}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {profile.name}
            </h2>
            <p className="text-gray-400 font-bold">{profile.title}</p>

            <div className="flex flex-wrap gap-4 pt-2">
              {socials.map(social => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  className={`p-2 bg-gray-800 ${social.colorClass} rounded-xl transition-all text-gray-300 hover:text-white shadow-xl`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </section>

          <section className="space-y-4 bg-black/30 p-6 rounded-2xl border border-gray-800">
            <div className="text-emerald-400 whitespace-pre-wrap leading-7">
              {text}
              <span className="inline-block w-2 h-5 bg-emerald-400 ml-1 animate-pulse align-middle" />
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="space-y-4">
            <h3 className="text-white font-black flex items-center gap-2 uppercase tracking-widest text-xs opacity-50">
              <Cpu className="w-4 h-4" />
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-gray-800 text-gray-300 border border-gray-700 rounded-lg font-bold text-[10px] hover:border-indigo-500 hover:text-white transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-white font-black flex items-center gap-2 uppercase tracking-widest text-xs opacity-50">
              <Command className="w-4 h-4" />
              Projects
            </h3>
            <div className="space-y-4">
              {projects.map(project => (
                <div
                  key={project.title}
                  className="group relative pl-6 border-l-2 border-gray-800 hover:border-indigo-500 transition-colors"
                >
                  <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-gray-800 group-hover:bg-indigo-500 transition-colors" />
                  <h4 className="text-white font-bold text-sm">
                    {project.title}
                  </h4>
                  <p className="text-gray-500 text-xs mt-1 leading-relaxed">
                    {project.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="pt-4">
            <a
              href={cvPath}
              target="_blank"
              className="w-full flex items-center justify-center gap-3 py-4 bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-emerald-600 hover:text-white transition-all shadow-2xl shadow-emerald-900/10 active:scale-95"
            >
              Download Full PDF
              <Maximize2 className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
