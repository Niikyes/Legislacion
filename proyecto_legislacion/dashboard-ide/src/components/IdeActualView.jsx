import React from "react";

const IdeActualView = ({ historicalData }) => {
  const previousYears = Object.keys(historicalData)
    .filter((year) => year !== "Actual")
    .sort((a, b) => b - a);

  return (
    <div className="space-y-10">

      {/* CARD PRINCIPAL */}
      <div className="bg-white rounded-3xl shadow-md border border-slate-200 p-10 flex items-center gap-8">
        <div className="bg-indigo-100 p-6 rounded-2xl">
          <span className="text-indigo-600 text-3xl">📊</span>
        </div>

        <div>
          <h2 className="text-slate-600 text-lg font-medium">
            Nivel de Digitalización Estimado (Actual)
          </h2>

          <div className="flex items-center gap-4 mt-2">
            <span className="text-5xl font-bold text-slate-800">
              0.00%
            </span>

            <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-medium">
              Datos pendientes
            </span>
          </div>
        </div>
      </div>

      {/* FÓRMULA BONITA */}
      <div className="bg-slate-50 rounded-3xl p-10 border border-slate-200 shadow-sm">
        <h3 className="text-xl font-semibold text-slate-700 mb-6">
          Fórmula de Cálculo IDE-EC
        </h3>

        <div className="bg-white rounded-2xl p-6 text-center text-xl font-mono shadow-inner border border-slate-200">

          <span className="text-indigo-600 font-semibold">IDE-EC</span>
          <span className="text-slate-500"> = </span>

          <span className="text-emerald-600">(Infraestructura × 0.25)</span>
          <span className="text-slate-500"> + </span>

          <span className="text-blue-600">(Capital Humano × 0.25)</span>
          <span className="text-slate-500"> + </span>

          <span className="text-purple-600">(Uso Digital × 0.25)</span>
          <span className="text-slate-500"> + </span>

          <span className="text-rose-600">(Innovación × 0.25)</span>

        </div>
      </div>

      {/* RESUMEN HISTÓRICO */}
      <div className="bg-white rounded-3xl shadow-md border border-slate-200 p-10">
        <h3 className="text-xl font-semibold text-slate-700 mb-6">
          Evolución IDE-EC Años Anteriores
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {previousYears.map((year) => (
            <div
              key={year}
              className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-200"
            >
              <p className="text-slate-500 text-sm">{year}</p>
              <p className="text-2xl font-bold text-slate-800">
                {historicalData[year]?.ide || "0.00"}%
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default IdeActualView;