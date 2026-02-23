import React, { useState } from 'react';
import { FileText, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

export function PdfViewer({ sources }) {
    const [activePdfSource, setActivePdfSource] = useState(null);
    const baseUrl = import.meta.env.BASE_URL;

    if (!sources || sources.length === 0) return null;

    return (
        <div className="border-t border-slate-200 pt-6">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4" /> Fuentes Oficiales y Evidencia
            </h3>

            <div className="space-y-3">
                {sources.map((source, idx) => {
                    const isActive = activePdfSource === source;
                    return (
                        <div key={idx} className={`bg-slate-50 rounded-xl overflow-hidden border transition-all ${isActive ? 'border-indigo-400 shadow-md' : 'border-slate-200'}`}>
                            <div className="p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                                <div className="flex items-center gap-3 flex-1">
                                    <div className={`p-2 rounded-lg ${isActive ? 'bg-indigo-100 text-indigo-600' : 'bg-red-100 text-red-500'}`}>
                                        <FileText className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className={`font-medium ${isActive ? 'text-indigo-800' : 'text-slate-700'}`}>{source.title}</p>
                                        <p className="text-xs text-slate-500">Página recomendada: {source.page}</p>
                                    </div>
                                </div>

                                <div className="flex gap-2 w-full sm:w-auto">
                                    <button
                                        onClick={() => setActivePdfSource(isActive ? null : source)}
                                        className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${isActive ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'}`}
                                    >
                                        {isActive ? (<>Cerrar Visor <ChevronUp className="w-4 h-4" /></>) : (<>Ver Documento <ChevronDown className="w-4 h-4" /></>)}
                                    </button>
                                    <a
                                        href={`${baseUrl}${source.fileName}`}
                                        download target="_blank" rel="noopener noreferrer"
                                        className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
                                    >
                                        Descargar <ExternalLink className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>

                            {isActive && (
                                <div className="h-[500px] w-full border-t border-indigo-100 bg-slate-100 animate-in slide-in-from-top-2 relative">
                                    <iframe
                                        src={`${baseUrl}${source.fileName}#page=${source.page}`}
                                        className="w-full h-full relative z-10"
                                        title="Visor PDF"
                                    />
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}