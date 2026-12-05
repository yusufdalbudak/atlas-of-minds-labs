'use client';

import { useState, useCallback, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, ReferenceDot } from 'recharts';
import { selfInformation } from '@/lib/science/information-theory';

interface Props {
  locale: string;
}

const PRESETS = [
  { labelTr: 'Kesin olay (P=1)', labelEn: 'Certain event (P=1)', value: 1.0 },
  { labelTr: 'Adil yazı-tura (P=1/2)', labelEn: 'Fair coin flip (P=1/2)', value: 0.5 },
  { labelTr: 'Zar atışı (P=1/6)', labelEn: 'Die roll (P=1/6)', value: 1 / 6 },
  { labelTr: 'Nadir olay (P=1/100)', labelEn: 'Rare event (P=1/100)', value: 0.01 },
];

const REFERENCE_VALUES = [
  { p: 1.0, expected: 0, label: 'P=1' },
  { p: 0.5, expected: 1, label: 'P=1/2' },
  { p: 0.25, expected: 2, label: 'P=1/4' },
  { p: 0.125, expected: 3, label: 'P=1/8' },
  { p: 0.01, expected: 6.643856, label: 'P=1/100' },
];

function generateCurveData() {
  const data = [];
  // Generate points from P=0.01 to P=1.0
  for (let i = 1; i <= 100; i++) {
    const p = i / 100;
    data.push({ p: parseFloat(p.toFixed(2)), bits: parseFloat(selfInformation(p).toFixed(4)) });
  }
  return data;
}

export default function SelfInformationLab({ locale }: Props) {
  const [probability, setProbability] = useState(0.5);
  const curveData = generateCurveData();
  const currentBits = selfInformation(probability);

  const isEn = locale === 'en';

  const handleSliderChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setProbability(val);
  }, []);

  return (
    <div className="space-y-6">
      {/* Main control */}
      <div className="p-6 rounded-lg border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
            {isEn ? 'Event Probability P(x)' : 'Olay Olasılığı P(x)'}
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="0.01"
              max="1"
              step="0.001"
              value={probability}
              onChange={handleSliderChange}
              className="flex-1 h-2 rounded-lg appearance-none cursor-pointer"
              style={{ accentColor: 'var(--color-accent-teal)' }}
            />
            <input
              type="number"
              min="0.0001"
              max="1"
              step="0.0001"
              value={probability}
              onChange={(e) => {
                const v = parseFloat(e.target.value);
                if (v > 0 && v <= 1) setProbability(v);
              }}
              className="w-24 px-2 py-1 rounded border font-mono text-sm"
              style={{ background: 'var(--color-bg)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
            />
          </div>
        </div>

        {/* Result display */}
        <div className="p-4 rounded-lg text-center" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
          <div className="text-sm mb-1" style={{ color: 'var(--color-text-secondary)' }}>
            I(x) = −log₂({probability.toFixed(4)}) =
          </div>
          <div className="text-4xl font-bold font-mono" style={{ color: 'var(--color-accent-teal)' }}>
            {currentBits === Infinity ? '∞' : currentBits.toFixed(6)}
          </div>
          <div className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>bits</div>
        </div>
      </div>

      {/* Preset buttons */}
      <div>
        <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--color-text-secondary)' }}>
          {isEn ? 'Preset Probabilities' : 'Hazır Olasılıklar'}
        </h3>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.value}
              onClick={() => setProbability(preset.value)}
              className="px-3 py-1.5 rounded border text-sm transition-all"
              style={{
                borderColor: Math.abs(probability - preset.value) < 0.0001 ? 'var(--color-accent-teal)' : 'var(--color-border)',
                background: Math.abs(probability - preset.value) < 0.0001 ? 'var(--color-accent-teal)' : 'var(--color-surface)',
                color: Math.abs(probability - preset.value) < 0.0001 ? '#fff' : 'var(--color-text-secondary)',
              }}
            >
              {isEn ? preset.labelEn : preset.labelTr}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="p-5 rounded-lg border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-secondary)' }}>
          {isEn ? 'Self-Information Curve I(x) = −log₂ P(x)' : 'Öz-Bilgi Eğrisi I(x) = −log₂ P(x)'}
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={curveData} margin={{ top: 10, right: 20, left: 10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis
              dataKey="p"
              label={{ value: 'P(x)', position: 'insideBottom', offset: -5, style: { fill: 'var(--color-text-secondary)' } }}
              tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }}
            />
            <YAxis
              label={{ value: 'bits', angle: -90, position: 'insideLeft', offset: 10, style: { fill: 'var(--color-text-secondary)' } }}
              tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }}
            />
            <Tooltip
              formatter={(value) => [Number(value).toFixed(4) + " bits", "I(x)"]}
              labelFormatter={(label) => `P(x) = ${label}`}
              contentStyle={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)' }}
            />
            <Line type="monotone" dataKey="bits" stroke="var(--color-accent-teal)" strokeWidth={2} dot={false} />
            <ReferenceDot
              x={parseFloat(probability.toFixed(2))}
              y={parseFloat(currentBits.toFixed(4))}
              r={5}
              fill="var(--color-accent-bronze)"
              stroke="none"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Reference table */}
      <div className="p-5 rounded-lg border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-secondary)' }}>
          {isEn ? 'Reference Value Validation' : 'Referans Değer Doğrulaması'}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-mono">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <th className="text-left pb-2 pr-4" style={{ color: 'var(--color-text-secondary)' }}>P(x)</th>
                <th className="text-left pb-2 pr-4" style={{ color: 'var(--color-text-secondary)' }}>{isEn ? 'Expected (bits)' : 'Beklenen (bit)'}</th>
                <th className="text-left pb-2 pr-4" style={{ color: 'var(--color-text-secondary)' }}>{isEn ? 'Computed (bits)' : 'Hesaplanan (bit)'}</th>
                <th className="text-left pb-2" style={{ color: 'var(--color-text-secondary)' }}>{isEn ? 'Valid' : 'Geçerli'}</th>
              </tr>
            </thead>
            <tbody>
              {REFERENCE_VALUES.map((ref) => {
                const computed = selfInformation(ref.p);
                const isValid = Math.abs(computed - ref.expected) < 0.001;
                return (
                  <tr key={ref.p} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td className="py-1.5 pr-4">{ref.label}</td>
                    <td className="py-1.5 pr-4">{ref.expected === 0 ? '0' : ref.expected.toFixed(6)}</td>
                    <td className="py-1.5 pr-4">{computed.toFixed(6)}</td>
                    <td className="py-1.5" style={{ color: isValid ? '#16a34a' : '#dc2626' }}>
                      {isValid ? '✓' : '✗'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs mt-3" style={{ color: 'var(--color-text-secondary)' }}>
          {isEn ? 'Convention: I(x) is undefined at P=0 (infinite information for impossible events).' : 'Kural: P=0 için I(x) tanımsızdır (imkânsız olaylar için sonsuz bilgi).'}
        </p>
      </div>
    </div>
  );
}
