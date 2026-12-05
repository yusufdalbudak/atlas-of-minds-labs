import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { labsRegistry } from '@/lib/labs-registry';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'labs' });
  return { title: t('title'), description: t('subtitle') };
}

export const dynamic = "force-dynamic";

export default async function LabsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'labs' });

  const issues = [...new Set(labsRegistry.map(l => l.issueNumber))];

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>{t('title')}</h1>
        <p className="text-lg mb-12" style={{ color: 'var(--color-text-secondary)' }}>{t('subtitle')}</p>

        {issues.map(issueNum => {
          const issueLabs = labsRegistry.filter(l => l.issueNumber === issueNum);
          return (
            <section key={issueNum} className="mb-12">
              <h2 className="text-xl font-bold mb-6 pb-3 border-b" style={{ fontFamily: 'Playfair Display, serif', borderColor: 'var(--color-border)' }}>
                Issue {issueNum}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {issueLabs.map(lab => {
                  const title = locale === 'tr' ? lab.titleTr : lab.titleEn;
                  const description = locale === 'tr' ? lab.descriptionTr : lab.descriptionEn;
                  return (
                    <Link
                      key={lab.id}
                      href={lab.route}
                      className="block p-5 rounded-lg border transition-all hover:shadow-md"
                      style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-mono" style={{ color: 'var(--color-text-secondary)' }}>Lab {lab.id}</span>
                      </div>
                      <h3 className="font-semibold mb-1" style={{ fontFamily: 'Playfair Display, serif', color: 'var(--color-text-primary)' }}>{title}</h3>
                      <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>{description}</p>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>
      <Footer />
    </div>
  );
}
