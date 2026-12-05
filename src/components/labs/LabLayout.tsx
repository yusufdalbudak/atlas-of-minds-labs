'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Lab } from '@/lib/labs-registry';

interface LabLayoutProps {
  lab: Lab;
  locale: string;
  objective: string;
  background: string;
  mathFormulation?: React.ReactNode;
  parameters?: React.ReactNode;
  interpretation?: React.ReactNode;
  limitations?: React.ReactNode;
  references?: React.ReactNode;
  prevLab?: Lab | null;
  nextLab?: Lab | null;
  children: React.ReactNode;
}

export default function LabLayout({
  lab,
  locale,
  objective,
  background,
  mathFormulation,
  parameters,
  interpretation,
  limitations,
  references,
  prevLab,
  nextLab,
  children,
}: LabLayoutProps) {
  const t = useTranslations('labs');

  const title = locale === 'tr' ? lab.titleTr : lab.titleEn;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
        <Link href="/labs" className="hover:underline">{t('backToLabs')}</Link>
        <span className="mx-2">›</span>
        <span>Issue {lab.issueNumber}</span>
        <span className="mx-2">›</span>
        <span style={{ color: 'var(--color-text-primary)' }}>{title}</span>
      </nav>

      {/* Lab header */}
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-mono px-2 py-1 rounded" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
            Lab {lab.id}
          </span>
          <span className="text-xs font-mono px-2 py-1 rounded" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)', color: 'var(--color-accent-bronze)' }}>
            Issue {lab.issueNumber}
          </span>
          {lab.tags.map(tag => (
            <span key={tag} className="text-xs px-2 py-1 rounded" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
          {title}
        </h1>
        <div className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="text-sm px-3 py-1.5 rounded border transition-opacity hover:opacity-70"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}
          >
            {t('shareUrl')}
          </button>
        </div>
      </header>

      {/* Learning Objective */}
      <section className="mb-8 p-5 rounded-lg" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
        <h2 className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-accent-teal)' }}>
          {t('learningObjective')}
        </h2>
        <p style={{ color: 'var(--color-text-primary)' }}>{objective}</p>
      </section>

      {/* Scientific Background */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
          {t('scientificBackground')}
        </h2>
        <p className="leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{background}</p>
      </section>

      {/* Math formulation */}
      {mathFormulation && (
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            {t('mathematicalFormulation')}
          </h2>
          {mathFormulation}
        </section>
      )}

      {/* Interactive Experiment */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
          {t('interactiveExperiment')}
        </h2>
        {children}
      </section>

      {/* Parameters */}
      {parameters && (
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            {t('parameters')}
          </h2>
          {parameters}
        </section>
      )}

      {/* Interpretation */}
      {interpretation && (
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            {t('interpretation')}
          </h2>
          {interpretation}
        </section>
      )}

      {/* Limitations */}
      {limitations && (
        <section className="mb-8 p-5 rounded-lg" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
          <h2 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--color-accent-bronze)' }}>
            {t('limitations')}
          </h2>
          {limitations}
        </section>
      )}

      {/* References */}
      {references && (
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            {t('references')}
          </h2>
          {references}
        </section>
      )}

      {/* Navigation */}
      {(prevLab || nextLab) && (
        <nav className="mt-12 pt-8 border-t flex justify-between items-center" style={{ borderColor: 'var(--color-border)' }}>
          {prevLab ? (
            <Link href={prevLab.route} className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-accent-teal)' }}>
              ← {t('prevLab')}: {locale === 'tr' ? prevLab.titleTr : prevLab.titleEn}
            </Link>
          ) : <span />}
          {nextLab ? (
            <Link href={nextLab.route} className="text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--color-accent-teal)' }}>
              {t('nextLab')}: {locale === 'tr' ? nextLab.titleTr : nextLab.titleEn} →
            </Link>
          ) : <span />}
        </nav>
      )}
    </div>
  );
}
