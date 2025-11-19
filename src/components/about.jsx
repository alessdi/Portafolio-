import React from 'react';
import { User, Cpu, GraduationCap, Heart } from 'lucide-react';

const About = () => {
  return (
    <section className="py-16 bg-[#0a192f] min-h-screen text-slate-300 animate-fade-in">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Encabezado */}
        <div className="flex items-center gap-4 mb-12 border-b border-blue-900/30 pb-6">
            <div className="p-3 bg-blue-500/10 rounded-full text-blue-400">
                <User size={32} />
            </div>
            <h2 className="text-3xl font-bold text-white">Sobre Mí</h2>
        </div>

        <div className="space-y-12">
            
            {/* Sección Biografía */}
            <div className="bg-[#112240] p-8 rounded-2xl border border-blue-900/30 shadow-xl">
                <h3 className="text-xl font-bold text-blue-200 mb-4 flex items-center gap-2">
                    <Heart className="text-red-400" size={20} /> Quién soy
                </h3>
                <p className="leading-relaxed text-lg">
                    Hola, soy Alessandro.  
                    Soy un desarrolador en software en proceso de formación. Que actualmente cursa la Universidad, me gusta trabajar en el front de las paginas y espero poder dedicarme a ello en un futuro.
                </p>
            </div>

            {/* Grid de Habilidades y Educación */}
            <div className="grid md:grid-cols-2 gap-8">
                
                {/* Habilidades */}
                <div className="bg-[#112240] p-6 rounded-xl border border-blue-900/30 hover:border-blue-500/30 transition-colors">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <Cpu className="text-blue-400" size={20} /> Tech Stack
                    </h3>
                    <div className="flex flex-wrap gap-3">
                        {['React', 'JavaScript', 'Node.js', 'Flutter', 'C++', 'Arduino', 'Git', 'SQL'].map(skill => (
                            <span key={skill} className="px-3 py-1 bg-[#0a192f] text-blue-300 rounded-full text-sm font-mono border border-blue-900 hover:border-blue-500 transition-colors cursor-default">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Educación */}
                <div className="bg-[#112240] p-6 rounded-xl border border-blue-900/30 hover:border-blue-500/30 transition-colors">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <GraduationCap className="text-green-400" size={20} /> Formación
                    </h3>
                    <div className="space-y-4">
                        <div className="relative pl-4 border-l-2 border-blue-500/30">
                            <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-blue-500"></div>
                            <h4 className="font-bold text-slate-200">Ingeniería de Software</h4>
                            <p className="text-sm text-slate-500">Universidad Autónoma de Campeche</p>
                            <p className="text-xs text-blue-400 font-mono mt-1">En curso</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default About;