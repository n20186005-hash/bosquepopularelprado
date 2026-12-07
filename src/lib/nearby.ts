import data from '@/data/nearby.json';
import { routing } from '@/i18n/routing';
import { getBaseUrl } from '@/lib/env';

export const places = data;
export type Place = (typeof places)[number];

export const copy = {
  es: {
    nearby: 'Qué visitar cerca del Bosque Popular El Prado', all: 'Ver todos los lugares',
    summary: 'Parques, miradores y patrimonio de Manizales para combinar con tu visita al Bosque Popular El Prado.',
    home: 'Bosque Popular El Prado', info: 'Información para la visita', address: 'Dirección',
    place: 'Sector', transport: 'Cómo llegar', map: 'Ver en Google Maps',
    guide: 'Guía turística de Manizales', reviews: 'Valoraciones de visitantes',
    readReviews: 'Consultar la puntuación y opiniones recientes en Google Maps',
    photos: 'Fotografía de la guía turística de Manizales', related: 'Sigue explorando Manizales',
    operator: 'Administración', hours: 'Horario', cost: 'Entrada',
    addressTip: 'Abre el mapa de este lugar y selecciona el punto de partida para comparar recorridos en transporte y a pie.',
  },
  en: {
    nearby: 'Places to visit near Bosque Popular El Prado', all: 'See all places',
    summary: 'Pair Bosque Popular El Prado with parks, overlooks and heritage sites around Manizales.',
    home: 'Bosque Popular El Prado', info: 'Visitor information', address: 'Address',
    place: 'Area', transport: 'Getting there', map: 'Open in Google Maps',
    guide: 'Manizales visitor guide', reviews: 'Visitor ratings and reviews',
    readReviews: 'See the latest rating and visitor reviews on Google Maps',
    photos: 'Photograph from the Manizales visitor guide', related: 'More places in Manizales',
    operator: 'Operator', hours: 'Hours', cost: 'Admission',
    addressTip: 'Open the map for this place and set your starting point to compare transport and walking routes.',
  },
  zh: {
    nearby: '普拉多大众森林公园周边景点', all: '查看全部周边景点',
    summary: '把普拉多大众森林公园和马尼萨莱斯的步道、观景台或历史建筑安排在同一次旅行里。',
    home: '普拉多大众森林公园', info: '游览基础信息', address: '地址',
    place: '所在地区', transport: '交通指南', map: '在 Google 地图查看',
    guide: '马尼萨莱斯旅游指南', reviews: '游客评分与评价',
    readReviews: '在 Google 地图查看最新评分与游客评价',
    photos: '照片来自马尼萨莱斯旅游指南', related: '继续探索马尼萨莱斯',
    operator: '管理主体', hours: '开放时间', cost: '门票',
    addressTip: '打开此景点的地图并选择出发点，即可对比乘车和步行路线。',
  },
};

export const guideUrl = 'https://feriademanizales.gov.co/wp-content/uploads/2025/12/Guia-de-Viaje-MZL-31-12-25-1.pdf';

