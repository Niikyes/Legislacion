import React from 'react';
import { Database, Link, FileSpreadsheet, Download, ExternalLink } from 'lucide-react';

export function SourcesImageView({ data }) {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <div className="space-y-10">
         {/* --- SECCIÓN 2: CONTENIDO INTERCALADO --- */}
      {(data.content || data.contentImages) && (
        <div className="border-t border-slate-200 pt-8">
          <h3 className="text-lg font-bold text-slate-800 uppercase tracking-wider mb-6 text-center">
            {data.contentTitle || "Desglose y Cálculos"}
          </h3>
          
          <div className="flex flex-col items-center space-y-6 w-full">
            
            {data.content && data.content.map((block, index) => {
              if (block.type === 'image') {
                return (
                  <div key={index} className="w-full flex justify-center bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                    <img src={`${baseUrl}${block.src}`} alt={block.alt} className="max-w-full h-auto object-contain" />
                  </div>
                );
              }
              if (block.type === 'subtitle') {
                return (
                  <div key={index} className="w-full text-left mt-2">
                    <h4 className="text-xl font-bold text-slate-800 border-l-4 border-purple-500 pl-3">{block.text}</h4>
                  </div>
                );
              }
              if (block.type === 'list') {
                return (
                  <div key={index} className="w-full bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-left">
                    <ul className="list-disc list-inside space-y-3 text-slate-700 font-medium text-lg">
                      {block.items.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </div>
                );
              }
              return null;
            })}

            {/* Retrocompatibilidad */}
            {data.contentImages && !data.content && data.contentImages.map((img, index) => (
              <div key={index} className="w-full flex justify-center bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <img src={`${baseUrl}${img.src}`} alt={img.alt} className="max-w-full h-auto object-contain" />
              </div>
            ))}
            
          </div>
        </div>
      )}
      
      {/* --- SECCIÓN 1: ENCABEZADO Y FUENTES --- */}
      <div>
        <h3 className="text-2xl font-black text-slate-800 mb-2">
          {data.mainTitle}
        </h3>
        <p className="text-slate-600 font-medium mb-6">
          {data.sourceIntro}
        </p>

        {/* Ajustado a 2 columnas para que 4 fuentes queden como un cuadrado perfecto */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.sourcesList.map((source, idx) => {
            if (source.type === 'link') {
              return (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-400 transition-all flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                      <Database className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-slate-700 text-sm leading-tight break-all">{source.title}</h4>
                  </div>
                  <p className="text-xs text-slate-500 mb-4 flex-grow">{source.desc}</p>
                  <a 
                    href={source.url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2 bg-blue-50 text-blue-700 rounded-xl text-sm font-bold hover:bg-blue-100 transition-colors"
                  >
                    <Link className="w-4 h-4" /> Ir al sitio <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                </div>
              );
            }
            if (source.type === 'excel') {
              return (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-green-400 transition-all flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-green-50 text-green-600 rounded-lg shrink-0">
                      <FileSpreadsheet className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-slate-700 text-sm leading-tight break-all">{source.title}</h4>
                  </div>
                  <p className="text-xs text-slate-500 mb-4 flex-grow">{source.desc}</p>
                  <a 
                    href={`${baseUrl}${source.fileName}`} download
                    className="flex items-center justify-center gap-2 w-full py-2 bg-green-600 text-white rounded-xl text-sm font-bold hover:bg-green-700 transition-colors shadow-sm shadow-green-200"
                  >
                    <Download className="w-4 h-4" /> Descargar
                  </a>
                </div>
              );
            }
            return null;
          })}
        </div>
      </div>
    </div>
  );
}