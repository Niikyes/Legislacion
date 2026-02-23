import React from 'react';
import { X } from 'lucide-react';

// Importamos las 4 vistas
import { SubComponentsView } from './SubComponentsView';
import { InterpolationView } from './InterpolationView';
import { HybridView } from './HybridView';
import { SourcesImageView } from './SourcesImageView'; 
import { PdfViewer } from './PdfViewer';

export function DetailModal({ data, onClose }) {
  if (!data) return null;

  const { details, name, score } = data;

  // Color dinámico según la dimensión
  const getHeaderColor = (id) => {
    if (id === 'GOV') return 'indigo';
    if (id === 'ACC') return 'emerald';
    if (id === 'ECO') return 'amber';
    if (id === 'PAY') return 'purple'; 
    return 'indigo';
  };
  const color = getHeaderColor(data.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      
      <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl flex flex-col">
        
        {/* Encabezado fijo */}
        <div className="flex justify-between items-center p-6 border-b border-slate-100 sticky top-0 bg-white z-10">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">{name}</h2>
            <p className="text-slate-500">Desglose detallado del indicador</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-6 h-6 text-slate-500" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          
          {/* Valor Principal con color dinámico */}
          <div className={`flex items-center gap-4 bg-${color}-50 p-4 rounded-xl border border-${color}-100`}>
            <div className={`text-4xl font-black text-${color}-600`}>{score}%</div>
            <div className={`text-sm text-${color}-800 font-medium`}>Puntaje Global <br/> del Indicador</div>
          </div>

          {/* === EL RENDERIZADOR INTELIGENTE === */}
          {details?.type === 'subcomponents' && <SubComponentsView data={details.data} />}
          {details?.type === 'interpolation' && <InterpolationView data={details.data} />}
          {details?.type === 'hybrid' && <HybridView data={details.data} />}
          {/* Nueva línea para la vista de fuentes e imágenes */}
          {details?.type === 'sources-image' && <SourcesImageView data={details.data} />}

          {/* Visor de PDFs (Solo se muestra si hay fuentes PDF definidas) */}
          {details?.sources && details.sources.length > 0 && <PdfViewer sources={details.sources} />}

          {(!details || !details.type) && (
            <p className="text-center text-slate-400 italic">Los detalles metodológicos para este año están en construcción.</p>
          )}

        </div>
      </div>
    </div>
  );
}