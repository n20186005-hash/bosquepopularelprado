import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import DeepDive from '@/components/DeepDive';
import PlanYourVisit from '@/components/PlanYourVisit';
import DidYouKnow from '@/components/DidYouKnow';
import FAQ from '@/components/FAQ';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import MapEmbed from '@/components/MapEmbed';
import { NearbyPreview } from '@/components/Nearby';
import type { Locale } from '@/i18n/routing';
import Footer from '@/components/Footer';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Intro />
        <BasicInfo />
        <DeepDive />
        <PlanYourVisit />
        <DidYouKnow />
        <Gallery />
        <Reviews />
        <FAQ />
        <MapEmbed />
        <div className="mx-auto max-w-6xl px-4 py-5">
          <a className="flex min-h-12 items-center justify-center rounded-xl bg-nature-700 px-4 py-3 text-center text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current sm:w-fit"
            href={`/${locale}/manizales-travel-map`}>
            {({ zh: '马尼萨莱斯五条路线地图', en: 'Manizales map of five routes', es: 'Mapa de cinco rutas por Manizales' })[locale]} →
          </a>
        </div>
        <NearbyPreview locale={locale} />
      </main>
      <Footer />
    </>
  );
}
