'use client';

import { useState, useCallback } from 'react';
import { mutualInformation, shannonEntropy } from '@/lib/science/information-theory';

interface Props { locale: string; }

export default function MutualInformationLab({ locale }: Props) {
  const isEn = locale === 'en';
  // 2x2 joint probability matrix (unnormalized)
  const [joint, setJoint] = useState([[0.4, 0.1], [0.1, 0.4]]);

  const updateJoint = useCallback((i: number, j: number, value: number) => {
    setJoint(prev => prev.map((row, ri) => row.map((v, ci) => ri === i && ci === j ? value : v)));
  }, []);

  // Normalize
  const total = joint.flat().reduce((s, v) => s + v, 0);
  const norm = total > 0 ? joint.map(row => row.map(v => v / total)) : joint;

  // Marginals
  const mx = norm.map(row => row.reduce((s, v) => s + v, 0));
  const my = [0, 1].map(j => norm.reduce((s, row) => s + row[j], 0));

  const hx = shannonEntropy(mx);
  const hy = shannonEntropy(my);
  const hxy = shannonEntropy(norm.flat());
  const mi = mutualInformation(norm, mx, my);
  const hxGivenY = hxy - hy;
  const hyGivenX = hxy - hx;

  return (
    <div className="space-y-6">
      {/* Joint matrix editor */}
      <div className="p-5 rounded-lg border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-text-secondary)' }}>
          {isEn ? 'Joint Probability Matrix P(X,Y) — auto-normalized' : 'Birleşik Olasılık Matrisi P(X,Y) — otomatik normalize'}
        </h3>
        <div className="overflow-x-auto">
          <table className="text-sm font-mono">
            <thead>
              <tr>
                <th className="p-2" style={{ color: 'var(--color-text-secondary)' }}></th>
                <th className="p-2" style={{ color: 'var(--color-text-secondary)' }}>Y=0</th>
                <th className="p-2" style={{ color: 'var(--color-text-secondary)' }}>Y=1</th>
                <th className="p-2" style={{ color: 'var(--color-text-secondary)' }}>P(X)</th>
              </tr>
            </thead>
            <tbody>
              {[0, 1].map(i => (
                <tr key={i}>
                  <td className="p-2 font-semibold" style={{ color: 'var(--color-text-secondary)' }}>X={i}</td>
                  {[0, 1].map(j => (
                    <td key={j} className="p-2">
                      <input type="number" min="0" max="1" step="0.01"
                        value={joint[i][j]}
                        onChange={e => updateJoint(i, j, parseFloat(e.target.value) || 0)}
                        className="w-20 px-2 py-1 rounded border text-center"
                        style={{ background: 'var(--color-bg)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                      />
                      <div className="text-xs text-center mt-1" style={{ color: 'var(--color-accent-teal)' }}>
                        {norm[i][j].toFixed(3)}
                      </div>
                    </td>
                  ))}
                  <td className="p-2 text-center font-bold" style={{ color: 'var(--color-accent-bronze)' }}>
                    {mx[i].toFixed(3)}
                  </td>
                </tr>
              ))}
              <tr>
                <td className="p-2 font-semibold" style={{ color: 'var(--color-text-secondary)' }}>P(Y)</td>
                {[0, 1].map(j => (
                  <td key={j} className="p-2 text-center font-bold" style={{ color: 'var(--color-accent-bronze)' }}>
                    {my[j].toFixed(3)}
                  </td>
                ))}
                <td className="p-2 text-center" style={{ color: 'var(--color-text-secondary)' }}>1.000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Information measures */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          { label: 'H(X)', value: hx, desc: isEn ? 'Entropy of X' : 'X\'in entropisi' },
          { label: 'H(Y)', value: hy, desc: isEn ? 'Entropy of Y' : 'Y\'nin entropisi' },
          { label: 'H(X,Y)', value: hxy, desc: isEn ? 'Joint entropy' : 'Birleşik entropi' },
          { label: 'H(X|Y)', value: hxGivenY, desc: isEn ? 'Conditional entropy' : 'Koşullu entropi' },
          { label: 'H(Y|X)', value: hyGivenX, desc: isEn ? 'Conditional entropy' : 'Koşullu entropi' },
          { label: 'I(X;Y)', value: mi, desc: isEn ? 'Mutual information' : 'Karşılıklı bilgi', highlight: true },
        ].map(item => (
          <div key={item.label} className="p-4 rounded-lg border text-center" style={{ background: 'var(--color-surface)', borderColor: item.highlight ? 'var(--color-accent-teal)' : 'var(--color-border)' }}>
            <div className="font-mono font-bold text-lg" style={{ color: item.highlight ? 'var(--color-accent-teal)' : 'var(--color-text-primary)' }}>{item.label}</div>
            <div className="font-mono text-2xl font-bold" style={{ color: item.highlight ? 'var(--color-accent-teal)' : 'var(--color-text-secondary)' }}>
              {item.value.toFixed(4)}
            </div>
            <div className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>{item.desc}</div>
          </div>
        ))}
      </div>

      {/* Venn diagram text representation */}
      <div className="p-5 rounded-lg border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
        <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--color-text-secondary)' }}>
          {isEn ? 'Information Diagram' : 'Bilgi Diyagramı'}
        </h3>
        <div className="text-sm space-y-1 font-mono" style={{ color: 'var(--color-text-secondary)' }}>
          <div>H(X,Y) = H(X) + H(Y) − I(X;Y)</div>
          <div style={{ color: 'var(--color-accent-teal)' }}>{hxy.toFixed(4)} = {hx.toFixed(4)} + {hy.toFixed(4)} − {mi.toFixed(4)} = {(hx + hy - mi).toFixed(4)} ✓</div>
        </div>
      </div>

      <div className="p-4 rounded border text-sm" style={{ borderColor: 'var(--color-accent-bronze)', color: 'var(--color-text-secondary)' }}>
        <strong style={{ color: 'var(--color-accent-bronze)' }}>{isEn ? 'Important:' : 'Önemli:'}</strong>{' '}
        {isEn ? 'Mutual information measures statistical dependence, not causation. I(X;Y) = 0 means X and Y are statistically independent.' : 'Karşılıklı bilgi, korelasyonu değil istatistiksel bağımlılığı ölçer. I(X;Y) = 0, X ve Y\'nin istatistiksel olarak bağımsız olduğu anlamına gelir.'}
      </div>
    </div>
  );
}
