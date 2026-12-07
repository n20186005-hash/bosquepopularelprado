import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { contentWidth, guideHeading, NearbyLinks } from '@/components/Nearby';
import type { Locale } from '@/i18n/routing';
import { getBaseUrl } from '@/lib/env';
import { copy, excursionCopy, excursions, guideFaq, guideUrl, nearbyAlternates, placeMap, places, routeNotes, visitorDetails } from '@/lib/nearby';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = places.find((item) => item.slug === slug);
  if (!place) notFound();
  const languages = nearbyAlternates(`/nearby/${slug}`);
  const title = `${place.name[locale]} · Manizales`;
  const description = place.intro[locale];
  return {
    title, description,
    alternates: { canonical: languages[locale], languages },
    openGraph: { title, description, url: languages[locale], images: [`/nearby/${slug}.webp`] },
  };
}

export default async function PlacePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const place = places.find((item) => item.slug === slug);
  if (!place) notFound();
  const t = copy[locale];
  const placeName = place.name[locale];
  const map = placeMap(place);
  const photo = `/nearby/${slug}.webp`;
  const guidePage = `${guideUrl}#page=${place.guidePage}`;
  const details = visitorDetails[slug];
  const excursion = excursions[slug];
  const excursionText = excursionCopy[locale];
  const location = place.locality ?? 'Manizales';
  const source = excursion?.source ?? guidePage;
  const sourceLabel = excursion ? excursionText.source : t.guide;
  const photoSource = place.guidePage ? guidePage : source;
  const photoCredit = slug === 'brisas-kumanday' ? 'Magda Ximena Acevedo · Parques Nacionales Naturales de Colombia' :
    slug === 'hacienda-venecia' ? 'Hacienda Venecia' : t.photos;
  const faq = guideFaq[locale];
  const base = getBaseUrl();
  const related = places.filter((item) =>
    item.slug !== slug && (item.route === place.route ||
      (slug === 'hacienda-venecia' && ['rio-blanco', 'recinto-del-pensamiento'].includes(item.slug))),
  ).slice(0, 3);
  const facts = [
    [t.address, place.address],
    [t.place, `${location}, Caldas`],
    [t.operator, excursion?.operator ?? details?.operator],
    [t.hours, details?.hours?.[locale]],
    [t.cost, details?.cost?.[locale]],
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristAttraction',
        name: placeName,
        description: place.intro[locale],
        url: `${base}/${locale}/nearby/${slug}`,
        image: `${base}${photo}`,
        hasMap: map,
        address: {
          '@type': 'PostalAddress',
          streetAddress: place.address,
          addressLocality: location,
          addressRegion: 'Caldas',
          addressCountry: 'CO',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          [t.home, `${base}/${locale}`],
          [t.nearby, `${base}/${locale}/nearby`],
          [placeName, `${base}/${locale}/nearby/${slug}`],
        ].map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item })),
      },
    ],
  };

  return (
    <>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        <div className="relative isolate overflow-hidden bg-nature-900 text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-nature-900/80" />
          <div className={`${contentWidth} space-y-4 pt-28 pb-14`}>
            <Link href={`/${locale}/nearby`} className="underline">{t.nearby}</Link>
            <h1 className={guideHeading}>{placeName}</h1>
            <p>{place.address} · {location}, Caldas</p>
            {details?.hours && <p>{details.hours[locale]}</p>}
            <a className="inline-block rounded-lg bg-white px-4 py-2 font-semibold text-nature-900" href={map}>{t.map}</a>
          </div>
        </div>
        <div className={`${contentWidth} grid gap-8 py-10 lg:grid-cols-[2fr_1fr]`}>
          <article className="space-y-8">
            <p className="text-lg leading-relaxed">{place.intro[locale]}</p>
            <section>
              <h2 className="mb-4 font-display text-2xl font-semibold">{t.info}</h2>
              <dl className="divide-y divide-[var(--border-color)] rounded-xl border border-[var(--border-color)] px-4">
                {facts.map(([label, value]) => value && (
                  <div key={label} className="grid gap-1 py-3 sm:grid-cols-[1fr_2fr]">
                    <dt className="font-semibold">{label}</dt><dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <a href={source} className="mt-3 inline-block underline">{sourceLabel}</a>
              {excursion && <p className="mt-3"><a href={excursion.booking} className="font-semibold underline">{excursionText.booking}</a></p>}
            </section>
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold">{t.transport}</h2>
              <p>{routeNotes[locale][place.route]}</p>
              <p>{t.addressTip}</p>
              <a href={map} className="inline-block underline">{t.map}</a>
            </section>
            {excursion && (
              <section className="space-y-3">
                <h2 className="font-display text-2xl font-semibold">{excursionText.route}</h2>
                <ol className="list-decimal space-y-2 pl-6">
                  {excursion.steps[locale].map((step) => <li key={step}>{step}</li>)}
                </ol>
              </section>
            )}
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold">{t.reviews}</h2>
              <a href={map} className="inline-block underline">{t.readReviews}</a>
            </section>
            <section className="space-y-3">
              <h2 className="font-display text-2xl font-semibold">{faq.title}</h2>
              <dl className="space-y-4">
                <div>
                  <dt className="font-semibold">{faq.first}</dt>
                  <dd>{place.address}. {routeNotes[locale][place.route]}</dd>
                </div>
                <div>
                  <dt className="font-semibold">{faq.access}</dt>
                  <dd>
                    {[details?.hours?.[locale], details?.cost?.[locale]].filter(Boolean).join(' · ') || (excursion ? excursionText.booking : faq.accessAnswer)}
                    {' '}<a href={source} className="underline">{sourceLabel}</a>
                  </dd>
                </div>
                {related.length > 0 && (
                  <div>
                    <dt className="font-semibold">{faq.combo}</dt>
                    <dd>{related.map((item, index) => (
                      <span key={item.slug}>
                        {index > 0 && ' · '}
                        <Link href={`/${locale}/nearby/${item.slug}`} className="underline">{item.name[locale]}</Link>
                      </span>
                    ))}</dd>
                  </div>
                )}
              </dl>
            </section>
          </article>
          <figure className="self-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} alt={placeName} className="w-full rounded-xl" />
            <figcaption className="mt-2 text-sm text-[var(--text-secondary)]"><a className="underline" href={photoSource}>{photoCredit}</a></figcaption>
          </figure>
        </div>
        <section className={`${contentWidth} space-y-5 pb-12`}>
          <h2 className="font-display text-2xl font-semibold">{t.related}</h2>
          <NearbyLinks locale={locale} items={related} />
        </section>
      </main>
      <Footer />
    </>
  );
}
