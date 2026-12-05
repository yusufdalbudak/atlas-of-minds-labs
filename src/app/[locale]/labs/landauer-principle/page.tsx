import { getTranslations } from 'next-intl/server';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LabLayout from '@/components/labs/LabLayout';
import { getLabBySlug, getAdjacentLabs } from '@/lib/labs-registry';
import LandauerLab from '@/components/labs/LandauerLab';

export const dynamic = "force-dynamic";

export default async function LandauerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'landauer' });
  const lab = getLabBySlug('landauer-principle')!;
  const { prev, next } = getAdjacentLabs('landauer-principle');

  const references = (
    <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
      <li>Landauer, R. (1961). "Irreversibility and Heat Generation in the Computing Process." <em>IBM Journal of Research and Development</em>, 5(3), 183–191.</li>
      <li>Bennett, C.H. (1982). "The thermodynamics of computation—a review." <em>International Journal of Theoretical Physics</em>, 21(12), 905–940.</li>
    </ul>
  );

  const limitations = (
    <ul className="text-sm space-y-1" style={{ color: 'var(--color-text-secondary)' }}>
      <li>• The Landauer limit is a thermodynamic minimum, not a practical engineering target.</li>
      <li>• Reversible computation can in principle avoid Landauer erasure cost — but physical implementation remains challenging.</li>
      <li>• The 1 pJ/operation figure for CPUs is approximate and varies widely by process node and operation type.</li>
    </ul>
  );

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <Header />
      <LabLayout lab={lab} locale={locale} objective={t('objective')} background={t('background')} references={references} limitations={limitations} prevLab={prev} nextLab={next}>
        <LandauerLab locale={locale} />
      </LabLayout>
      <Footer />
    </div>
  );
}
