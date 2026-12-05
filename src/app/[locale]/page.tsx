import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { labsRegistry, getLabsByIssue } from '@/lib/labs-registry';
import { siteConfig } from '@/lib/site-config';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });
  return {
    title: t('title'),
    description: t('subtitle'),
  };
}

function LabCard({ lab, locale }: { lab: (typeof labsRegistry)[0]; locale: string }) {
  const title = locale === 'tr' ? lab.titleTr : lab.titleEn;
  const description = locale === 'tr' ? lab.descriptionTr : lab.descriptionEn;

  return (
    <Link
      href={lab.route}
      className="block p-5 rounded-lg border transition-all hover:shadow-md"
      style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs font-mono" style={{ color: 'var(--color-text-secondary)' }}>Lab {lab.id}</span>
        {lab.tags.slice(0, 2).map(tag => (
          <span key={tag} className="text-xs px-1.5 py-0.5 rounded" style={{ background: 'var(--color-bg)', color: 'var(--color-text-secondary)', border: '1px solid var(--color-border)' }}>
            {tag}
          </span>
        ))}
      </div>
      <h3 className="font-semibold mb-1" style={{ fontFamily: 'Playfair Display, serif', color: 'var(--color-text-primary)' }}>
        {title}
      </h3>
      <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>{description}</p>
    </Link>
  );
}

export const dynamic = "force-dynamic";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });

  const issue001Labs = getLabsByIssue('001');
  const issue002Labs = getLabsByIssue('002');

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            {t('title')}
          </h1>
          <p className="text-xl mb-3" style={{ color: 'var(--color-accent-teal)' }}>
            {t('tagline')}
          </p>
          <p className="max-w-2xl mx-auto text-lg mb-10" style={{ color: 'var(--color-text-secondary)' }}>
            {t('subtitle')}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/labs"
              className="px-6 py-3 rounded-lg font-semibold transition-opacity hover:opacity-90"
              style={{ background: 'var(--color-accent-teal)', color: '#fff' }}
            >
              {t('viewAllLabs')}
            </Link>
            <a
              href={siteConfig.newsletterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg font-semibold border transition-opacity hover:opacity-80"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
            >
              {t('newsletterCta')} ↗
            </a>
          </div>
        </section>

        {/* Issue 001 */}
        <section className="py-12 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              {t('issue001')}
            </h2>
            <Link href="/issues/001" className="text-sm" style={{ color: 'var(--color-accent-teal)' }}>
              View Issue →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {issue001Labs.map(lab => (
              <LabCard key={lab.id} lab={lab} locale={locale} />
            ))}
          </div>
        </section>

        {/* Issue 002 */}
        <section className="py-12 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              {t('issue002')}
            </h2>
            <Link href="/issues/002" className="text-sm" style={{ color: 'var(--color-accent-teal)' }}>
              View Issue →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {issue002Labs.map(lab => (
              <LabCard key={lab.id} lab={lab} locale={locale} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
