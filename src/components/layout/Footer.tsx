'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="mt-24 border-t" style={{ borderColor: 'var(--color-border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif', color: 'var(--color-accent-teal)' }}>
              Atlas of Minds Labs
            </h3>
            <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>{t('tagline')}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3" style={{ color: 'var(--color-text-primary)' }}>Links</h4>
            <div className="flex flex-col gap-2">
              <a
                href="https://www.linkedin.com/newsletters/atlas-of-minds"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm transition-opacity hover:opacity-70"
                style={{ color: 'var(--color-accent-teal)' }}
              >
                {t('linkedin')} ↗
              </a>
              <a
                href="https://github.com/yusufdalbudak/atlas-of-minds-labs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm transition-opacity hover:opacity-70"
                style={{ color: 'var(--color-accent-teal)' }}
              >
                {t('github')} ↗
              </a>
            </div>
          </div>
          <div>
            <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>{t('disclaimer')}</p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-xs" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>
          © {new Date().getFullYear()} Atlas of Minds Labs · Yusuf Dalbudak
        </div>
      </div>
    </footer>
  );
}
