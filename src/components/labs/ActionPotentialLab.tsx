'use client';

import { useState, useCallback } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { generateActionPotentialTrace } from '@/lib/science/neuroscience';

interface Props { locale: string; }

export default function ActionPotentialLab({ locale }: Props) {
  const isEn = locale === 'en';
  const [stimulusAmplitude, setStimulusAmplitude] = useState(1.0);
  const [triggered, setTriggered] = useState(false);
  const [trace, setTrace] = useState(() => generateActionPotentialTrace(5, 0));

  const applyStimulus = useCallback(() => {
    setTriggered(true);
    setTrace(generateActionPotentialTrace(5, stimulusAmplitude));
  }, [stimulusAmplitude]);

  const reset = useCallback(() => {
    setTriggered(false);
    setTrace(generateActionPotentialTrace(5, 0));
  }, []);

  const lastPoint = trace[trace.length - 1];
  const currentPhase = lastPoint?.phase ?? 'resting';
  const hasAP = stimulusAmplitude >= 0.5 && triggered;

  // Find peak values for channel status display
  const relevantPoint = triggered
    ? trace.find(p => p.time === 5.5) ?? trace[0]
    : trace[0];

  const phaseLabels: Record<string, { tr: string; en: string; color: string }> = {
    resting: { tr: 'Dinlenim', en: 'Resting', color: '#6b7280' },
    depolarization: { tr: 'Depolarizasyon', en: 'Depolarization', color: '#ef4444' },
    peak: { tr: 'Tepe', en: 'Peak', color: '#dc2626' },
    repolarization: { tr: 'Repolarizasyon', en: 'Repolarization', color: '#f97316' },
    hyperpolarization: { tr: 'Hiperpolarizasyon', en: 'Hyperpolarization', color: '#3b82f6' },
    recovery: { tr: 'İyileşme', en: 'Recovery', color: '#22c55e' },
  };

  return (
    <div className="space-y-6">
      {/* Disclaimer */}
      <div className="p-3 rounded border text-sm font-mono" style={{ background: 'var(--color-bg)', borderColor: 'var(--color-accent-bronze)', color: 'var(--color-accent-bronze)' }}>
        ⚠ {isEn ? 'ILLUSTRATIVE MODEL — Not a numerical Hodgkin–Huxley simulation.' : 'İLLÜSTRATİF MODEL — Sayısal Hodgkin–Huxley simülasyonu değildir.'}
      </div>

      {/* Controls */}
      <div className="p-5 rounded-lg border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
            {isEn ? 'Stimulus Intensity' : 'Uyarı Yoğunluğu'}: {stimulusAmplitude.toFixed(2)}
          </label>
          <input
            type="range" min="0" max="1.5" step="0.01" value={stimulusAmplitude}
            onChange={e => setStimulusAmplitude(parseFloat(e.target.value))}
            className="w-full" style={{ accentColor: 'var(--color-accent-teal)' }}
          />
          <div className="flex justify-between text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
            <span>0 ({isEn ? 'no stimulus' : 'uyarı yok'})</span>
            <span>0.5 ({isEn ? 'threshold' : 'eşik'})</span>
            <span>1.5 ({isEn ? 'strong' : 'güçlü'})</span>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={applyStimulus}
            className="px-4 py-2 rounded font-semibold text-sm transition-opacity hover:opacity-90"
            style={{ background: 'var(--color-accent-teal)', color: '#fff' }}
          >
            {isEn ? 'Apply Stimulus' : 'Uyarı Uygula'}
          </button>
          <button
            onClick={reset}
            className="px-4 py-2 rounded border text-sm"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}
          >
            {isEn ? 'Reset' : 'Sıfırla'}
          </button>
        </div>
        {triggered && !hasAP && (
          <p className="mt-3 text-sm" style={{ color: 'var(--color-accent-bronze)' }}>
            {isEn ? 'Sub-threshold: no action potential fires.' : 'Eşik altı: aksiyon potansiyeli oluşmuyor.'}
          </p>
        )}
      </div>

      {/* Chart */}
      <div className="p-5 rounded-lg border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-secondary)' }}>
          {isEn ? 'Membrane Potential (mV) over time (ms)' : 'Zar Potansiyeli (mV) zaman boyunca (ms)'}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trace} margin={{ top: 10, right: 20, left: 10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="time" label={{ value: 'ms', position: 'insideBottom', offset: -5, style: { fill: 'var(--color-text-secondary)' } }} tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }} />
            <YAxis domain={[-90, 50]} label={{ value: 'mV', angle: -90, position: 'insideLeft', offset: 10, style: { fill: 'var(--color-text-secondary)' } }} tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }} />
            <Tooltip
              formatter={(v) => [Number(v).toFixed(1) + ' mV', isEn ? 'Membrane potential' : 'Zar potansiyeli']}
              contentStyle={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
            />
            {/* Reference lines */}
            <ReferenceLine y={-70} stroke="#6b7280" strokeDasharray="4 4" label={{ value: 'Rest (-70)', position: 'right', style: { fill: '#6b7280', fontSize: 10 } }} />
            <ReferenceLine y={-55} stroke="var(--color-accent-bronze)" strokeDasharray="4 4" label={{ value: 'Threshold (-55)', position: 'right', style: { fill: 'var(--color-accent-bronze)', fontSize: 10 } }} />
            <Line type="monotone" dataKey="voltage" stroke="var(--color-accent-teal)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Ion channel indicators */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { key: 'na', label: isEn ? 'Na⁺ Channels' : 'Na⁺ Kanalları', isOpen: triggered && hasAP },
          { key: 'k', label: isEn ? 'K⁺ Channels' : 'K⁺ Kanalları', isOpen: false },
        ].map(ch => (
          <div key={ch.key} className="p-4 rounded-lg border text-center" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
            <div className="text-sm font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>{ch.label}</div>
            <div className="text-lg font-bold" style={{ color: ch.isOpen ? '#16a34a' : '#dc2626' }}>
              {ch.isOpen ? (isEn ? 'Activated' : 'Aktive') : (isEn ? 'Closed/Resting' : 'Kapalı/Dinlenim')}
            </div>
            <div className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
              {isEn ? '(Simplified indicator)' : '(Basitleştirilmiş gösterge)'}
            </div>
          </div>
        ))}
      </div>

      {/* Phase guide */}
      <div className="p-5 rounded-lg border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--color-text-secondary)' }}>
          {isEn ? 'Phase Guide' : 'Faz Rehberi'}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {Object.entries(phaseLabels).map(([key, val]) => (
            <div key={key} className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 rounded-full" style={{ background: val.color }} />
              <span style={{ color: 'var(--color-text-secondary)' }}>{isEn ? val.en : val.tr}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
