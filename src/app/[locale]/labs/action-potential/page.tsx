import { getTranslations } from 'next-intl/server';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LabLayout from '@/components/labs/LabLayout';
import { getLabBySlug, getAdjacentLabs } from '@/lib/labs-registry';
import ActionPotentialLab from '@/components/labs/ActionPotentialLab';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === 'tr' ? 'Aksiyon Potansiyeli Simülatörü' : 'Action Potential Simulator',
    description: 'Illustrative model of neuron action potential',
  };
}

export const dynamic = "force-dynamic";

export default async function ActionPotentialPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'actionPotential' });

  const lab = getLabBySlug('action-potential')!;
  const { prev, next } = getAdjacentLabs('action-potential');

  const references = (
    <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
      <li>Hodgkin, A.L. & Huxley, A.F. (1952). "A Quantitative Description of Membrane Current and its Application to Conduction and Excitation in Nerve." <em>The Journal of Physiology</em>, 117(4), 500–544.</li>
      <li>Kandel, E.R., Schwartz, J.H., Jessell, T.M., Siegelbaum, S.A., & Hudspeth, A.J. (Eds.). (2012). <em>Principles of Neural Science</em> (5th ed.). McGraw-Hill.</li>
    </ul>
  );

  const limitations = (
    <ul className="text-sm space-y-1" style={{ color: 'var(--color-text-secondary)' }}>
      <li>• ILLUSTRATIVE MODEL: This is not a numerical Hodgkin-Huxley simulation. The trace shows approximate waveform shape only.</li>
      <li>• Real action potentials involve voltage-gated Na⁺ and K⁺ channel kinetics described by differential equations (Hodgkin & Huxley, 1952).</li>
      <li>• Timing, amplitude, and channel kinetics are simplified for clarity.</li>
      <li>• Species-specific and neuron-type-specific variations are not represented.</li>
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
        <ActionPotentialLab locale={locale} />
      </LabLayout>
      <Footer />
    </div>
  );
}
