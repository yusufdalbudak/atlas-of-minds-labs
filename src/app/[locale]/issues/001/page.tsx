import { Link } from '@/i18n/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { getLabsByIssue } from '@/lib/labs-registry';

export const dynamic = "force-dynamic";

export default async function Issue001Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEn = locale === 'en';
  const labs = getLabsByIssue('001');

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-4 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          <Link href="/issues" className="hover:underline">{isEn ? 'Issues' : 'Sayılar'}</Link> › 001
        </div>
        <h1 className="text-4xl font-bold mb-10" style={{ fontFamily: 'Playfair Display, serif' }}>
          {isEn ? 'Issue 001 — Origins of Intelligence' : 'Sayı 001 — Zekanın Kökenleri'}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {labs.map(lab => (
            <Link key={lab.id} href={lab.route}
              className="p-5 rounded-lg border transition-all hover:shadow-md block"
              style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
              <span className="text-xs font-mono" style={{ color: 'var(--color-text-secondary)' }}>Lab {lab.id}</span>
              <h3 className="font-semibold mt-1" style={{ fontFamily: 'Playfair Display, serif' }}>{isEn ? lab.titleEn : lab.titleTr}</h3>
              <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>{isEn ? lab.descriptionEn : lab.descriptionTr}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
