import Link from 'next/link';
import type { Locale } from '@/i18n/routing';
import { copy, excursionCopy, places, type Place } from '@/lib/nearby';

export const contentWidth = 'max-w-6xl mx-auto px-4 sm:px-6';
export const guideHeading = 'font-display text-3xl sm:text-4xl font-semibold';

export function NearbyLinks({ locale, items }: { locale: Locale; items: Place[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((place) => (
        <li key={place.slug} className="rounded-xl overflow-hidden border border-[var(--border-color)] bg-[var(--card-bg)]">
          <Link href={`/${locale}/nearby/${place.slug}`} className="block hover:underline">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/nearby/${place.slug}.webp`} alt={place.name[locale]} loading="lazy" className="aspect-[16/9] w-full object-cover" />
            <h3 className="px-4 pt-4 font-display text-xl font-semibold">{place.name[locale]}</h3>
            <p className="px-4 pb-4 pt-1 text-sm text-[var(--text-secondary)]">{place.address}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function NearbyPreview({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section id="nearby" className={`${contentWidth} space-y-5 py-12`}>
      <h2 className={guideHeading}>{t.nearby}</h2>
      <p className="text-[var(--text-secondary)]">{t.summary}</p>
      <NearbyLinks locale={locale} items={places.slice(0, 3)} />
      <div className="space-y-2">
        <h3 className="font-display text-xl font-semibold">{excursionCopy[locale].title}</h3>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {['termales-tierra-viva', 'brisas-kumanday', 'hacienda-venecia'].map((slug) => {
            const place = places.find((item) => item.slug === slug);
            return place && <li key={slug}><Link className="underline" href={`/${locale}/nearby/${slug}`}>{place.name[locale]}</Link></li>;
          })}
        </ul>
      </div>
      <Link className="inline-block font-semibold underline" href={`/${locale}/nearby`}>{t.all}</Link>
    </section>
  );
}
