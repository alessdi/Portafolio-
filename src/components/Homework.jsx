import React from 'react';
import { BookOpen } from 'lucide-react';
import { homeworkData } from '../data/data'; 

const Homework = () => {
  return (
    <section id="homework" className="py-24 bg-[#050b14]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">Registro de Tareas</h2>
            <div className="w-24 h-1 bg-blue-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="space-y-4 relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-900/30 hidden md:block"></div>

          {homeworkData.map((hw) => (
            <div key={hw.id} className="relative flex flex-col md:flex-row items-start md:items-center group">
              
              <div className="absolute left-8 w-3 h-3 bg-blue-500 rounded-full transform -translate-x-1.5 mt-6 hidden md:block border-4 border-[#050b14] z-10 group-hover:scale-125 transition-transform"></div>

              <div className="w-full ml-0 md:ml-16 bg-[#112240] p-6 rounded-lg border border-blue-900/30 hover:border-blue-500/50 transition-all hover:shadow-lg hover:shadow-blue-900/10 flex flex-col sm:flex-row justify-between gap-6">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400 shrink-0">
                        <BookOpen size={24} />
                    </div>
                    <div>
                        <h4 className="text-lg font-bold text-slate-200 group-hover:text-blue-300 transition-colors">{hw.title}</h4>
                        <p className="text-slate-400 text-sm mt-1">{hw.description}</p>
                    </div>
                </div>

                <div className="flex items-center gap-6 border-t sm:border-t-0 sm:border-l border-blue-900/50 pt-4 sm:pt-0 sm:pl-6 min-w-[140px]">
                    <div>
                        <div className="flex flex-col items-end">
                            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Fecha</span>
                            <span className="text-slate-300 font-mono text-sm">{hw.date}</span>
                        </div>
                    </div>
                    <div>
                        <div className="flex flex-col items-end">
                            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Nota</span>
                            <span className="text-green-400 font-bold font-mono text-lg">{hw.grade}</span>
                        </div>
                    </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Homework;
