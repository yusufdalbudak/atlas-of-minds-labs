'use client';

import { useState, useCallback } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { hebbianWeightUpdate, ojaWeightUpdate } from '@/lib/science/neuroscience';

interface Props { locale: string; }

interface WeightStep { step: number; hebbianW: number; ojaW: number; }

export default function HebbianLearningLab({ locale }: Props) {
  const isEn = locale === 'en';
  const [presynaptic, setPresynaptic] = useState(0.8);
  const [postsynaptic, setPostsynaptic] = useState(0.7);
  const [learningRate, setLearningRate] = useState(0.01);
  const [initialWeight, setInitialWeight] = useState(0.1);
  const [hebbianWeight, setHebbianWeight] = useState(0.1);
  const [ojaWeight, setOjaWeight] = useState(0.1);
  const [history, setHistory] = useState<WeightStep[]>([{ step: 0, hebbianW: 0.1, ojaW: 0.1 }]);
  const [useOja, setUseOja] = useState(false);

  const hebbianWarning = Math.abs(hebbianWeight) > 10;

  const applyStep = useCallback(() => {
    const newHebbian = hebbianWeightUpdate(hebbianWeight, presynaptic, postsynaptic, learningRate);
    const newOja = ojaWeightUpdate(ojaWeight, presynaptic, postsynaptic, learningRate);
    setHebbianWeight(newHebbian);
    setOjaWeight(newOja);
    setHistory(prev => [...prev, { step: prev.length, hebbianW: newHebbian, ojaW: newOja }]);
  }, [hebbianWeight, ojaWeight, presynaptic, postsynaptic, learningRate]);

  const resetWeights = useCallback(() => {
    setHebbianWeight(initialWeight);
    setOjaWeight(initialWeight);
    setHistory([{ step: 0, hebbianW: initialWeight, ojaW: initialWeight }]);
  }, [initialWeight]);

  return (
    <div className="space-y-6">
      {/* Params */}
      <div className="p-5 rounded-lg border space-y-4" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        {[
          { label: isEn ? `Presynaptic Activity x: ${presynaptic.toFixed(2)}` : `Presinaptik Aktivite x: ${presynaptic.toFixed(2)}`, value: presynaptic, min: 0, max: 1, step: 0.01, setter: setPresynaptic },
          { label: isEn ? `Postsynaptic Activity y: ${postsynaptic.toFixed(2)}` : `Postsinaptik Aktivite y: ${postsynaptic.toFixed(2)}`, value: postsynaptic, min: 0, max: 1, step: 0.01, setter: setPostsynaptic },
          { label: isEn ? `Learning Rate η: ${learningRate.toFixed(4)}` : `Öğrenme Hızı η: ${learningRate.toFixed(4)}`, value: learningRate, min: 0.001, max: 0.1, step: 0.001, setter: setLearningRate },
        ].map(({ label, value, min, max, step, setter }) => (
          <div key={label}>
            <label className="block text-sm font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>{label}</label>
            <input type="range" min={min} max={max} step={step} value={value}
              onChange={e => setter(parseFloat(e.target.value))}
              className="w-full" style={{ accentColor: 'var(--color-accent-teal)' }}
            />
          </div>
        ))}
        <div>
          <label className="block text-sm font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>
            {isEn ? 'Initial Weight w₀' : 'Başlangıç Ağırlığı w₀'}
          </label>
          <input type="number" value={initialWeight} step="0.01"
            onChange={e => { setInitialWeight(parseFloat(e.target.value)); }}
            className="w-28 px-2 py-1 rounded border font-mono text-sm"
            style={{ background: 'var(--color-bg)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
          />
        </div>
      </div>

      {/* Current weights */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-lg border text-center" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
          <div className="text-xs font-semibold mb-1" style={{ color: 'var(--color-text-secondary)' }}>{isEn ? 'Hebbian Weight' : 'Hebbian Ağırlığı'}</div>
          <div className="text-3xl font-bold font-mono" style={{ color: hebbianWarning ? '#dc2626' : 'var(--color-accent-teal)' }}>
            {hebbianWeight.toFixed(6)}
          </div>
          <div className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>Δw = η·x·y</div>
        </div>
        <div className="p-4 rounded-lg border text-center" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
          <div className="text-xs font-semibold mb-1" style={{ color: 'var(--color-text-secondary)' }}>{isEn ? "Oja's Weight" : "Oja Ağırlığı"}</div>
          <div className="text-3xl font-bold font-mono" style={{ color: 'var(--color-accent-bronze)' }}>
            {ojaWeight.toFixed(6)}
          </div>
          <div className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>Δw = η·y·(x − y·w)</div>
        </div>
      </div>

      {/* Warning */}
      {hebbianWarning && (
        <div className="p-3 rounded border text-sm" style={{ background: 'var(--color-bg)', borderColor: '#dc2626', color: '#dc2626' }}>
          ⚠ {isEn ? 'Warning: Hebbian weight exceeds safe bounds. Classic Hebbian rule is unbounded — this is why Oja\'s rule or weight decay is needed.' : 'Uyarı: Hebbian ağırlığı güvenli sınırları aşıyor. Klasik Hebbian kuralı sınırsızdır — bu yüzden Oja kuralı veya ağırlık bozunması gereklidir.'}
        </div>
      )}

      {/* Controls */}
      <div className="flex flex-wrap gap-3">
        <button onClick={applyStep}
          className="px-4 py-2 rounded font-semibold text-sm"
          style={{ background: 'var(--color-accent-teal)', color: '#fff' }}>
          {isEn ? 'Apply Learning Step' : 'Öğrenme Adımı Uygula'}
        </button>
        <button onClick={resetWeights}
          className="px-4 py-2 rounded border text-sm"
          style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>
          {isEn ? 'Reset Weights' : 'Ağırlıkları Sıfırla'}
        </button>
      </div>

      {/* Chart */}
      <div className="p-5 rounded-lg border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-secondary)' }}>
          {isEn ? 'Weight History' : 'Ağırlık Geçmişi'}
        </h3>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={history} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="step" label={{ value: isEn ? 'Step' : 'Adım', position: 'insideBottom', offset: -5, style: { fill: 'var(--color-text-secondary)' } }} tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }} />
            <YAxis tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }} />
            <Tooltip contentStyle={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }} formatter={(v) => Number(v).toFixed(6)} />
            <ReferenceLine y={0} stroke="var(--color-border)" />
            <Line type="monotone" dataKey="hebbianW" stroke="var(--color-accent-teal)" strokeWidth={2} dot={false} name="Hebbian" />
            <Line type="monotone" dataKey="ojaW" stroke="var(--color-accent-bronze)" strokeWidth={2} dot={false} name="Oja" />
          </LineChart>
        </ResponsiveContainer>
        <div className="flex gap-4 mt-2 text-xs">
          <span className="flex items-center gap-1"><span className="inline-block w-4 h-0.5" style={{ background: 'var(--color-accent-teal)' }} />Hebbian</span>
          <span className="flex items-center gap-1"><span className="inline-block w-4 h-0.5" style={{ background: 'var(--color-accent-bronze)' }} />Oja</span>
        </div>
      </div>
    </div>
  );
}
