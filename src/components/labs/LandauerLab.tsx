'use client';

import { useState } from 'react';
import { landauerMinEnergy, BOLTZMANN_CONSTANT } from '@/lib/science/information-theory';

interface Props { locale: string; }

export default function LandauerLab({ locale }: Props) {
  const isEn = locale === 'en';
  const [temperature, setTemperature] = useState(293.15);
  const [erasedBits, setErasedBits] = useState(1);

  const minEnergy = landauerMinEnergy(temperature, erasedBits);
  const typicalCPUEnergy = erasedBits * 1e-12; // ~1 pJ per operation
  const ratio = typicalCPUEnergy / minEnergy;

  const formatSci = (n: number): string => {
    if (n === 0) return '0 J';
    const exp = Math.floor(Math.log10(Math.abs(n)));
    const coeff = n / Math.pow(10, exp);
    return `${coeff.toFixed(4)} × 10^${exp} J`;
  };

  return (
    <div className="space-y-6">
      <div className="p-5 rounded-lg border space-y-5" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              {isEn ? 'Temperature (Kelvin)' : 'Sıcaklık (Kelvin)'}: {temperature.toFixed(2)} K
            </label>
            <button onClick={() => setTemperature(293.15)} className="text-xs px-2 py-1 rounded border" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>
              {isEn ? 'Room temp' : 'Oda sıcaklığı'}
            </button>
          </div>
          <input type="range" min="0" max="400" step="0.1" value={temperature}
            onChange={e => setTemperature(parseFloat(e.target.value))}
            className="w-full" style={{ accentColor: 'var(--color-accent-teal)' }}
          />
          <div className="flex justify-between text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
            <span>0 K</span><span>293.15 K (room)</span><span>400 K</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
            {isEn ? 'Erased Bits' : 'Silinen Bit Sayısı'}
          </label>
          <input type="number" value={erasedBits} min="1" max="1000" step="1"
            onChange={e => setErasedBits(parseInt(e.target.value) || 1)}
            className="w-28 px-2 py-1 rounded border font-mono text-sm"
            style={{ background: 'var(--color-bg)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
          />
        </div>
      </div>

      {/* Results */}
      <div className="p-5 rounded-lg border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-secondary)' }}>
          {isEn ? 'Minimum Energy Required' : 'Gereken Minimum Enerji'}
        </h3>
        <div className="p-4 rounded text-center mb-4" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
          <div className="text-sm mb-1 font-mono" style={{ color: 'var(--color-text-secondary)' }}>
            E_min = {erasedBits} × k_B × {temperature.toFixed(2)} K × ln(2)
          </div>
          <div className="text-3xl font-bold font-mono" style={{ color: 'var(--color-accent-teal)' }}>
            {temperature === 0 ? '0 J' : formatSci(minEnergy)}
          </div>
        </div>

        <table className="w-full text-sm">
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
              <td className="py-2 pr-4" style={{ color: 'var(--color-text-secondary)' }}>{isEn ? 'Landauer limit' : 'Landauer sınırı'}</td>
              <td className="py-2 font-mono" style={{ color: 'var(--color-accent-teal)' }}>{temperature === 0 ? '0 J' : formatSci(minEnergy)}</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
              <td className="py-2 pr-4" style={{ color: 'var(--color-text-secondary)' }}>{isEn ? 'Typical CPU (~1 pJ/op)' : 'Tipik CPU (~1 pJ/işlem)'}</td>
              <td className="py-2 font-mono" style={{ color: 'var(--color-text-secondary)' }}>{formatSci(typicalCPUEnergy)}</td>
            </tr>
            <tr>
              <td className="py-2 pr-4" style={{ color: 'var(--color-text-secondary)' }}>{isEn ? 'CPU / Landauer ratio' : 'CPU / Landauer oranı'}</td>
              <td className="py-2 font-mono" style={{ color: 'var(--color-accent-bronze)' }}>
                {temperature === 0 ? '∞' : `≈ ${ratio.toExponential(2)}`}
              </td>
            </tr>
          </tbody>
        </table>
        <p className="text-xs mt-4" style={{ color: 'var(--color-text-secondary)' }}>
          k_B = {BOLTZMANN_CONSTANT.toExponential(6)} J/K · {isEn ? 'Formula: E_min = n × k_B × T × ln(2)' : 'Formül: E_min = n × k_B × T × ln(2)'}
        </p>
      </div>

      <div className="p-4 rounded border text-sm" style={{ borderColor: 'var(--color-accent-bronze)', color: 'var(--color-text-secondary)' }}>
        <strong style={{ color: 'var(--color-accent-bronze)' }}>{isEn ? 'Important:' : 'Önemli:'}</strong>{' '}
        {isEn
          ? 'The Landauer minimum is a thermodynamic lower bound, not typical computer energy usage. Modern CPUs operate ~10⁷ times above this limit due to dissipative processes.'
          : 'Landauer minimumu, termodinamik bir alt sınırdır; tipik bilgisayar enerji tüketimi değildir. Modern CPU\'lar, dağılım süreçleri nedeniyle bu sınırın yaklaşık 10⁷ katı üzerinde çalışır.'}
      </div>
    </div>
  );
}
