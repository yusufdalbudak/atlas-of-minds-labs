import { getTranslations } from 'next-intl/server';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LabLayout from '@/components/labs/LabLayout';
import { getLabBySlug, getAdjacentLabs } from '@/lib/labs-registry';
import ThresholdNeuronLab from '@/components/labs/ThresholdNeuronLab';

export const dynamic = "force-dynamic";

export default async function ThresholdNeuronPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'thresholdNeuron' });
  const lab = getLabBySlug('threshold-neuron')!;
  const { prev, next } = getAdjacentLabs('threshold-neuron');

  const references = (
    <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
      <li>McCulloch, W.S. & Pitts, W. (1943). "A Logical Calculus of Ideas Immanent in Nervous Activity." <em>Bulletin of Mathematical Biophysics</em>, 5(4), 115–133.</li>
      <li>Minsky, M. & Papert, S. (1969). <em>Perceptrons: An Introduction to Computational Geometry</em>. MIT Press. (On XOR limitation)</li>
    </ul>
  );

  const limitations = (
    <ul className="text-sm space-y-1" style={{ color: 'var(--color-text-secondary)' }}>
      <li>• The original McCulloch-Pitts neuron uses {'{0,1}'} binary inputs and binary weights. This demo allows fractional weights for pedagogical flexibility.</li>
      <li>• Inhibitory inputs in the original paper fully suppress output regardless of excitatory inputs — not modeled here as simple negative weights.</li>
      <li>• XOR requires at least 2 layers (not linearly separable).</li>
    </ul>
  );

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <Header />
      <LabLayout lab={lab} locale={locale} objective={t('objective')} background={t('background')} references={references} limitations={limitations} prevLab={prev} nextLab={next}>
        <ThresholdNeuronLab locale={locale} />
      </LabLayout>
      <Footer />
    </div>
  );
}
