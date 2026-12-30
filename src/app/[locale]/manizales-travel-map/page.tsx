import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Locale } from '@/i18n/routing';
import { nearbyAlternates, places, guideUrl, corridorVisitorSource } from '@/lib/nearby';
import content from './guide.json';
import styles from './guide.module.css';

type Props = { params: Promise<{ locale: Locale }> };
const stayUrl = 'https://hk.trip.com/hotels/detail/?cityId=5385&hotelId=47662377&Allianceid=7974128&SID=339471490&trip_sub1=&trip_sub3=D22932723';
const colors = ["#933c2c","#176349","#185e96","#663a88","#824810"];
const stops = ["palacio-gobernacion","plaza-bolivar","catedral-manizales","yarumos","","recinto-del-pensamiento","parque-del-agua","torre-de-chipre","monumento-colonizadores","estacion-antigua-cable","torre-herveo","","plaza-de-mercado","plaza-de-toros","hacienda-venecia"];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { seo: title, description, title: cover } = content[locale];
  const languages = nearbyAlternates('/manizales-travel-map');
  const canonical = languages[locale];
  return {
    title, description, alternates: { canonical, languages },
    openGraph: { title: cover, description, url: canonical, type: 'article' },
  };
}

export default async function TravelMap({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = content[locale];
  const { stay } = t;
  const points = stops.map(slug => {
    const place = places.find(item => item.slug === slug);
    return { name: place ? place.name[locale] : t.park, href: '/' + locale + (slug ? '/nearby/' + slug : '') };
  });
  const sources = [
    [corridorVisitorSource],
    ['https://visitmanizales.com/que-hacer-en-manizales/turismo-rural/red-de-ecoparques/ecoparque-los-yarumos/', 'https://www.recintodelpensamiento.com/faq/'],
    ['https://visitmanizales.com/que-hacer-en-manizales/turismo-en-la-ciudad/chipre/'],
    ['https://centrodeinformacion.manizales.gov.co/alcaldia-de-manizales-a-traves-del-programa-de-partidas-globales-fortalece-la-red-de-ecoparques/', 'https://centrodeinformacion.manizales.gov.co/wp-content/uploads/2023/05/GUIA-TURISTICA-Final-1_compressed.pdf#page=4'],
    [locale === 'es' ? 'https://haciendavenecia.com/coffee-tour-shared-spanish/' : 'https://haciendavenecia.com/coffee-tour-shared-english/'],
  ];
  return <>
    <Header />
    <main className={styles.guide}>
      <div className="bg-nature-900 pt-28 pb-12 text-white">
        <div className={styles.wrap}>
          <p>{t.area}</p>
          <h1 className="font-display text-3xl sm:text-5xl my-5">{t.title}</h1>
          <p>{t.intro}</p>
        </div>
      </div>
      <div className={styles.wrap}>
        <div className={styles.overview}>
          <figure style={{ minWidth: 0, maxWidth: '100%' }}>
            <p id="map-controls" className="text-sm">
              {({
                zh: '小屏幕上可左右滑动地图，或按 Tab 键聚焦地图后用左右方向键滚动。',
                en: 'On small screens, swipe across the map or press Tab to focus it and use the left and right arrow keys.',
                es: 'En pantallas pequeñas, desliza el mapa hacia los lados o pulsa Tab para enfocarlo y usa las flechas izquierda y derecha.',
              })[locale]}
            </p>
            <div
              role="region"
              aria-label={t.title}
              aria-describedby="map-controls"
              tabIndex={0}
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
              style={{ maxWidth: '100%', overflowX: 'auto' }}
            >
              <img src="/manizales-travel-map.svg" width="620" height="560" style={{ minWidth: 380 }} alt={t.title + ' · ' + t.caption} />
            </div>
            <figcaption>{t.caption}</figcaption>
          </figure>
          <nav aria-label={t.index}>
            <h2>{t.index}</h2>
            {t.routes.map((route, i) => <a key={route.name} href={'#route-' + i} style={{borderLeftColor: colors[i]}}>
              <strong>{i + 1}. {route.name} · {route.total}</strong><br />
              {points.slice(i * 3, i * 3 + 3).map((point, j) => (i * 3 + j + 1) + ' ' + point.name).join(' → ')}
            </a>)}
          </nav>
        </div>
        <p>{t.time}</p>
        {t.routes.map((route, i) => <section key={route.name} id={'route-' + i}>
          <h2><span style={{background: colors[i]}}>{i + 1}</span> {route.name}</h2>
          <strong>{route.total}</strong>
          <p>{route.lead}</p>
          <ol start={i * 3 + 1}>
            {route.visits.map((visit,j) => {
              const point = points[i * 3 + j];
              return <li key={visit}>
                <a href={point.href}>{point.name}</a>
                <p>{visit}</p>
                {i === 4 && stops[i * 3 + j] === 'hacienda-venecia' && (
                  <div className={styles.stay}>
                    <h3>{stay.heading}</h3>
                    <p>{stay.plan}</p>
                    <p>{stay.separate}</p>
                    <p id="stay-disclosure">{stay.disclosure}</p>
                    <a className={styles.stayAction} href={stayUrl} rel="sponsored" aria-describedby="stay-disclosure">
                      {stay.action}
                    </a>
                    <p>{stay.data}</p>
                    <div className={styles.stayPolicies}>
                      <a href={`/${locale}/privacy-policy`}>{stay.sitePrivacy}</a>
                      <a href={stay.privacyUrl}>{stay.providerPrivacy}</a>
                      <a href={stay.termsUrl}>{stay.providerTerms}</a>
                    </div>
                  </div>
                )}
              </li>;
            })}
          </ol>
          <p>{route.advice}</p>
          <div>{t.check} · {sources[i].map(url => <a key={url} href={url}>{new URL(url).hostname}{url.includes('.pdf') ? ' (PDF)' : ''}</a>)}</div>
        </section>)}
        <section>
          <h2>{t.tips}</h2>
          {t.notes.map(note => <p key={note}>{note}</p>)}
          <a href={guideUrl}>Manizales (PDF)</a>
          <a href="https://colombia.travel/es/informacion-practica/acerca-de-colombia">Colombia Travel</a>
          <a href="https://centrodeinformacion.manizales.gov.co/secretaria-de-salud-dispone-de-la-linea-123-opcion-2-para-todos-las-emergencias-medicas-de-los-manizalenos/">Manizales · 123</a>
        </section>
        <section>
          <h2>{t.faq}</h2>
          {t.questions.map(([question, answer]) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}
          <a href={'/' + locale + '/nearby'}>{t.nearby}</a>
        </section>
      </div>
    </main>
    <Footer />
  </>;
}
