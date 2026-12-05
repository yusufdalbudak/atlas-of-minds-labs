import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LabLayout from '@/components/labs/LabLayout';
import { getLabBySlug, getAdjacentLabs } from '@/lib/labs-registry';

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lab = getLabBySlug('sodium-potassium-pump')!;
  const { prev, next } = getAdjacentLabs('sodium-potassium-pump');
  const title = locale === 'tr' ? lab.titleTr : lab.titleEn;
  const description = locale === 'tr' ? lab.descriptionTr : lab.descriptionEn;

  const references = (
    <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
      <li>Hodgkin, A.L. & Huxley, A.F. (1952). "A Quantitative Description of Membrane Current." <em>The Journal of Physiology</em>, 117(4), 500–544.</li>
    </ul>
  );

  const limitations = (
    <ul className="text-sm space-y-1" style={{ color: 'var(--color-text-secondary)' }}>
      <li>• Full interactive version coming in the next update.</li>
    </ul>
  );

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <Header />
      <LabLayout lab={lab} locale={locale} objective={description} background={description} references={references} limitations={limitations} prevLab={prev} nextLab={next}>
        <div className="p-8 rounded-lg border text-center" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            {locale === 'tr' ? 'Bu laboratuvar yakında yayınlanacak.' : 'This laboratory is coming soon.'}
          </p>
        </div>
      </LabLayout>
      <Footer />
    </div>
  );
}
