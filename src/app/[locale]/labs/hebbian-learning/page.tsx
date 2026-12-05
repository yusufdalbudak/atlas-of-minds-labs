import { getTranslations } from 'next-intl/server';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LabLayout from '@/components/labs/LabLayout';
import { getLabBySlug, getAdjacentLabs } from '@/lib/labs-registry';
import HebbianLearningLab from '@/components/labs/HebbianLearningLab';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === 'tr' ? 'Hebbian Öğrenme Kuralı' : 'Hebbian Learning Rule' };
}

export const dynamic = "force-dynamic";

export default async function HebbianPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'hebbianLearning' });

  const lab = getLabBySlug('hebbian-learning')!;
  const { prev, next } = getAdjacentLabs('hebbian-learning');

  const references = (
    <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
      <li>Hebb, D.O. (1949). <em>The Organization of Behavior: A Neuropsychological Theory</em>. New York: Wiley.</li>
      <li>Oja, E. (1982). "A simplified neuron model as a principal component analyzer." <em>Journal of Mathematical Biology</em>, 15(3), 267–273.</li>
    </ul>
  );

  const limitations = (
    <ul className="text-sm space-y-1" style={{ color: 'var(--color-text-secondary)' }}>
      <li>• Classic Hebbian rule (Δw = η·x·y) is mathematically unstable: weights grow without bound when x and y are consistently co-active.</li>
      <li>• Oja's rule adds a normalization term to prevent unbounded growth: Δw = η·y·(x − y·w).</li>
      <li>• This is a simplified rate-coding model; biological synaptic plasticity involves spike timing (STDP) and many other factors.</li>
      <li>• No weight decay or hard bounds are imposed on the classic Hebbian rule by design — this demonstrates the problem.</li>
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
        <HebbianLearningLab locale={locale} />
      </LabLayout>
      <Footer />
    </div>
  );
}
