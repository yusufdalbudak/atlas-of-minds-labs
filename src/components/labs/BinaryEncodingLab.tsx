'use client';

import { useState } from 'react';
import { shannonEntropy } from '@/lib/science/information-theory';

interface Props { locale: string; }

function toBinary(n: number, bits: number = 8): string {
  if (n < 0 || !Number.isInteger(n)) return 'N/A';
  return n.toString(2).padStart(bits, '0');
}

function charToUTF8Bytes(char: string): number[] {
  const encoder = new TextEncoder();
  return Array.from(encoder.encode(char));
}

export default function BinaryEncodingLab({ locale }: Props) {
  const isEn = locale === 'en';
  const [mode, setMode] = useState<'number' | 'text'>('number');
  const [decimalValue, setDecimalValue] = useState(65);
  const [textValue, setTextValue] = useState('A');

  // Number mode
  const bits8 = toBinary(decimalValue, 8);
  const bits16 = toBinary(decimalValue, 16);
  const bitCount8 = bits8.split('').filter(b => b === '1').length;

  // Text mode — first character
  const firstChar = textValue[0] ?? 'A';
  const utf8Bytes = charToUTF8Bytes(firstChar);
  const byteBinary = utf8Bytes.map(b => toBinary(b, 8)).join(' ');
  const charCodePoint = firstChar.codePointAt(0) ?? 0;
  const isASCII = charCodePoint < 128;

  // Entropy estimate for the text
  const counts: Record<string, number> = {};
  for (const ch of textValue) { counts[ch] = (counts[ch] ?? 0) + 1; }
  const total = textValue.length;
  const probs = Object.values(counts).map(c => c / total);
  const entropy = textValue.length > 1 ? shannonEntropy(probs) : 0;

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {(['number', 'text'] as const).map(m => (
          <button key={m} onClick={() => setMode(m)}
            className="px-4 py-2 rounded border text-sm font-medium"
            style={{ background: mode === m ? 'var(--color-accent-teal)' : 'var(--color-surface)', borderColor: mode === m ? 'var(--color-accent-teal)' : 'var(--color-border)', color: mode === m ? '#fff' : 'var(--color-text-secondary)' }}>
            {m === 'number' ? (isEn ? 'Decimal → Binary' : 'Ondalık → İkili') : (isEn ? 'Text → UTF-8' : 'Metin → UTF-8')}
          </button>
        ))}
      </div>

      {mode === 'number' ? (
        <div className="p-5 rounded-lg border space-y-4" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
              {isEn ? 'Decimal value' : 'Ondalık değer'}: {decimalValue}
            </label>
            <input type="range" min="0" max="255" step="1" value={decimalValue}
              onChange={e => setDecimalValue(parseInt(e.target.value))}
              className="w-full mb-2" style={{ accentColor: 'var(--color-accent-teal)' }}
            />
            <input type="number" value={decimalValue} min="0" max="65535"
              onChange={e => setDecimalValue(parseInt(e.target.value) || 0)}
              className="w-28 px-2 py-1 rounded border font-mono text-sm"
              style={{ background: 'var(--color-bg)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
            />
          </div>
          <table className="w-full text-sm font-mono">
            <tbody>
              {[
                { label: isEn ? '8-bit binary' : '8-bit ikili', value: bits8 },
                { label: isEn ? '16-bit binary' : '16-bit ikili', value: toBinary(decimalValue, 16) },
                { label: 'Hexadecimal', value: `0x${decimalValue.toString(16).toUpperCase().padStart(2, '0')}` },
                { label: isEn ? '1-bits (Hamming weight)' : '1-bitler (Hamming ağırlığı)', value: bitCount8.toString() },
              ].map(row => (
                <tr key={row.label} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td className="py-2 pr-4" style={{ color: 'var(--color-text-secondary)' }}>{row.label}</td>
                  <td className="py-2" style={{ color: 'var(--color-accent-teal)' }}>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="p-5 rounded-lg border space-y-4" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
              {isEn ? 'Text input' : 'Metin girişi'}
            </label>
            <input type="text" value={textValue} onChange={e => setTextValue(e.target.value || 'A')}
              className="w-full px-3 py-2 rounded border font-mono"
              style={{ background: 'var(--color-bg)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
              maxLength={100}
            />
          </div>
          <div className="p-3 rounded" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
            <div className="text-sm mb-1" style={{ color: 'var(--color-text-secondary)' }}>
              {isEn ? `First character '${firstChar}' (U+${charCodePoint.toString(16).toUpperCase().padStart(4,'0')}) — ${isASCII ? 'ASCII (1 byte)' : 'Non-ASCII (' + utf8Bytes.length + ' bytes)'}` : `İlk karakter '${firstChar}' (U+${charCodePoint.toString(16).toUpperCase().padStart(4,'0')}) — ${isASCII ? 'ASCII (1 bayt)' : 'ASCII değil (' + utf8Bytes.length + ' bayt)'}`}
            </div>
            <div className="font-mono text-sm break-all" style={{ color: 'var(--color-accent-teal)' }}>{byteBinary}</div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: isEn ? 'Characters' : 'Karakter', value: textValue.length },
              { label: isEn ? 'UTF-8 bytes' : 'UTF-8 bayt', value: new TextEncoder().encode(textValue).length },
              { label: isEn ? 'Bits total' : 'Toplam bit', value: new TextEncoder().encode(textValue).length * 8 },
              { label: isEn ? 'Entropy H(X) (bits/char)' : 'Entropi H(X) (bit/karakter)', value: entropy.toFixed(4) + ' bits' },
            ].map(item => (
              <div key={item.label} className="p-3 rounded" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
                <div className="text-xs mb-1" style={{ color: 'var(--color-text-secondary)' }}>{item.label}</div>
                <div className="font-mono font-bold" style={{ color: 'var(--color-accent-teal)' }}>{item.value}</div>
              </div>
            ))}
          </div>
          <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
            {isEn ? 'Note: Bits ≠ entropy. Bits = storage space; entropy = information content. UTF-8 uses 1–4 bytes per character.' : 'Not: Bit ≠ entropi. Bit = depolama alanı; entropi = bilgi içeriği. UTF-8 karakter başına 1–4 bayt kullanır.'}
          </p>
        </div>
      )}
    </div>
  );
}
