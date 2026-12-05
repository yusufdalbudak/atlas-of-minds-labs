'use client';

import { useState, useCallback } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { shannonEntropy, binaryEntropy } from '@/lib/science/information-theory';

interface Props { locale: string; }

interface Outcome { id: number; label: string; probability: number; }

export default function ShannonEntropyLab({ locale }: Props) {
  const isEn = locale === 'en';
  const [mode, setMode] = useState<'binary' | 'multi'>('binary');
  const [binaryP, setBinaryP] = useState(0.5);
  const [outcomes, setOutcomes] = useState<Outcome[]>([
    { id: 1, label: 'A', probability: 0.25 },
    { id: 2, label: 'B', probability: 0.25 },
    { id: 3, label: 'C', probability: 0.25 },
    { id: 4, label: 'D', probability: 0.25 },
  ]);
  const [nextId, setNextId] = useState(5);

  // Binary mode
  const binaryEntH2 = binaryEntropy(binaryP);
  const binaryData = [
    { label: 'P(0)', probability: 1 - binaryP },
    { label: 'P(1)', probability: binaryP },
  ];

  // Multi mode
  const totalProb = outcomes.reduce((s, o) => s + o.probability, 0);
  const normalizedOutcomes = outcomes.map(o => ({ ...o, probability: totalProb > 0 ? o.probability / totalProb : 0 }));
  const multiEntropy = shannonEntropy(normalizedOutcomes.map(o => o.probability));
  const maxEntropy = Math.log2(outcomes.length);

  const updateOutcome = useCallback((id: number, field: 'label' | 'probability', value: string | number) => {
    setOutcomes(prev => prev.map(o => o.id === id ? { ...o, [field]: value } : o));
  }, []);

  const addOutcome = useCallback(() => {
    setOutcomes(prev => [...prev, { id: nextId, label: String.fromCharCode(64 + nextId), probability: 1 / (prev.length + 1) }]);
    setNextId(n => n + 1);
  }, [nextId]);

  const removeOutcome = useCallback((id: number) => {
    setOutcomes(prev => prev.filter(o => o.id !== id));
  }, []);

  return (
    <div className="space-y-6">
      {/* Mode toggle */}
      <div className="flex gap-2">
        {(['binary', 'multi'] as const).map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className="px-4 py-2 rounded border text-sm font-medium transition-all"
            style={{
              background: mode === m ? 'var(--color-accent-teal)' : 'var(--color-surface)',
              borderColor: mode === m ? 'var(--color-accent-teal)' : 'var(--color-border)',
              color: mode === m ? '#fff' : 'var(--color-text-secondary)',
            }}
          >
            {m === 'binary' ? (isEn ? 'Binary Distribution' : 'İkili Dağılım') : (isEn ? 'Multi-Outcome' : 'Çok Sonuçlu')}
          </button>
        ))}
      </div>

      {mode === 'binary' ? (
        <div className="p-6 rounded-lg border space-y-5" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
              {isEn ? 'Probability p' : 'Olasılık p'}: {binaryP.toFixed(3)}
            </label>
            <input
              type="range" min="0.001" max="0.999" step="0.001" value={binaryP}
              onChange={e => setBinaryP(parseFloat(e.target.value))}
              className="w-full" style={{ accentColor: 'var(--color-accent-teal)' }}
            />
          </div>
          <div className="p-4 rounded text-center" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
            <div className="text-sm mb-1" style={{ color: 'var(--color-text-secondary)' }}>H₂(p) = −p·log₂(p) − (1−p)·log₂(1−p)</div>
            <div className="text-4xl font-bold font-mono" style={{ color: 'var(--color-accent-teal)' }}>{binaryEntH2.toFixed(6)}</div>
            <div className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>bits (max = 1 at p=0.5)</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={binaryData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="label" tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }} />
              <YAxis domain={[0, 1]} tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }} />
              <Bar dataKey="probability" fill="var(--color-accent-teal)" />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
            {isEn ? 'Convention: 0 · log₂ 0 = 0' : 'Kural: 0 · log₂ 0 = 0'}
          </p>
        </div>
      ) : (
        <div className="p-6 rounded-lg border space-y-5" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
          {/* Outcome editor */}
          <div className="space-y-2">
            {outcomes.map(o => (
              <div key={o.id} className="flex items-center gap-3">
                <input
                  value={o.label}
                  onChange={e => updateOutcome(o.id, 'label', e.target.value)}
                  className="w-16 px-2 py-1 rounded border text-sm font-mono"
                  style={{ background: 'var(--color-bg)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                  maxLength={4}
                />
                <input
                  type="range" min="0" max="1" step="0.01" value={o.probability}
                  onChange={e => updateOutcome(o.id, 'probability', parseFloat(e.target.value))}
                  className="flex-1" style={{ accentColor: 'var(--color-accent-teal)' }}
                />
                <span className="w-16 text-sm font-mono" style={{ color: 'var(--color-text-secondary)' }}>
                  {totalProb > 0 ? (o.probability / totalProb).toFixed(3) : '0.000'}
                </span>
                {outcomes.length > 2 && (
                  <button onClick={() => removeOutcome(o.id)} className="text-sm px-2" style={{ color: 'var(--color-text-secondary)' }}>✕</button>
                )}
              </div>
            ))}
          </div>
          <button
            onClick={addOutcome}
            className="text-sm px-3 py-1.5 rounded border"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}
          >
            + {isEn ? 'Add Outcome' : 'Sonuç Ekle'}
          </button>

          {/* Entropy display */}
          <div className="p-4 rounded text-center" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
            <div className="text-sm mb-1" style={{ color: 'var(--color-text-secondary)' }}>H(X) = −Σ pᵢ · log₂(pᵢ)</div>
            <div className="text-4xl font-bold font-mono" style={{ color: 'var(--color-accent-teal)' }}>{multiEntropy.toFixed(6)}</div>
            <div className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              bits (max = {maxEntropy.toFixed(4)} for {outcomes.length} {isEn ? 'outcomes' : 'sonuç'})
            </div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all"
                style={{ width: `${maxEntropy > 0 ? (multiEntropy / maxEntropy) * 100 : 0}%`, background: 'var(--color-accent-teal)' }}
              />
            </div>
            <div className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
              {maxEntropy > 0 ? ((multiEntropy / maxEntropy) * 100).toFixed(1) : 0}% {isEn ? 'of maximum' : 'maksimumun'}
            </div>
          </div>

          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={normalizedOutcomes} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="label" tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }} />
              <YAxis domain={[0, 1]} tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }} formatter={(v) => Number(v).toFixed(4)} />
              <ReferenceLine y={1 / outcomes.length} stroke="var(--color-accent-bronze)" strokeDasharray="4 4" label={{ value: 'uniform', position: 'right', style: { fill: 'var(--color-accent-bronze)', fontSize: 11 } }} />
              <Bar dataKey="probability" fill="var(--color-accent-teal)" />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
            {isEn ? 'Convention: 0 · log₂ 0 = 0 · Auto-normalized to sum to 1.' : 'Kural: 0 · log₂ 0 = 0 · Toplamı 1\'e normalize edilir.'}
          </p>
        </div>
      )}
    </div>
  );
}
