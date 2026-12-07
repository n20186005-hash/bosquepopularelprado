import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { contentWidth, guideHeading, NearbyLinks } from '@/components/Nearby';
import type { Locale } from '@/i18n/routing';
import { copy, excursionCopy, excursions, nearbyAlternates, places } from '@/lib/nearby';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = copy[locale];
  const languages = nearbyAlternates('/nearby');
  return {
    title: t.nearby,
    description: t.summary,
    alternates: { canonical: languages[locale], languages },
    openGraph: { title: t.nearby, description: t.summary, url: languages[locale] },
  };
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = copy[locale];
  return (
    <>
      <Header />
      <main>
        <div className="bg-nature-900 pt-28 pb-12 text-white">
          <div className={`${contentWidth} space-y-4`}>
            <h1 className={guideHeading}>{t.nearby}</h1>
            <p>{t.summary}</p>
          </div>
        </div>
        <div className={`${contentWidth} py-10`}>
          <section className="mb-10 space-y-5">
            <h2 className={guideHeading}>{excursionCopy[locale].title}</h2>
            <NearbyLinks locale={locale} items={places.filter(({ slug }) => excursions[slug])} />
          </section>
          <section className="space-y-5">
            <h2 className={guideHeading}>{t.related}</h2>
            <NearbyLinks locale={locale} items={places.filter(({ slug }) => !excursions[slug])} />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
