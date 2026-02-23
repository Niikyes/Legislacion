import React, { useState } from 'react';
import { Globe, Signal, Users, Target, Info } from 'lucide-react';

export function SubComponentsView({ data }) {
    const [activeTooltip, setActiveTooltip] = useState(null);

    const subIcons = {
        OSI: <Globe className="w-6 h-6" />, TII: <Signal className="w-6 h-6" />, HCI: <Users className="w-6 h-6" />, default: <Target className="w-6 h-6" />
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.map((sub, idx) => {
                const IconToRender = subIcons[sub.label] || subIcons.default;
                return (
                    <div key={idx} className="relative group bg-white p-5 rounded-2xl border border-slate-200 hover:border-indigo-400 hover:shadow-lg transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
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
                                        <p className="font-semibold mb-1 text-indigo-200">{sub.name}</p>
                                        <p className="leading-relaxed">{sub.desc}</p>
                                        <div className="absolute -bottom-1 right-2 w-2 h-2 bg-slate-800 rotate-45"></div>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="text-3xl font-black text-slate-800">{sub.value}</div>
                        <div className="text-sm text-slate-500 mt-1 font-medium">{sub.name}</div>
                    </div>
                );
            })}
        </div>
    );
}