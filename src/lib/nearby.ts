import data from '@/data/nearby.json';
import excursionData from '@/data/nearby-excursions.json';
import { routing } from '@/i18n/routing';
import { getBaseUrl } from '@/lib/env';

export const places = data;
export type Place = (typeof places)[number];

type Excursion = { source: string; booking: string; operator: string; steps: Record<keyof typeof copy, string[]> };
export const excursions: Record<string, Excursion | undefined> = excursionData;

export const excursionCopy = {
  es: { title: 'Termales, Nevado del Ruiz y fincas de café', source: 'Información del operador', booking: 'Consultar disponibilidad y reservas', route: 'Recorrido recomendado' },
  en: { title: 'Hot springs, Nevado del Ruiz and coffee farms', source: 'Operator information', booking: 'Check availability and book', route: 'Suggested itinerary' },
  zh: { title: '温泉、鲁伊斯雪山与乡村咖啡庄园', source: '运营方游览信息', booking: '查询名额与预约', route: '建议游览路线' },
};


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

const mapNames: Record<string, string> = {
  'estacion-ferrocarril': 'Antigua Estación del Ferrocarril, Universidad Autónoma de Manizales',
  'estacion-antigua-cable': 'Universidad Nacional sede El Cable, antigua estación del cable aéreo',
  'torre-de-chipre': 'Torre Panorámica de Chipre, Parque Observatorio',
  'parque-la-enea': 'Parque La Enea, El Sembrador',
  'museo-samoga': 'Museo Interactivo Samoga, Estadio Palogrande',
  'brisas-kumanday': 'Centro de Visitantes Brisas, Parque Nacional Natural Los Nevados',
  'catedral-manizales': 'Catedral Basílica Metropolitana Nuestra Señora del Rosario',
};

function mapDestination(place: Place) {
  return [mapNames[place.slug] ?? place.name.es, place.address, place.locality ?? 'Manizales', 'Caldas, Colombia'].join(', ');
}

export function placeMap(place: Place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapDestination(place))}`;
}

export function placeDirections(place: Place) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapDestination(place))}`;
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

export const corridorVisitorSource = 'https://visitmanizales.com/que-hacer-en-manizales/turismo-en-la-ciudad/catedral-corredor-polaco/';

export const visitorDetails: Record<string, { operator?: string; hours?: Translated; cost?: Translated }> = {
  'termales-tierra-viva': {
    cost: paid,
    hours: { es: 'Todos los días, 09:00–23:00', en: 'Daily, 09:00–23:00', zh: '每日 09:00–23:00' },
  },
  'termales-el-otono': { cost: paid },
  'termales-del-ruiz': {
    cost: paid,
    hours: { es: 'Pasadía, 08:00–18:00', en: 'Day visits, 08:00–18:00', zh: '温泉日游 08:00–18:00' },
  },
  'brisas-kumanday': {
    cost: { es: 'Entrada y seguro obligatorio. Consulta la tarifa por visitante y vehículo.', en: 'Admission and mandatory insurance. Check the rates for visitors and vehicles.', zh: '需付入园费并购买强制意外保险，出发前查询游客和车辆收费。' },
    hours: { es: '08:00–14:00. Última inducción a las 13:30.', en: '08:00–14:00. Last induction at 13:30.', zh: '08:00–14:00，最后一场入园说明 13:30。' },
  },
  'hacienda-venecia': { cost: paid },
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
  'catedral-manizales': {
    hours: { es: 'Corredor Polaco: salidas cada hora de 10:30 a 17:30, todos los días.', en: 'Polish Corridor: hourly departures from 10:30 to 17:30, daily.', zh: '波兰回廊导览每日 10:30–17:30，每小时一场。' },
    cost: { es: 'Corredor Polaco: 11.000 COP por persona según VisitManizales. Consulta la tarifa de taquilla.', en: 'Polish Corridor: COP 11,000 per person as listed by VisitManizales. Check the ticket desk rate.', zh: 'VisitManizales 列出的波兰回廊导览价为每人 11,000 哥伦比亚比索，购票时查看售票处当日价格。' },
  },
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
    'Gallinazo y La Esperanza son accesos distintos. Selecciona el punto exacto y confirma la vía con el operador antes de salir.',
    'Para la finca cafetera, usa el pin del operador y confirma el último tramo antes de salir de Manizales.',
  ],
  en: [
    'Plan the outing from the park or reserve entrance shown on the map. The ecoparks have entrances in different parts of the city, so choose a single forest for a half-day trip.',
    'In Chipre, use Avenida 12 de Octubre as your reference for the overlooks. For the bullring, use the Avenida Centenario entrance and plan that transfer separately.',
    'Avenida Santander is a useful reference for El Cable and Palogrande Stadium. For La Enea, Milán or Fátima, enter the exact destination and check the slope of the last stretch.',
    'Use Bolívar Square to orient yourself downtown. Streets meet on steep slopes here, so approach the building on the pavement for its listed address.',
    'Use Carrera 23 to orient yourself around Los Fundadores. Check the crossing for your park or venue before walking on to the next block.',
    'Gallinazo and La Esperanza are different approaches. Select the exact entrance and confirm the road with the operator before setting out.',
    'For the coffee farm, use the operator’s pin and confirm the final stretch before leaving Manizales.',
  ],
  zh: [
    '从地图标出的公园或保护区入口规划行程。各生态公园分布在不同片区，只有半天时，选一处森林游览最从容。',
    '奇普雷的观景点可沿 10 月 12 日大道找方向。去斗牛场请走百年大道一侧入口，单独安排这段交通。',
    '去索道片区或帕洛格兰德体育场，可用桑坦德大道找方向。去拉埃内亚、米兰或法蒂玛片区时，输入具体目的地，再看最后一段道路的坡度。',
    '在市中心用玻利瓦尔广场找方向。街路常在坡上交会，按所列门牌，从建筑所在一侧的人行道靠近。',
    '在创始人片区，可用 23 号路找方向。先确认通往所选公园或场馆的过街点，再步行去下一个路口。',
    '加利纳索和拉埃斯佩兰萨是不同的进场方向。出发前选定具体入口，并向运营方核对道路。',
    '参观咖啡庄园时使用庄园的定位，离开马尼萨莱斯之前先确认最后一段道路。',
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
