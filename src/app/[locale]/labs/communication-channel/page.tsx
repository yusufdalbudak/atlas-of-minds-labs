import { getTranslations } from 'next-intl/server';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LabLayout from '@/components/labs/LabLayout';
import { getLabBySlug, getAdjacentLabs } from '@/lib/labs-registry';
import CommunicationChannelLab from '@/components/labs/CommunicationChannelLab';

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lab = getLabBySlug('communication-channel')!;
  const { prev, next } = getAdjacentLabs('communication-channel');

  const references = (
    <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
      <li>Shannon, C.E. (1948). "A Mathematical Theory of Communication." <em>Bell System Technical Journal</em>, 27(3), 379–423.</li>
    </ul>
  );

  const limitations = (
    <ul className="text-sm space-y-1" style={{ color: 'var(--color-text-secondary)' }}>
      <li>• This is a simplified interactive model for educational purposes.</li>
    </ul>
  );

  const title = locale === 'tr' ? lab.titleTr : lab.titleEn;
  const description = locale === 'tr' ? lab.descriptionTr : lab.descriptionEn;

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <Header />
      <LabLayout lab={lab} locale={locale} objective={description} background={description} references={references} limitations={limitations} prevLab={prev} nextLab={next}>
        <CommunicationChannelLab locale={locale} />
      </LabLayout>
      <Footer />
    </div>
  );
}
