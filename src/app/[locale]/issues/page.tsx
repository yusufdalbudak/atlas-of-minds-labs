import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const dynamic = "force-dynamic";

export default async function IssuesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEn = locale === 'en';

  const issues = [
    { number: '001', titleTr: 'Zekanın Kökenleri', titleEn: 'Origins of Intelligence', href: '/issues/001' },
    { number: '002', titleTr: 'Bilgi Teorisi', titleEn: 'Information Theory', href: '/issues/002' },
  ];

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-10" style={{ fontFamily: 'Playfair Display, serif' }}>
          {isEn ? 'Issues' : 'Sayılar'}
        </h1>
        <div className="space-y-4">
          {issues.map(issue => (
            <Link key={issue.number} href={issue.href}
              className="flex items-center justify-between p-5 rounded-lg border transition-all hover:shadow-md"
              style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
              <div>
                <span className="text-xs font-mono" style={{ color: 'var(--color-text-secondary)' }}>Issue {issue.number}</span>
                <h2 className="text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {isEn ? issue.titleEn : issue.titleTr}
                </h2>
              </div>
              <span style={{ color: 'var(--color-accent-teal)' }}>→</span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
