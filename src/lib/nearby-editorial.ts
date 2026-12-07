import editorial from '@/data/nearby-editorial.json';
import type { Locale } from '@/i18n/routing';

type EditorialEntry = Record<Locale, { background: string; photo: string }>;

export const editorialByPlace: Record<string, EditorialEntry> = editorial;

const city = 'Alcaldía de Manizales';
const tourism = 'Promotora de Eventos y Turismo de Manizales';
const operations = 'https://promotoraeventosyturismo.gov.co/wp-content/uploads/2020/04/Informe-de-Gestion-Promotora-2025-VF.pdf#page=74';
const maintenance = 'https://manizales.gov.co/wp-content/uploads/2025/01/4.INFORME_DE_GESTION_RENDICION_DE_CUENTAS.pdf#page=282';
const publicSpaces = 'https://manizales.gov.co/RecursosAlcaldia/201512232000439309.pdf#page=74';
const churches = 'https://arquidiocesisdemanizales.com/parroquias/catedral-nuestra-senora-del-rosario/';

export const confirmedManagement: Record<string, { name: string; source: string; role?: 'maintenance' | 'publicSpace' | 'events' | 'restoration' | 'owner' | 'conservation' | 'origin' }> = {
  'rio-blanco': { name: 'Corpocaldas', source: 'https://filedn.com/ld7H5po5QNfB2tIYyyCQhm7/Gonzalo-public/PDF/Plan_Manejo_%20Reserva%20Rio%20Blanco.pdf#page=67', role: 'conservation' },
  'parque-la-enea': { name: city, source: 'https://centrodeinformacion.manizales.gov.co/desde-hoy-abierto-el-parque-de-la-enea-espacio-para-el-encuentro-y-la-sostenibilidad/', role: 'publicSpace' },
  'torre-herveo': { name: 'Universidad Nacional de Colombia, Sede Manizales', source: 'https://archivo.lapatria.com/manizales/restauracion-la-altura-del-patrimonio-en-la-sede-de-la-escuela-de-arquitectura-y-urbanismo?qt-qt_3_lomas=1', role: 'conservation' },
  'mirador-de-niza': { name: 'Aguas de Manizales', source: 'https://manizales.gov.co/wp-content/uploads/Informe-Manizales-M%C3%A1s-Oportunidades-2016-2019.pdf#page=67', role: 'origin' },
  yarumos: { name: tourism, source: operations },
  'alcazares-arenillo': { name: tourism, source: operations },
  'recinto-del-pensamiento': { name: 'Corporación para el Desarrollo de Caldas', source: 'https://cpdcaldas.org/unidades/turismo/recinto-del-pensamiento/' },
  'parque-del-agua': { name: city, source: publicSpaces, role: 'publicSpace' },
  'parque-de-la-mujer': { name: city, source: 'https://manizales.gov.co/wp-content/uploads/ANONIMO-3.pdf#page=2', role: 'maintenance' },
  'parque-ernesto-gutierrez': { name: city, source: maintenance, role: 'maintenance' },
  'parque-caldas': { name: city, source: maintenance, role: 'maintenance' },
  'parque-los-fundadores': { name: city, source: maintenance, role: 'maintenance' },
  'parque-cristo-rey': { name: city, source: maintenance, role: 'maintenance' },
  'plaza-bolivar': { name: city, source: publicSpaces, role: 'publicSpace' },
  'monumento-colonizadores': { name: city, source: 'https://manizales.gov.co/wp-content/uploads/2025/06/I-CO-DA-UCI-2025-6961-ALERTA-TEMPRANA-005-2025-SEC-INFRAESTRUCTURA-1.pdf#page=1', role: 'maintenance' },
  'teatro-los-fundadores': { name: tourism, source: 'https://promotoraeventosyturismo.gov.co/centro-cultural-y-de-convenciones-teatro-los-fundadores/' },
  'catedral-manizales': { name: 'Parroquia Catedral Nuestra Señora del Rosario · Arquidiócesis de Manizales', source: churches },
  'palacio-arzobispal': { name: 'Arquidiócesis de Manizales', source: 'https://arquidiocesisdemanizales.com/' },
  'torre-de-chipre': { name: 'Infimanizales', source: 'https://manizales.gov.co/wp-content/uploads/2025/07/INFIMANIZALES.pdf#page=4', role: 'owner' },
  'plaza-de-mercado': { name: 'Infimanizales', source: 'https://infimanizales.com/negocio-2/gestion/plaza/', role: 'owner' },
  'escuela-juan-xxiii': { name: city, source: 'https://centrodeinformacion.manizales.gov.co/avance-del-457-en-la-fase-ii-de-la-restauracion-de-la-juan-xxiii/', role: 'restoration' },
  'iglesia-rosario-chipre': { name: 'Parroquia Nuestra Señora del Rosario – Chipre', source: 'https://arquidiocesisdemanizales.com/parroquias/nuestra-senora-del-rosario-chipre/' },
  'santuario-fatima': { name: 'Parroquia Nuestra Señora de Fátima', source: 'https://arquidiocesisdemanizales.com/parroquias/nuestra-senora-de-fatima/' },
  'plaza-de-toros': { name: 'Cormanizales', source: 'https://cormanizales.com/la-plaza/', role: 'events' },
};

