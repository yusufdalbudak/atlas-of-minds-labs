import { getTranslations } from 'next-intl/server';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const dynamic = "force-dynamic";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEn = locale === 'en';

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
          {isEn ? 'About Atlas of Minds Labs' : 'Atlas of Minds Labs Hakkında'}
        </h1>
        <div className="space-y-4 text-lg leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
          {isEn ? (
            <>
              <p>Atlas of Minds Labs is the interactive companion to the Atlas of Minds newsletter — a weekly publication exploring neuroscience, information theory, mathematics, artificial intelligence, and the deep structure of intelligent systems.</p>
              <p>Each lab corresponds to a newsletter issue and provides hands-on tools to explore the mathematical and scientific concepts discussed in that issue. All models include clearly labeled assumptions and limitations, and all references cite only real, published academic papers.</p>
              <p>Created by <strong>Yusuf Dalbudak</strong>, Pre-Sales & Cybersecurity Technical Consultant at CyberDistro / KAVI.</p>
            </>
          ) : (
            <>
              <p>Atlas of Minds Labs, nörobilim, bilgi teorisi, matematik, yapay zeka ve zeki sistemlerin derin yapısını keşfeden haftalık bir yayın olan Atlas of Minds bülteninin interaktif tamamlayıcısıdır.</p>
              <p>Her laboratuvar bir bülten sayısına karşılık gelir ve o sayıda tartışılan matematiksel ve bilimsel kavramları keşfetmek için uygulamalı araçlar sunar. Tüm modeller açıkça etiketlenmiş varsayımlar ve sınırlamalar içerir; tüm referanslar yalnızca gerçek, yayımlanmış akademik makaleleri alıntılar.</p>
              <p><strong>Yusuf Dalbudak</strong> tarafından oluşturulmuştur; CyberDistro / KAVI'de Pre-Sales & Cybersecurity Technical Consultant.</p>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
