import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Landmark, Wifi, Briefcase, CreditCard, Activity, CalendarDays, Layers } from 'lucide-react';
import { IdeBreakdown } from './components/IdeBreakdown';
import { allYearsData, availableYears } from './data';
import { DetailModal } from './components/DetailModal';

function App() {
  const [selectedYear, setSelectedYear] = useState(2023);
  const [selectedDimension, setSelectedDimension] = useState(null);
  const [showTotalModal, setShowTotalModal] = useState(false); // 👈 NUEVO

  const currentData = allYearsData[selectedYear];

  const calculatedScore = currentData.dimensions.reduce(
    (acc, dim) => acc + (dim.score * (dim.weight / 100)),
    0
  );

  const icons = {
    GOV: <Landmark className="w-8 h-8 text-blue-500" />,
    ACC: <Wifi className="w-8 h-8 text-emerald-500" />,
    ECO: <Briefcase className="w-8 h-8 text-amber-500" />,
    PAY: <CreditCard className="w-8 h-8 text-purple-500" />
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto animate-in fade-in duration-500">

      {/* --- HEADER --- */}
      <header className="mb-10 flex flex-col md:flex-row md:justify-between md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-bold text-slate-800 tracking-tight">Dashboard IDE-EC</h1>
          <p className="text-slate-500 mt-2 text-lg">Índice de Digitalización de Ecuador</p>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-slate-500 flex items-center gap-2 uppercase tracking-wider">
            <CalendarDays className="w-4 h-4" /> Seleccionar Año
          </span>
          <div className="flex flex-wrap gap-2">
            {availableYears.map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`px-5 py-2 rounded-xl font-medium transition-all duration-200 ${
                  selectedYear === year
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-105'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-indigo-300'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* ========================= */}
      {/* 🔵 NUEVA TARJETA TOTAL */}
      {/* ========================= */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 text-white rounded-2xl shadow-lg p-8 mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-medium opacity-90">IDE-EC TOTAL</h2>
          <span className="text-5xl font-bold">40%</span>
        </div>

        <button
          onClick={() => setShowTotalModal(true)}
          className="bg-white/20 hover:bg-white/30 transition px-4 py-2 rounded-xl text-sm font-semibold"
        >
          Más detalles
        </button>
      </div>

      {/* --- TARJETA PRINCIPAL ORIGINAL --- */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-8 flex items-center gap-6 transition-all hover:shadow-md hover:border-indigo-200">
        <div className="p-4 bg-indigo-50 rounded-2xl">
          <Activity className="w-12 h-12 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-xl font-medium text-slate-500">
            Nivel de Digitalización Estimado ({selectedYear})
          </h2>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-5xl font-bold text-slate-800">
              {calculatedScore.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>

      <IdeBreakdown data={currentData} />

      {/* RESTO DE TU CÓDIGO NO SE MODIFICA */}
      {/* --- CONTENEDOR DIMENSIONES --- */}
      <div className="bg-slate-50/50 rounded-[2rem] border border-slate-200 p-6 sm:p-8 mb-8 shadow-inner">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <div className="p-2 bg-white rounded-lg border border-slate-200 shadow-sm">
              <Layers className="w-6 h-6 text-indigo-600" />
            </div>
            Dimensiones del Índice
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentData.dimensions.map((dim) => (
            <div
              key={dim.id}
              onClick={() => setSelectedDimension(dim)}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-lg hover:border-indigo-300 hover:-translate-y-1 transition-all cursor-pointer group flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-slate-50 rounded-xl">
                  {icons[dim.id]}
                </div>
                <span className="text-xs font-bold bg-slate-100 px-3 py-1.5 rounded-lg text-slate-600 border border-slate-200">
                  Peso: {dim.weight}%
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1">{dim.name}</h3>
              <p className="text-sm text-slate-500 mb-4">{dim.description}</p>
              <div className="pt-4 border-t border-slate-100 flex justify-between items-end mt-auto">
                <span className="text-3xl font-black text-slate-700">{dim.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- MODAL NUEVO TOTAL --- */}
      {showTotalModal && (
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
    
    <div className="bg-white rounded-xl p-6 md:p-8 max-w-3xl w-full shadow-2xl relative">

      {/* BOTÓN CERRAR */}
      <button
        onClick={() => setShowTotalModal(false)}
        className="absolute top-3 right-4 text-slate-400 hover:text-red-500 text-xl font-bold transition"
      >
        ✕
      </button>

      {/* ===== HISTÓRICO ===== */}
      <div className="text-center mb-6">
        <h3 className="text-lg font-bold text-indigo-600 mb-4">
          Histórico IDE-EC
        </h3>

        <div className="flex flex-wrap justify-center gap-2">
          {[
            { year: "2020", value: "45.32%" },
            { year: "2021", value: "52.18%" },
            { year: "2022", value: "60.47%" },
            { year: "2023", value: "67.90%" },
            { year: "2024", value: "71.22%" },
            { year: "2025", value: "75.40%" },
          ].map((item) => (
            <div
              key={item.year}
              className="px-3 py-2 rounded-lg text-white text-sm font-semibold shadow"
              style={{
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)"
              }}
            >
              <span className="opacity-80">{item.year}</span>
              <div className="text-base">{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== CÁLCULO ===== */}
      <div className="text-center">

        <h3 className="text-lg font-bold text-purple-600 mb-4">
          Promedio General
        </h3>

        {/* Fórmula */}
        <div className="mb-6">

          <div className="inline-block text-base font-semibold">

            <div className="text-indigo-600 tracking-wide">
              IDE2020 + IDE2021 + IDE2022 + IDE2023 + IDE2024 + IDE2025
            </div>

            <div className="border-t-2 border-purple-400 my-1"></div>

            <div className="text-orange-500 font-bold">6</div>

          </div>

        </div>

        {/* Sustitución */}
        <div className="mb-6">

          <div className="inline-block text-base font-semibold">

            <div className="text-emerald-600">
              45.32 + 52.18 + 60.47 + 67.90 + 71.22 + 75.40
            </div>

            <div className="border-t-2 border-purple-400 my-1"></div>

            <div className="text-orange-500 font-bold">6</div>

          </div>

        </div>

        {/* Resultado */}
        <div className="inline-block bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-3 rounded-xl shadow-md">
          <span className="text-xs opacity-80 block">Resultado Final</span>
          <span className="text-xl font-bold">62.75%</span>
        </div>

      </div>

    </div>
  </div>
)}

      {selectedDimension && (
        <DetailModal
          data={selectedDimension}
          onClose={() => setSelectedDimension(null)}
        />
      )}

    </div>
  );
}

export default App;