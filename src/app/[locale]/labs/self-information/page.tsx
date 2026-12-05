import { getTranslations } from 'next-intl/server';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LabLayout from '@/components/labs/LabLayout';
import { getLabBySlug, getAdjacentLabs } from '@/lib/labs-registry';
import SelfInformationLab from '@/components/labs/SelfInformationLab';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === 'tr' ? 'Öz-Bilgi Hesaplayıcı' : 'Self-Information Calculator',
    description: 'Interactive exploration of I(x) = -log2(P(x)) — Shannon self-information formula.',
    openGraph: {
      title: 'Self-Information Calculator | Atlas of Minds Labs',
      description: 'Explore why rare events carry more information using Shannon\'s formula I(x) = -log₂ P(x)',
      type: 'website',
      url: 'https://atlas-of-minds-labs.vercel.app/labs/self-information',
    },
  };
}

export const dynamic = "force-dynamic";

export default async function SelfInformationPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'selfInformation' });
  const labT = await getTranslations({ locale, namespace: 'labs' });

  const lab = getLabBySlug('self-information')!;
  const { prev, next } = getAdjacentLabs('self-information');

  const references = (
    <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
      <li>Shannon, C.E. (1948). "A Mathematical Theory of Communication." <em>Bell System Technical Journal</em>, 27(3), 379–423.</li>
      <li>Cover, T.M. & Thomas, J.A. (2006). <em>Elements of Information Theory</em> (2nd ed.). Wiley-Interscience. Chapter 2.</li>
    </ul>
  );

  const limitations = (
    <ul className="text-sm space-y-1" style={{ color: 'var(--color-text-secondary)' }}>
      <li>• Self-information is defined only for 0 &lt; P(x) ≤ 1. At P=0, I(x) → ∞.</li>
      <li>• Uses base-2 logarithm → result is in <em>bits</em>. Base-e gives <em>nats</em>, base-10 gives <em>hartleys</em>.</li>
      <li>• Self-information I(x) is for a single outcome; Shannon entropy H(X) is the expected value over all outcomes.</li>
    </ul>
  );

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <Header />
      <LabLayout
        lab={lab}
        locale={locale}
        objective={t('objective')}
        background={t('background')}
        references={references}
        limitations={limitations}
        prevLab={prev}
        nextLab={next}
      >
        <SelfInformationLab locale={locale} />
      </LabLayout>
      <Footer />
    </div>
  );
}
