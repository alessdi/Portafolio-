import React from 'react';
import { Code, Github, ExternalLink } from 'lucide-react';
import { projectsData } from '../data/data';

const Projects = () => {
  return (
    <section id="projects" className="py-10 bg-[#0a192f] min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12 animate-fade-in-up">
            <div className="p-2 bg-blue-900/20 rounded-lg text-blue-400">
                <Code size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white">Proyectos</h2>
                <p className="text-slate-500 text-sm font-mono">./repositorio_completo</p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project) => (
            <div key={project.id} className="group bg-[#112240] rounded-xl overflow-hidden border border-blue-900/30 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-blue-900/20 flex flex-col">
              
              {/* Header decorativo tipo ventana */}
              <div className="h-9 bg-[#050b14] flex items-center px-4 gap-2 border-b border-blue-900/30">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
              </div>
              
              <div className="p-6 flex flex-col h-full">
                <h3 className="text-xl font-bold text-blue-100 mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 text-xs font-mono text-blue-300 bg-blue-500/10 rounded border border-blue-500/20">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-blue-900/30 mt-auto">
                    <a href={project.github} target="_blank" rel="noreferrer" className="flex-1 text-center py-2 text-sm font-medium text-slate-300 bg-slate-800/50 hover:bg-slate-700 rounded-lg transition-colors flex items-center justify-center gap-2 border border-slate-700">
                        <Github size={16} /> Repo
                    </a>
                    
                    
                    {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer" className="flex-1 text-center py-2 text-sm font-medium text-blue-900 bg-blue-400 hover:bg-blue-300 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20">
                            <ExternalLink size={16} /> Demo
                        </a>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;