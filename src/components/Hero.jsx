import React from 'react';
import { Code, Github, Mail, Scroll } from 'lucide-react'; 


 import harryImg from '../assets/harry.jpg'; 




const Hero = ({ setCurrentView }) => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Fondo Decorativo */}
      <div className="absolute inset-0 bg-[#050b14]">
         <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
      </div>
      
      <div className="absolute top-20 left-10 w-32 h-32 bg-blue-600/20 rounded-full blur-[80px]"></div>
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-blue-400/10 rounded-full blur-[80px]"></div>

      <div className="max-w-6xl mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center w-full">
        
        {/* Foto Hexagonal */}
        <div className="order-1 md:order-2 flex justify-center relative">
            <div className="relative w-64 h-64 md:w-80 md:h-80 group transition-transform duration-500 hover:scale-105">
                <div className="absolute inset-0 bg-blue-500/30 blur-2xl rounded-full"></div>
                
                <div 
                    className="w-full h-full bg-[#0a192f] relative z-10 flex items-center justify-center overflow-hidden border-4 border-blue-500/30 shadow-2xl"
                    style={{ clipPath: 'polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)' }}
                >
                    <img 
                        src={harryImg} 
                        alt="Lego Harry Potter" 
                        className="w-full h-full object-contain object-center scale-110"
                        style={{ backgroundColor: '#0a192f' }}
                    />
                    <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay"></div>
                </div>
                
                <div className="absolute bottom-0 right-0 bg-[#112240] px-4 py-2 rounded-full border border-blue-500/30 shadow-lg flex items-center gap-2 z-20 transform translate-y-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                    <span className="text-xs text-blue-100 font-mono font-bold">Open to work</span>
                </div>
            </div>
        </div>

       
        <div className="order-2 md:order-1 text-center md:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-900/20 border border-blue-800/50 text-blue-300 text-sm font-mono">
                <span>Hola Mundo, soy Alessandro 🪄</span>
            </div>
            
           
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
                Aless <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">{'{Dev}'}</span>
            </h1>
            
         
            <p className="text-lg text-slate-400 max-w-lg mx-auto md:mx-0 leading-relaxed">
                Estudiante de Ingeniería de Software en la Universidad Autonoma de Campeche, cursando el quinto semestre de la ingieneria. En este portafolio encontrarás proyectos hechos por mi y algunos colaborativos que he hecho a lo largo de mi quinto semestre.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-4">
               
                <button 
                    onClick={() => setCurrentView('projects')}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold transition-all shadow-lg shadow-blue-600/25 flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95"
                >
                    <Code size={18} />
                    Ver Proyectos
                </button>

                <div className="flex gap-3">
                   
                    <a 
                        href="https://github.com/alessdi" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3 bg-[#112240] rounded-lg hover:bg-blue-600/20 text-slate-300 hover:text-white transition-all border border-blue-900/30 hover:scale-110"
                        title="GitHub Profile"
                    >
                        <Github size={20} />
                    </a>
                    
                
                    <a 
                        href="mailto:ale86867@gmail.com" 
                        className="p-3 bg-[#112240] rounded-lg hover:bg-blue-600/20 text-slate-300 hover:text-white transition-all border border-blue-900/30 hover:scale-110"
                        title="Enviar Correo"
                    >
                        <Mail size={20} />
                    </a>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;