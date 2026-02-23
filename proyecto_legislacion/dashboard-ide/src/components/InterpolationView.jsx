import React from 'react';
import { Calculator } from 'lucide-react';

export function InterpolationView({ data }) {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 sm:p-8">
      
      {/* --- TÍTULOS (MEJORADOS Y MÁS BONITOS) --- */}
      <div className="text-center flex flex-col items-center mb-8">
        <h3 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight uppercase mb-3">
          {data.title}
        </h3>
        {/* Pequeña línea decorativa */}
        <div className="h-1.5 w-20 bg-indigo-500 rounded-full mb-4 opacity-80"></div>
        {/* Subtítulo estilo 'Píldora' o Insignia */}
        <h4 className="text-sm sm:text-base font-bold text-indigo-700 bg-indigo-100/50 px-6 py-2 rounded-full border border-indigo-200 shadow-sm inline-block">
          {data.subtitle}
        </h4>
      </div>

      {/* --- CAJA AMARILLA (Metodología de Cálculo) --- */}
      <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-xl flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-8 shadow-sm">
        <div className="p-2 bg-amber-100 rounded-lg shrink-0">
          <Calculator className="w-6 h-6 text-amber-600" />
        </div>
        <div>
          <h3 className="font-bold text-amber-800 text-lg">Metodología de Cálculo</h3>
          <p className="text-sm text-amber-700 mt-1">
            {data.description}
          </p>
        </div>
      </div>

      {/* --- CONTENIDO VERTICAL (MÁS COMPACTO) --- */}
      {/* Cambiamos space-y-8 por space-y-4 para juntar más las cards */}
      <div className="flex flex-col items-center space-y-4">
        {data.content.map((block, index) => {
          
          if (block.type === 'image') {
            return (
              <div key={index} className="w-full flex justify-center bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-sm transition-transform hover:scale-[1.01]">
                <img 
                  src={`${baseUrl}${block.src}`} 
                  alt={block.alt} 
                  className="max-w-full h-auto object-contain"
                />
              </div>
            );
          }
          
          if (block.type === 'text') {
            return (
              <div key={index} className="w-full max-w-3xl bg-white p-5 sm:p-6 rounded-xl border border-slate-200 shadow-sm">
                {block.lines.map((line, i) => (
                  <p key={i} className="text-slate-700 font-medium text-base sm:text-[1.05rem] leading-relaxed mb-2 last:mb-0">
                    {line}
                  </p>
                ))}
              </div>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
}