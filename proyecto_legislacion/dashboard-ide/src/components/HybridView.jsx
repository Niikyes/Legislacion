import React, { useState } from 'react';
import { Home, Users, Smartphone, Wifi, BookOpen, Info, Target, Calculator } from 'lucide-react';

export function HybridView({ data }) {
  const [activeTooltip, setActiveTooltip] = useState(null);
  const baseUrl = import.meta.env.BASE_URL;

  // Diccionario de íconos específicos para ACC
  const subIcons = {
    IH: <Home className="w-6 h-6" />,        // Hogares
    UI: <Users className="w-6 h-6" />,       // Usuarios
    CA: <Smartphone className="w-6 h-6" />,  // Celular Activado
    SP: <Wifi className="w-6 h-6" />,        // Smartphone (usamos wifi como ref a smart)
    AI: <BookOpen className="w-6 h-6" />,    // Analfabetismo (libro abierto)
    default: <Target className="w-6 h-6" />
  };

  return (
    <div className="space-y-10">
      
      {/* --- SECCIÓN 1: SUB-COMPONENTES (Tarjetas) --- */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          {data.title}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.subComponents.map((sub, idx) => {
            const IconToRender = subIcons[sub.label] || subIcons.default;
            return (
              <div key={idx} className="relative group bg-white p-5 rounded-2xl border border-slate-200 hover:border-indigo-400 hover:shadow-lg transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                      {IconToRender}
                    </div>
                    <span className="font-bold text-slate-700 text-lg">{sub.label}</span>
                  </div>
                  <div className="relative">
                    <button onClick={() => setActiveTooltip(activeTooltip === idx ? null : idx)} className="text-slate-400 hover:text-indigo-500 transition-colors mt-1">
                      <Info className="w-5 h-5" />
                    </button>
                    {activeTooltip === idx && (
                      <div className="absolute right-0 bottom-8 w-56 bg-slate-800 text-white text-xs p-3 rounded-lg shadow-xl z-20">
                        <p className="leading-relaxed font-medium">{sub.desc}</p>
                        <div className="absolute -bottom-1 right-2 w-2 h-2 bg-slate-800 rotate-45"></div>
                      </div>
                    )}
                  </div>
                </div>
                {/* Convertimos el valor decimal a porcentaje para mostrarlo */}
                <div className="text-3xl font-black text-slate-800">{(sub.value * 100).toFixed(1)}%</div>
                <div className="text-sm text-slate-500 mt-1 font-medium">Valor nominal: {sub.value}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* --- SECCIÓN 2: CÁLCULO (Imágenes verticales) --- */}
      {data.calculationContent && data.calculationContent.length > 0 && (
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
              <Calculator className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 uppercase tracking-wider">
              {data.calculationTitle || "Fórmula de Cálculo"}
            </h3>
          </div>
          
          <div className="flex flex-col items-center space-y-6">
            {data.calculationContent.map((block, index) => {
              if (block.type === 'image') {
                return (
                  <div key={index} className="w-full flex justify-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <img 
                      src={`${baseUrl}${block.src}`} 
                      alt={block.alt || "Fórmula"} 
                      className="max-w-full h-auto object-contain"
                    />
                  </div>
                );
              }
              if (block.type === 'text') {
                 return (
                  <div key={index} className="w-full max-w-3xl text-center text-slate-600 font-medium">
                    <p>{block.text}</p>
                  </div>
                );
              }
              return null;
            })}
          </div>
        </div>
      )}
    </div>
  );
}