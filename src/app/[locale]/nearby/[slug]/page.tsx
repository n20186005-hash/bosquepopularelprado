import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { contentWidth, guideHeading, NearbyLinks } from '@/components/Nearby';
import type { Locale } from '@/i18n/routing';
import { getBaseUrl } from '@/lib/env';
import { copy, corridorVisitorSource, excursionCopy, excursions, guideFaq, guideUrl, nearbyAlternates, placeDirections, placeMap, places, routeNotes, visitorDetails } from '@/lib/nearby';

import { planLabels, visitorPlans, visitProfile } from '@/lib/nearby-planning';
import { additionalPhotoSlugs, confirmedManagement, editorialByPlace, editorialCopy } from '@/lib/nearby-editorial';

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
  const directions = placeDirections(place);
  const edit = editorialByPlace[slug][locale];
  const section = editorialCopy[locale];
  const labels = planLabels[locale];
  const plan = visitorPlans[slug];
  const localPlan = plan.text[locale];
  const profile = visitProfile(plan, locale);
  const photo = `/nearby/${slug}.webp`;
  const guidePage = `${guideUrl}#page=${place.guidePage}`;
  const details = visitorDetails[slug];
  const excursion = excursions[slug];
  const excursionText = excursionCopy[locale];
  const location = place.locality ?? 'Manizales';
  const source = excursion?.source ?? guidePage;
  const management = confirmedManagement[slug];
  const manager = management?.name ?? excursion?.operator ?? details?.operator;
  const managementLabel = section[management?.role ?? 'operator'];
  const sourceLabel = excursion ? excursionText.source : t.guide;
  const infoLink = slug === 'catedral-manizales' ? corridorVisitorSource : excursion?.booking ??
    (plan.kind === 'church' || plan.kind === 'venue' ? management?.source : undefined) ?? source;
  const hoursText = details?.hours?.[locale] ?? ({
    church: labels.churchHours,
    venue: labels.eventHours,
    square: labels.publicHours,
    exterior: labels.publicHours,
    thermal: labels.dayVisit,
  } as Partial<Record<typeof plan.kind, string>>)[plan.kind] ?? labels.schedule;
  const priceText = details?.cost?.[locale] ?? profile.access;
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
    [labels.type, profile.name],
    [labels.duration, `${plan.minutes} ${labels.minutes}`],
    [t.place, `${location}, Caldas`],
    [managementLabel, management?.role === 'origin' ? undefined : manager],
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
            <p className="text-xl font-medium">{profile.name}</p>
            <p>{place.address} · {location}, Caldas</p>
            {details?.hours && <p>{details.hours[locale]}</p>}
            <a href={map} className="block w-fit underline">{t.readReviews}</a>
            <a className="inline-block rounded-lg bg-white px-4 py-2 font-semibold text-nature-900" href={map}>{t.map}</a>
          </div>
        </div>
        <div className={`${contentWidth} grid gap-8 py-10 lg:grid-cols-[2fr_1fr]`}>
          <article className="space-y-8">
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold">{labels.explore}</h2>
              <p className="text-lg leading-relaxed">{place.intro[locale]}</p>
            </section>
            <section className="space-y-3 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 sm:p-6">
              <h2 className="font-display text-2xl font-semibold">{section.about}</h2>
              {manager && (
                <div className="space-y-1">
                  <h3 className="font-semibold">{section.management}</h3>
                  <p>{managementLabel} · <strong>{manager}</strong></p>
                  <a href={management?.source ?? source} className="inline-block underline">{section.managementSource}</a>
                </div>
              )}
            </section>
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold">{labels.plan}</h2>
              <p>{localPlan.plan}</p>
              <p>{labels.duration} · {plan.minutes} {labels.minutes}</p>
            </section>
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
              <h2 className="font-display text-2xl font-semibold">{t.hours}</h2>
              <p>{hoursText}</p>
              <a href={infoLink} className="inline-block underline">{labels.book}</a>
            </section>
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold">{labels.access}</h2>
              <p>{priceText}</p>
              {excursion && <a href={excursion.booking} className="inline-block underline">{excursionText.booking}</a>}
              {slug === 'catedral-manizales' && <a href={infoLink} className="inline-block underline">VisitManizales</a>}
            </section>
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold">{t.transport}</h2>
              <p>{routeNotes[locale][place.route]}</p>
              <p>{t.addressTip}</p>
              <a href={directions} className="inline-block underline">{section.directions}</a>
            </section>
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold">{labels.appeal}</h2>
              <p className="leading-relaxed">{edit.background}</p>
            </section>
            <section className="space-y-3">
              <h2 className="font-display text-2xl font-semibold">{section.walk}</h2>
              <ol className="list-decimal space-y-2 pl-6">
                {excursion ? excursion.steps[locale].map((step) => <li key={step}>{step}</li>) : (
                  <>
                    <li>{section.arrive} · <a href={directions} className="underline">{place.address}</a></li>
                    <li>{localPlan.plan} <a href="#photo-spots" className="underline">{section.photo}</a></li>
                    <li>{section.finish} {related[0] && <Link className="underline" href={`/${locale}/nearby/${related[0].slug}`}>{related[0].name[locale]}</Link>}</li>
                  </>
                )}
              </ol>
            </section>
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold">{labels.rules}</h2>
              <p>{profile.rules}</p>
            </section>
            <section id="photo-spots" className="scroll-mt-20 space-y-2">
              <h2 className="font-display text-2xl font-semibold">{section.photo}</h2>
              <p>{edit.photo}</p>
            </section>
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold">{labels.stay}</h2>
              <p>{profile.stay}</p>
            </section>
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold">{t.reviews}</h2>
              <a href={map} className="inline-block underline">{t.readReviews}</a>
            </section>
            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold">{labels.arrival}</h2>
              <p>{place.address} · {location}, Caldas</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <a className="underline" href={map}>{t.map}</a>
                <a className="underline" href={directions}>{section.directions}</a>
              </div>
            </section>
            <section className="space-y-3">
              <h2 className="font-display text-2xl font-semibold">{faq.title}</h2>
              <dl className="space-y-4">
                <div>
                  <dt className="font-semibold">{localPlan.question}</dt>
                  <dd>{localPlan.answer}</dd>
                </div>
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
                <div>
                  <dt className="font-semibold">{section.access}</dt>
                  <dd><a href={directions} className="underline">{place.address}</a>{excursion && <> · <a href={excursion.booking} className="underline">{excursionText.booking}</a></>}</dd>
                </div>
                <div>
                  <dt className="font-semibold">{section.photos}</dt>
                  <dd><a href="#photo-spots" className="underline">{section.photo}</a></dd>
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
          <div className="self-start space-y-5">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} alt={placeName} className="w-full rounded-xl" />
            <figcaption className="mt-2 text-sm text-[var(--text-secondary)]"><a className="underline" href={photoSource}>{photoCredit}</a></figcaption>
          </figure>
          {additionalPhotoSlugs.has(slug) && (
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/nearby/${slug}-02.webp`} alt={placeName} loading="lazy" className="w-full rounded-xl" />
              <figcaption className="mt-2 text-sm text-[var(--text-secondary)]"><a className="underline" href={photoSource}>{photoCredit}</a></figcaption>
            </figure>
          )}
          </div>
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
