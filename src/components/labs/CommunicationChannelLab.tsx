'use client';

import { useState, useCallback } from 'react';
import { channelCapacity, binaryEntropy } from '@/lib/science/information-theory';

interface Props { locale: string; }

function flipBit(bit: number, errorP: number): number {
  return Math.random() < errorP ? 1 - bit : bit;
}

export default function CommunicationChannelLab({ locale }: Props) {
  const isEn = locale === 'en';
  const [errorP, setErrorP] = useState(0.1);
  const [inputBits, setInputBits] = useState(() => Array.from({ length: 16 }, (_, i) => i % 2));
  const [transmittedBits, setTransmittedBits] = useState<number[] | null>(null);

  const capacity = channelCapacity(errorP);
  const h2 = binaryEntropy(errorP);

  const transmit = useCallback(() => {
    setTransmittedBits(inputBits.map(b => flipBit(b, errorP)));
  }, [inputBits, errorP]);

  const reset = useCallback(() => {
    setTransmittedBits(null);
  }, []);

  const flippedCount = transmittedBits ? transmittedBits.filter((b, i) => b !== inputBits[i]).length : 0;

  return (
    <div className="space-y-6">
      <div className="p-5 rounded-lg border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
            {isEn ? `Error probability p: ${errorP.toFixed(3)}` : `Hata olasılığı p: ${errorP.toFixed(3)}`}
          </label>
          <input type="range" min="0" max="0.5" step="0.001" value={errorP}
            onChange={e => setErrorP(parseFloat(e.target.value))}
            className="w-full" style={{ accentColor: 'var(--color-accent-teal)' }}
          />
          <div className="flex justify-between text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
            <span>p=0 ({isEn ? 'perfect' : 'mükemmel'})</span>
            <span>p=0.5 ({isEn ? 'useless' : 'işe yaramaz'})</span>
          </div>
        </div>
      </div>

      {/* Channel capacity */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-lg border text-center" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
          <div className="text-xs mb-1" style={{ color: 'var(--color-text-secondary)' }}>H₂(p) = Binary Entropy</div>
          <div className="text-3xl font-bold font-mono" style={{ color: 'var(--color-accent-bronze)' }}>{h2.toFixed(6)}</div>
          <div className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>bits</div>
        </div>
        <div className="p-4 rounded-lg border text-center" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
          <div className="text-xs mb-1" style={{ color: 'var(--color-text-secondary)' }}>C = 1 − H₂(p)</div>
          <div className="text-3xl font-bold font-mono" style={{ color: 'var(--color-accent-teal)' }}>{capacity.toFixed(6)}</div>
          <div className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>bits/channel use</div>
        </div>
      </div>

      {/* Bit transmission demo */}
      <div className="p-5 rounded-lg border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-secondary)' }}>
          {isEn ? 'Bit Transmission Demo' : 'Bit İletim Demosu'}
        </h3>
        <div className="mb-3">
          <div className="text-xs mb-1" style={{ color: 'var(--color-text-secondary)' }}>{isEn ? 'Input bits:' : 'Giriş bitleri:'}</div>
          <div className="flex flex-wrap gap-1">
            {inputBits.map((b, i) => (
              <button key={i} onClick={() => setInputBits(prev => prev.map((x, j) => j === i ? 1 - x : x))}
                className="w-8 h-8 rounded font-mono text-sm font-bold"
                style={{ background: b === 1 ? 'var(--color-accent-teal)' : 'var(--color-bg)', border: '1px solid var(--color-border)', color: b === 1 ? '#fff' : 'var(--color-text-secondary)' }}>
                {b}
              </button>
            ))}
          </div>
        </div>

        {transmittedBits && (
          <div className="mb-4">
            <div className="text-xs mb-1" style={{ color: 'var(--color-text-secondary)' }}>
              {isEn ? `Received bits (${flippedCount} flipped):` : `Alınan bitler (${flippedCount} çevrildi):`}
            </div>
            <div className="flex flex-wrap gap-1">
              {transmittedBits.map((b, i) => {
                const flipped = b !== inputBits[i];
                return (
                  <div key={i} className="w-8 h-8 rounded font-mono text-sm font-bold flex items-center justify-center"
                    style={{ background: flipped ? '#dc2626' : (b === 1 ? 'var(--color-accent-teal)' : 'var(--color-bg)'), border: `1px solid ${flipped ? '#dc2626' : 'var(--color-border)'}`, color: flipped || b === 1 ? '#fff' : 'var(--color-text-secondary)' }}>
                    {b}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <button onClick={transmit} className="px-4 py-2 rounded text-sm font-semibold" style={{ background: 'var(--color-accent-teal)', color: '#fff' }}>
            {isEn ? 'Transmit' : 'İlet'}
          </button>
          <button onClick={reset} className="px-4 py-2 rounded border text-sm" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>
            {isEn ? 'Reset' : 'Sıfırla'}
          </button>
        </div>
      </div>

      <div className="p-4 rounded border text-sm" style={{ borderColor: 'var(--color-accent-bronze)', color: 'var(--color-text-secondary)' }}>
        <strong style={{ color: 'var(--color-accent-bronze)' }}>{isEn ? 'Assumptions:' : 'Varsayımlar:'}</strong>{' '}
        {isEn ? 'Memoryless BSC, independent bit errors, uniform input distribution. Theoretical capacity ≠ observed throughput; coding is required to approach capacity (Shannon, 1948).' : 'Belleğsiz BSC, bağımsız bit hataları, tekdüze giriş dağılımı. Teorik kapasite ≠ gözlemlenen verim; kapasiteye yaklaşmak için kodlama gereklidir (Shannon, 1948).'}
      </div>
    </div>
  );
}