export const additionalPhotoSlugs = new Set([
  'alcazares-arenillo', 'monumento-colonizadores', 'palacio-gobernacion', 'edificio-sanz',
  'palacio-arzobispal', 'plaza-bolivar', 'museo-universidad-caldas',
]);

export const editorialCopy = {
  es: {
    about: 'Sobre el lugar', management: 'Administración y mantenimiento', managementSource: 'Fuente institucional',
    operator: 'Entidad responsable', maintenance: 'Mantenimiento municipal', publicSpace: 'Espacio público municipal',
    events: 'Programación de eventos', restoration: 'Restauración del inmueble', owner: 'Entidad propietaria', conservation: 'Conservación y protección', origin: 'Proyecto original', observe: 'Qué observar', photo: 'Dónde hacer fotos', walk: 'Recorrido sugerido',
    arrive: 'Empieza en', pause: 'Haz la parada de observación y fotografía desde el espacio público.', finish: 'Para seguir el recorrido, vuelve al acceso público y consulta la siguiente parada.',
    directions: 'Cómo llegar en Google Maps', access: '¿Por dónde se accede?', photos: '¿Cuál es un buen punto para fotografiar?',
  },
  en: {
    about: 'About this place', management: 'Management and maintenance', managementSource: 'Institutional source',
    operator: 'Responsible organisation', maintenance: 'Municipal maintenance', publicSpace: 'Municipal public space',
    events: 'Event programming', restoration: 'Building restoration', owner: 'Property owner', conservation: 'Conservation and protection', origin: 'Original project', observe: 'What to look for', photo: 'Photo spots', walk: 'Suggested itinerary',
    arrive: 'Start at', pause: 'Make your observation and photo stop from the public area.', finish: 'To continue, return to the public entrance and choose your next stop.',
    directions: 'Get directions in Google Maps', access: 'Where is the entrance?', photos: 'Where is a good place to take photos?',
  },
  zh: {
    about: '关于这处景点', management: '景点管理与维护', managementSource: '管理信息来源',
    operator: '负责机构', maintenance: '市政维护', publicSpace: '市政公共空间',
    events: '活动组织方', restoration: '建筑修缮', owner: '产权单位', conservation: '保育与保护', origin: '原建设项目单位', observe: '现场值得看什么', photo: '拍照机位', walk: '建议游览路线',
    arrive: '游览起点', pause: '在公共区域停留，按现场看点和机位安排参观。', finish: '继续游览时，先回到公共入口，再前往下一个地点。',
    directions: '用 Google 地图导航', access: '从哪里进入或开始参观？', photos: '从哪里取景比较好？',
  },
};