export function placeMap(place: Place) {
  const query = [place.name.es.split(/ y | \(/)[0], place.address, 'Manizales, Caldas, Colombia'].join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function nearbyAlternates(path: string): Record<string, string> {
  const base = getBaseUrl();
  return {
    ...Object.fromEntries(routing.locales.map((locale) => [locale, `${base}/${locale}${path}`])),
    'x-default': `${base}/${routing.defaultLocale}${path}`,
  };
}

const free = { es: 'Gratis', en: 'Free', zh: '免费' };
const paid = { es: 'De pago', en: 'Paid admission', zh: '付费入场' };
const ecoparks = 'Promotora de Eventos y Turismo de Manizales';
type Translated = Record<keyof typeof copy, string>;

export const visitorDetails: Record<string, { operator?: string; hours?: Translated; cost?: Translated }> = {
  yarumos: {
    operator: ecoparks, cost: free,
    hours: { es: 'Martes a domingo y festivos, 08:30–17:00', en: 'Tuesday to Sunday and public holidays, 08:30–17:00', zh: '周二至周日及公共假日 08:30–17:00' },
  },
  'alcazares-arenillo': {
    operator: ecoparks, cost: free,
    hours: { es: 'Todos los días, 07:00–16:00', en: 'Daily, 07:00–16:00', zh: '每日 07:00–16:00' },
  },
  'recinto-del-pensamiento': { operator: 'Corporación para el Desarrollo de Caldas', cost: paid },
  'rio-blanco': {
    cost: { es: 'Según el servicio, con reserva previa', en: 'Price depends on the service. Advance booking required.', zh: '按所选服务收费，需预约。' },
  },
  'torre-de-chipre': { cost: { es: 'Subida a la torre de pago', en: 'Paid access to the tower', zh: '登塔需购票' } },
  'parque-de-la-mujer': {
    cost: free,
    hours: { es: 'Todos los días, 06:00–18:00', en: 'Daily, 06:00–18:00', zh: '每日 06:00–18:00' },
  },
  'mirador-de-niza': { cost: free },
  'palacio-gobernacion': { operator: 'Gobernación de Caldas' },
  'edificio-sanz': { operator: 'Dirección de Impuestos y Aduanas Nacionales (DIAN)' },
  'estacion-ferrocarril': { operator: 'Universidad Autónoma de Manizales' },
  'estacion-antigua-cable': { operator: 'Universidad Nacional de Colombia, Sede Manizales' },
  'palacio-bellas-artes': { operator: 'Universidad de Caldas' },
  'museo-universidad-caldas': {
    operator: 'Universidad de Caldas', cost: free,
    hours: { es: 'Martes a viernes, 09:00–18:00. Sábados y domingos, 10:00–16:00.', en: 'Tuesday to Friday, 09:00–18:00. Saturday and Sunday, 10:00–16:00.', zh: '周二至周五 09:00–18:00。周六及周日 10:00–16:00。' },
  },
  'museo-samoga': { operator: 'Universidad Nacional de Colombia, Sede Manizales' },
  'banco-republica-centro-cultural': {
    operator: 'Banco de la República',
    hours: { es: 'Lunes a viernes, 08:30–18:00. Sábados, 09:00–13:00.', en: 'Monday to Friday, 08:30–18:00. Saturday, 09:00–13:00.', zh: '周一至周五 08:30–18:00。周六 09:00–13:00。' },
  },
};

export const routeNotes: Record<keyof typeof copy, string[]> = {
  es: [
    'Planifica esta salida desde la entrada del parque o reserva indicada en el mapa. Los accesos de los ecoparques quedan en distintos sectores: elige un solo bosque si dispones de media jornada.',
    'En Chipre, la Avenida 12 de Octubre sirve de referencia para los miradores. Para la Plaza de Toros, usa el acceso de la Avenida Centenario y organiza el traslado por separado.',
    'Avenida Santander es una referencia para El Cable y el Estadio Palogrande. Para La Enea, Milán o Fátima, introduce el destino exacto y revisa la pendiente del último tramo.',
    'Usa Plaza Bolívar como punto de orientación en el centro. Las carreras y las calles se cruzan en pendiente, de modo que conviene acercarse al edificio por la acera de su propia dirección.',
    'Toma como referencia la Carrera 23 en el sector de Los Fundadores. Comprueba el cruce hacia el parque o equipamiento elegido antes de seguir por la siguiente cuadra.',
  ],
  en: [
    'Plan the outing from the park or reserve entrance shown on the map. The ecoparks have entrances in different parts of the city, so choose a single forest for a half-day trip.',
    'In Chipre, use Avenida 12 de Octubre as your reference for the overlooks. For the bullring, use the Avenida Centenario entrance and plan that transfer separately.',
    'Avenida Santander is a useful reference for El Cable and Palogrande Stadium. For La Enea, Milán or Fátima, enter the exact destination and check the slope of the last stretch.',
    'Use Bolívar Square to orient yourself downtown. Streets meet on steep slopes here, so approach the building on the pavement for its listed address.',
    'Use Carrera 23 to orient yourself around Los Fundadores. Check the crossing for your park or venue before walking on to the next block.',
  ],
  zh: [
    '从地图标出的公园或保护区入口规划行程。各生态公园分布在不同片区，只有半天时，选一处森林游览最从容。',
    '奇普雷的观景点可沿 10 月 12 日大道找方向。去斗牛场请走百年大道一侧入口，单独安排这段交通。',
    '去索道片区或帕洛格兰德体育场，可用桑坦德大道找方向。去拉埃内亚、米兰或法蒂玛片区时，输入具体目的地，再看最后一段道路的坡度。',
    '在市中心用玻利瓦尔广场找方向。街路常在坡上交会，按所列门牌，从建筑所在一侧的人行道靠近。',
    '在创始人片区，可用 23 号路找方向。先确认通往所选公园或场馆的过街点，再步行去下一个路口。',
  ],
};

export const guideFaq = {
  es: {
    title: 'Preguntas frecuentes',
    first: '¿Por dónde empiezo la visita?',
    access: '¿Dónde se consulta la entrada o el horario?',
    accessAnswer: 'Consulta la ficha en la guía de Manizales antes de salir. Si vas a un recinto con recorrido guiado, elige primero la sesión y luego organiza el traslado.',
    combo: '¿Qué otra parada puedo combinar en el viaje?',
  },
  en: {
    title: 'Frequently asked questions',
    first: 'Where should I start my visit?',
    access: 'Where can I check admission and hours?',
    accessAnswer: 'Check the listing in the Manizales visitor guide before setting out. For a guided venue, choose a session first and then plan your transport.',
    combo: 'What other stop can I pair with this visit?',
  },
  zh: {
    title: '常见问题',
    first: '游览从哪里开始？',
    access: '在哪里查开放时间和门票？',
    accessAnswer: '出发前查看马尼萨莱斯旅游指南的该景点条目。要参加导览时，先选好场次再安排交通。',
    combo: '这次行程还可以搭配哪个景点？',
  },
};
