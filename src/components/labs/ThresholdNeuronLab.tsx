'use client';

import { useState } from 'react';
import { mcCullochPittsNeuron } from '@/lib/science/neuroscience';

interface Props { locale: string; }

const PRESETS = {
  AND: { w1: 1, w2: 1, threshold: 2 },
  OR: { w1: 1, w2: 1, threshold: 1 },
  NOT: { w1: -1, w2: 0, threshold: 0 },
  XOR_attempt: { w1: 1, w2: 1, threshold: 1 }, // Will show limitation
};

export default function ThresholdNeuronLab({ locale }: Props) {
  const isEn = locale === 'en';
  const [w1, setW1] = useState(1);
  const [w2, setW2] = useState(1);
  const [threshold, setThreshold] = useState(2);
  const [preset, setPreset] = useState<string | null>('AND');

  const inputs = [[0, 0], [0, 1], [1, 0], [1, 1]];

  return (
    <div className="space-y-6">
      {/* Presets */}
      <div>
        <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--color-text-secondary)' }}>
          {isEn ? 'Logic Gate Presets' : 'Mantık Kapısı Hazır Ayarları'}
        </h3>
        <div className="flex flex-wrap gap-2">
          {Object.entries(PRESETS).map(([name, cfg]) => (
            <button key={name}
              onClick={() => { setW1(cfg.w1); setW2(cfg.w2); setThreshold(cfg.threshold); setPreset(name); }}
              className="px-3 py-1.5 rounded border text-sm font-mono"
              style={{
                background: preset === name ? 'var(--color-accent-teal)' : 'var(--color-surface)',
                borderColor: preset === name ? 'var(--color-accent-teal)' : 'var(--color-border)',
                color: preset === name ? '#fff' : 'var(--color-text-secondary)',
              }}>
              {name.replace('_attempt', ' (attempt)')}
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="p-5 rounded-lg border space-y-4" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        {[
          { label: `w₁: ${w1.toFixed(1)}`, value: w1, setter: setW1 },
          { label: `w₂: ${w2.toFixed(1)}`, value: w2, setter: setW2 },
          { label: `θ (${isEn ? 'threshold' : 'eşik'}): ${threshold.toFixed(1)}`, value: threshold, setter: setThreshold },
        ].map(({ label, value, setter }) => (
          <div key={label}>
            <label className="block text-sm font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>{label}</label>
            <input type="range" min="-3" max="3" step="0.5" value={value}
              onChange={e => { setter(parseFloat(e.target.value)); setPreset(null); }}
              className="w-full" style={{ accentColor: 'var(--color-accent-teal)' }}
            />
          </div>
        ))}
      </div>

      {/* Truth table */}
      <div className="p-5 rounded-lg border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-secondary)' }}>
          {isEn ? 'Truth Table' : 'Doğruluk Tablosu'}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-mono">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <th className="text-left pb-2 pr-4" style={{ color: 'var(--color-text-secondary)' }}>x₁</th>
                <th className="text-left pb-2 pr-4" style={{ color: 'var(--color-text-secondary)' }}>x₂</th>
                <th className="text-left pb-2 pr-4" style={{ color: 'var(--color-text-secondary)' }}>Σ wᵢxᵢ</th>
                <th className="text-left pb-2" style={{ color: 'var(--color-text-secondary)' }}>y</th>
              </tr>
            </thead>
            <tbody>
              {inputs.map(([x1, x2]) => {
                const weightedSum = w1 * x1 + w2 * x2;
                const output = mcCullochPittsNeuron([x1, x2], [w1, w2], threshold);
                return (
                  <tr key={`${x1}${x2}`} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td className="py-2 pr-4">{x1}</td>
                    <td className="py-2 pr-4">{x2}</td>
                    <td className="py-2 pr-4">{weightedSum.toFixed(1)}</td>
                    <td className="py-2" style={{ color: output === 1 ? '#16a34a' : 'var(--color-text-secondary)', fontWeight: output === 1 ? 'bold' : 'normal' }}>
                      {output === 1 ? (isEn ? '1 (FIRES)' : '1 (ATEŞLENİYOR)') : '0'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* XOR note */}
      {preset === 'XOR_attempt' && (
        <div className="p-4 rounded border text-sm" style={{ borderColor: 'var(--color-accent-bronze)', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: 'var(--color-accent-bronze)' }}>XOR Limitation:</strong>{' '}
          {isEn
            ? 'XOR cannot be computed by a single McCulloch-Pitts neuron because it is not linearly separable. At least two layers (a hidden layer) are required.'
            : 'XOR, tek bir McCulloch-Pitts nöronu tarafından hesaplanamaz çünkü doğrusal olarak ayrılamaz. En az iki katman (gizli katman) gereklidir.'}
        </div>
      )}
    </div>
  );
}
