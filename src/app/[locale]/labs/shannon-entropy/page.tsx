import { getTranslations } from 'next-intl/server';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LabLayout from '@/components/labs/LabLayout';
import { getLabBySlug, getAdjacentLabs } from '@/lib/labs-registry';
import ShannonEntropyLab from '@/components/labs/ShannonEntropyLab';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === 'tr' ? 'Shannon Entropi Simülatörü' : 'Shannon Entropy Simulator',
    description: 'Interactive exploration of H(X) = -Σ pᵢ log₂ pᵢ',
  };
}

export const dynamic = "force-dynamic";

export default async function ShannonEntropyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'shannonEntropy' });

  const lab = getLabBySlug('shannon-entropy')!;
  const { prev, next } = getAdjacentLabs('shannon-entropy');

  const references = (
    <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
      <li>Shannon, C.E. (1948). "A Mathematical Theory of Communication." <em>Bell System Technical Journal</em>, 27(3), 379–423.</li>
      <li>Cover, T.M. & Thomas, J.A. (2006). <em>Elements of Information Theory</em> (2nd ed.). Wiley-Interscience.</li>
    </ul>
  );

  const limitations = (
    <ul className="text-sm space-y-1" style={{ color: 'var(--color-text-secondary)' }}>
      <li>• Probabilities are auto-normalized to sum to 1.</li>
      <li>• Uses base-2 logarithm → result is in bits. Nats (ln) or hartleys (log₁₀) also valid.</li>
      <li>• H(X) ≤ log₂(n) where n is the number of outcomes, with equality iff distribution is uniform.</li>
      <li>• {t('conventionNote')}</li>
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
        <ShannonEntropyLab locale={locale} />
      </LabLayout>
      <Footer />
    </div>
  );
}
