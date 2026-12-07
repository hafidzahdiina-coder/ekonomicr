import React from 'react';
import { GraphSpec } from '../data/questions';

export const MathGraph: React.FC<{ spec: GraphSpec }> = ({ spec }) => {
  if (spec.kind === 'inequality_xi14') {
    const W = 460;
    const H = 165;
    return (
      <div className="bg-white border-2 border-sky-200 rounded-2xl p-4 inline-block w-full max-w-lg">
        <div className="text-xs font-bold text-slate-800 text-center">
          Perbandingan Kepemilikan Kekayaan Global
        </div>
        <div className="text-[11px] text-slate-500 text-center mb-2">
          (ilustrasi berdasarkan pola data World Inequality Report)
        </div>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto"
          role="img"
          aria-label="Grafik Proporsi Kepemilikan Kekayaan Global"
        >
          {/* Axes */}
          <line x1="150" y1="16" x2="150" y2="122" stroke="#334155" strokeWidth="1.5" />
          <line x1="150" y1="122" x2="430" y2="122" stroke="#334155" strokeWidth="1.5" />

          {/* Grid & X ticks */}
          {[0, 10, 20, 30, 40, 50].map((val) => {
            const x = 150 + (val / 50) * 260;
            return (
              <g key={val}>
                <line x1={x} y1="16" x2={x} y2="122" stroke="#E2E8F0" strokeWidth="1" />
                <line x1={x} y1="122" x2={x} y2="127" stroke="#334155" strokeWidth="1.5" />
                <text
                  x={x}
                  y="140"
                  textAnchor="middle"
                  fontSize="11"
                  fill="#475569"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Bar 1: 1% orang terkaya = 45% */}
          <text x="142" y="45" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#1E293B">
            1% orang terkaya
          </text>
          <rect x="150" y="25" width={(45 / 50) * 260} height="32" rx="4" fill="#9333EA" />
          <text
            x={150 + (45 / 50) * 260 + 6}
            y="45"
            fontSize="12"
            fontWeight="700"
            fill="#1E293B"
            fontFamily="JetBrains Mono, monospace"
          >
            45%
          </text>

          {/* Bar 2: 50% penduduk berpendapatan terendah = 8% */}
          <text x="142" y="90" textAnchor="end" fontSize="11" fontWeight="600" fill="#1E293B">
            50% penduduk
          </text>
          <text x="142" y="103" textAnchor="end" fontSize="11" fontWeight="600" fill="#1E293B">
            berpendapatan terendah
          </text>
          <rect x="150" y="74" width={(8 / 50) * 260} height="32" rx="4" fill="#16A34A" />
          <text
            x={150 + (8 / 50) * 260 + 6}
            y="94"
            fontSize="12"
            fontWeight="700"
            fill="#1E293B"
            fontFamily="JetBrains Mono, monospace"
          >
            8%
          </text>

          <text x="290" y="158" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
            Persentase dari total kekayaan global (%)
          </text>
        </svg>
      </div>
    );
  }

  return null;
};
