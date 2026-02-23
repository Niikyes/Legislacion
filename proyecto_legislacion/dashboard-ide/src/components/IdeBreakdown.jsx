import React from 'react';
import { Calculator, ArrowRight, Plus } from 'lucide-react';

export function IdeBreakdown({ data }) {
  if (!data || !data.dimensions) return null;

  // 1. Diccionario de Nombres Cortos
  const getDimMeta = (id) => {
    const metas = {
      GOV: { short: 'Gobierno' },
      ACC: { short: 'Acceso' },
      ECO: { short: 'Economía' },
      PAY: { short: 'Pagos' },
    };
    return metas[id] || { short: id };
  };

  // 2. Diccionario de Colores (Clases completas para que Tailwind no las borre)
  const themes = {
    GOV: {
      card: "border-indigo-200 bg-indigo-50/40 hover:border-indigo-400",
      title: "text-indigo-700",
      badge: "bg-indigo-100 border-indigo-200 text-indigo-700",
      arrow: "text-indigo-400",
      score: "text-indigo-600",
      bar: "bg-indigo-500"
    },
    ACC: {
      card: "border-emerald-200 bg-emerald-50/40 hover:border-emerald-400",
      title: "text-emerald-700",
      badge: "bg-emerald-100 border-emerald-200 text-emerald-700",
      arrow: "text-emerald-400",
      score: "text-emerald-600",
      bar: "bg-emerald-500"
    },
    ECO: {
      card: "border-amber-200 bg-amber-50/40 hover:border-amber-400",
      title: "text-amber-700",
      badge: "bg-amber-100 border-amber-200 text-amber-700",
      arrow: "text-amber-400",
      score: "text-amber-600",
      bar: "bg-amber-500"
    },
    PAY: {
      card: "border-purple-200 bg-purple-50/40 hover:border-purple-400",
      title: "text-purple-700",
      badge: "bg-purple-100 border-purple-200 text-purple-700",
      arrow: "text-purple-400",
      score: "text-purple-600",
      bar: "bg-purple-500"
    }
  };

  // 3. Calculamos la contribución
  const calculatedDims = data.dimensions.map((dim) => {
    const contribution = dim.score * (dim.weight / 100);
    return {
      ...dim,
      contribution: contribution,
      meta: getDimMeta(dim.id)
    };
  });

  const finalCalculatedScore = calculatedDims.reduce((acc, curr) => acc + curr.contribution, 0);

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm mb-8 animate-in slide-in-from-bottom-4 duration-500">
      
      {/* Encabezado y Fórmula Visible */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-8 border-b border-slate-100 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Calculator className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-800 tracking-tight">Desglose del IDE-EC {data.year}</h3>
            <p className="text-sm text-slate-500 font-medium mt-1">Suma de las contribuciones ponderadas</p>
          </div>
        </div>
        
        {/* Fórmula Explícita */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center xl:text-right shadow-inner">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1.5 block">Fórmula Aplicada</span>
          <div className="font-mono text-sm sm:text-base text-slate-700 font-bold flex flex-wrap items-center justify-center xl:justify-end gap-2">
            <span className="text-blue-600 font-black">IDE-EC</span> = 
            <span className="text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">(GOV × 0.30)</span> + 
            <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">(ACC × 0.20)</span> + 
            <span className="text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-100">(ECO × 0.25)</span> + 
            <span className="text-purple-600 bg-purple-50 px-2 py-0.5 rounded border border-purple-100">(PAY × 0.25)</span>
          </div>
        </div>
      </div>

      {/* Grid de las 4 dimensiones */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {calculatedDims.map((dim, index) => {
          const theme = themes[dim.id] || themes.GOV; // Obtenemos el tema exacto

          return (
            <div key={dim.id} className="relative flex items-center">
              
              {/* Tarjeta individual */}
              <div className={`w-full relative overflow-hidden rounded-xl border p-5 flex flex-col justify-between group transition-all ${theme.card}`}>
                
                <div className="flex justify-between items-start mb-5">
                  <span className={`font-black text-sm uppercase tracking-wider ${theme.title}`}>{dim.meta.short}</span>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${theme.badge}`}>
                    Peso: {dim.weight}%
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-slate-500 text-sm mb-3">
                  <div>
                    <span className="font-medium text-[10px] uppercase tracking-wider text-slate-400">Puntaje Base</span><br/>
                    <span className="text-xl font-bold text-slate-700">{dim.score.toFixed(2)}</span>
                  </div>
                  <ArrowRight className={`w-5 h-5 mx-2 ${theme.arrow}`} />
                  <div className="text-right">
                    <span className="font-medium text-[10px] uppercase tracking-wider text-slate-400">Aporte al IDE</span><br/>
                    <span className={`text-2xl font-black ${theme.score}`}>
                      {dim.contribution.toFixed(2)}
                    </span>
                  </div>
                </div>
                
                {/* Barrita de progreso visible */}
                <div className="w-full h-1.5 bg-white border border-slate-100 rounded-full overflow-hidden mt-1">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ease-out ${theme.bar}`} 
                    style={{ width: `${dim.score}%` }}
                  ></div>
                </div>
              </div>
              
              {/* Ícono de Suma (+) */}
              {index < 3 && (
                <div className="hidden md:flex absolute -right-3.5 z-10 w-7 h-7 bg-white border border-slate-200 rounded-full items-center justify-center shadow-sm">
                  <Plus className="w-4 h-4 text-slate-400" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* --- RESULTADO FINAL --- */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-center relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/40 rounded-full -mr-24 -mt-24 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-200/20 rounded-full -ml-10 -mb-10 blur-xl"></div>
        
        <div className="mb-6 sm:mb-0 text-center sm:text-left relative z-10">
          <h4 className="text-2xl font-black text-slate-800 tracking-tight mb-1">Resultado IDE-EC {data.year}</h4>
          <p className="text-sm font-medium text-slate-500">Puntaje oficial estimado para el periodo.</p>
        </div>
        
        <div className="flex items-center gap-4 relative z-10 bg-white px-6 py-4 rounded-2xl shadow-sm border border-blue-50">
          <div className="text-right hidden sm:block mr-2">
            <div className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">Total</div>
            <div className="text-slate-500 text-sm font-medium">Σ (Aportes)</div>
          </div>
          <div className="text-5xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            {finalCalculatedScore.toFixed(2)}<span className="text-3xl text-blue-400">%</span>
          </div>
        </div>
      </div>

    </div>
  );
}