import data from '@/data/nearby-planning.json';
import type { Locale } from '@/i18n/routing';

type LocalPlan = { plan: string; question: string; answer: string };
type AccessKind = 'forest' | 'square' | 'view' | 'exterior' | 'church' | 'venue' | 'market' | 'museum' | 'thermal' | 'mountain' | 'farm';
type Plan = { kind: AccessKind; minutes: string; text: Record<Locale, LocalPlan> };

export const visitorPlans: Record<string, Plan> = data as Record<string, Plan>;

export const planLabels = {
  es: {
    explore: 'Explora el lugar', plan: 'Consejos para la visita', type: 'Tipo de visita', duration: 'Tiempo sugerido',
    minutes: 'minutos', appeal: 'Historia, arquitectura y experiencia', rules: 'Antes de ir',
    stay: 'Dónde alojarse', arrival: 'Dirección y mapa', access: 'Acceso y entradas',
    schedule: 'Consulta la agenda o el horario de atención en la fuente de la visita.',
    book: 'Horarios, precios y reservas', churchHours: 'Organiza la visita interior entre las celebraciones indicadas por la parroquia.',
    eventHours: 'La hora de entrada se indica en la programación o en tu entrada.',
    publicHours: 'Para un paseo exterior, aprovecha las horas de luz.',
    dayVisit: 'Consulta los horarios del pasadía con el establecimiento.',
  },
  en: {
    explore: 'Explore the site', plan: 'Planning your visit', type: 'Visit type', duration: 'Suggested time',
    minutes: 'minutes', appeal: 'History, architecture and things to do', rules: 'Before you go',
    stay: 'Where to stay', arrival: 'Address and map', access: 'Admission and tickets',
    schedule: 'Check the programme or visiting hours through the visitor information link.',
    book: 'Hours, prices and bookings', churchHours: 'Plan an interior visit between the services listed by the parish.',
    eventHours: 'Check the programme or your ticket for the entry time.',
    publicHours: 'Plan an outdoor visit during daylight.',
    dayVisit: 'Check day-visit hours with the property.',
  },
  zh: {
    explore: '探索景点', plan: '游览建议', type: '游览类型', duration: '建议停留',
    minutes: '分钟', appeal: '历史、建筑与游览体验', rules: '游览须知',
    stay: '住宿建议', arrival: '地址与地图', access: '门票与入场',
    schedule: '出发前从游览信息链接查看当期安排或接待时段。',
    book: '查看时段、票价与预约', churchHours: '室内参观可安排在堂区公布的礼拜场次之间。',
    eventHours: '入场时间以演出节目或票面信息为准。',
    publicHours: '在有日光的时段安排户外参观。',
    dayVisit: '温泉日票使用时段可向酒店或浴场查询。',
  },
};

type Profile = { name: string; rules: string; stay: string; access: string };

const profiles: Record<AccessKind, Record<Locale, Profile>> = {
  forest: {
    es: { name: 'Bosque y senderos', rules: 'Camina por las rutas habilitadas, deja paso en los tramos estrechos y usa calzado que agarre en terreno húmedo.', stay: 'Si sales temprano al bosque, duerme en Manizales y acuerda el transporte la víspera.', access: 'Consulta la modalidad de entrada y las condiciones de recorrido con el parque.' },
    en: { name: 'Forest and trails', rules: 'Stay on open trails, give way on narrow stretches and use shoes with grip on damp ground.', stay: 'For an early forest visit, stay in Manizales and arrange transport the night before.', access: 'Check the park’s admission and tour arrangements.' },
    zh: { name: '森林与步道', rules: '沿开放线路行走，窄路互相让行。林地潮湿，穿鞋底有抓地力的鞋。', stay: '打算清早进林，可住马尼萨莱斯市区，前一晚安排好车辆。', access: '通过公园信息链接查看入园和导览安排。' },
  },
  square: {
    es: { name: 'Paseo urbano al aire libre', rules: 'Usa los cruces marcados y el pavimento peatonal; deja espacio para la circulación local.', stay: 'Alojarte en el centro facilita enlazar parques y plazas en un mismo día.', access: 'El paseo se realiza en el espacio público.' },
    en: { name: 'Outdoor urban walk', rules: 'Use marked crossings and paved pedestrian paths, and leave room for local foot traffic.', stay: 'A downtown base makes it easier to combine parks and squares in one day.', access: 'The walking route uses public space.' },
    zh: { name: '城市公共空间步行', rules: '走标线过街处和人行铺地，留出居民通行空间。', stay: '住在老城一带，方便在同一天串起公园和广场。', access: '步行参观沿公共空间进行。' },
  },
  view: {
    es: { name: 'Mirador y paseo exterior', rules: 'Mantente del lado peatonal de las barandas. En una subida, haz las pausas fuera de la escalera.', stay: 'Si tu plan incluye varios miradores del oeste, Chipre o el centro son bases prácticas.', access: 'Haz el paseo exterior desde el acceso público y consulta la taquilla si añades un tramo con control de entrada.' },
    en: { name: 'Lookout and outdoor walk', rules: 'Stay on the pedestrian side of railings. If climbing, pause clear of the stairway.', stay: 'Chipre or downtown makes a practical base for the western lookouts.', access: 'Use the public approach for the outdoor walk and check the ticket desk for any controlled section.' },
    zh: { name: '观景点与户外短走', rules: '停留在线内人行侧，登高途中在楼梯以外的位置休息。', stay: '若准备连逛城市西侧几个观景点，可住奇普雷或市中心。', access: '从公共入口走户外区域，若加走管控区段，到售票处查看入场方式。' },
  },
  exterior: {
    es: { name: 'Arquitectura desde la calle', rules: 'Observa desde las aceras públicas. Para acceder al interior de un edificio en uso, consulta primero en recepción.', stay: 'Elige alojamiento cerca del sector si tu prioridad es recorrer varias fachadas a pie.', access: 'La ruta propuesta es exterior y utiliza la acera pública.' },
    en: { name: 'Architecture from the street', rules: 'View the building from public pavements. For interiors of buildings still in use, ask at reception first.', stay: 'Stay in the same neighbourhood if you want to walk between several buildings.', access: 'This itinerary uses public pavements for exterior viewing.' },
    zh: { name: '街道侧建筑参观', rules: '在公共人行道上观察。仍在使用的楼宇，想入内先询问接待人员。', stay: '若行程重点是步行看多座建筑，选同片区住宿可减少来回车程。', access: '本页路线从公共人行道观赏建筑外部。' },
  },
  church: {
    es: { name: 'Iglesia y patrimonio', rules: 'Durante la liturgia, evita desplazarte por la nave y sigue las indicaciones sobre fotografía.', stay: 'Para combinar dos templos, busca alojamiento cerca del que visitarás primero.', access: 'Organiza por separado el acceso al templo y cualquier recorrido guiado.' },
    en: { name: 'Church and heritage', rules: 'During worship, avoid walking around the nave and follow photography instructions.', stay: 'If pairing two churches, stay near the one you intend to visit first.', access: 'Plan church access and any guided tour separately.' },
    zh: { name: '教堂与历史建筑', rules: '礼拜进行时少在中殿走动，拍摄遵守现场指示。', stay: '若要连看两座教堂，可以住在最早安排参观的堂区附近。', access: '进堂参观和专题导览分开规划。' },
  },
  venue: {
    es: { name: 'Recinto de espectáculos', rules: 'Localiza la puerta señalada en tu entrada y deja libre el paso junto a los accesos y salidas.', stay: 'Para una función de noche, elige alojamiento cercano o acuerda antes la recogida al salir.', access: 'El precio y la localidad se consultan en la programación de cada evento.' },
    en: { name: 'Performance venue', rules: 'Find the door shown on your ticket and keep entrances and exits clear.', stay: 'For an evening show, stay nearby or arrange your pickup in advance.', access: 'Check the individual event listing for prices and seating.' },
    zh: { name: '演出与活动场馆', rules: '按票面找入口，别堵住进场通道与出口。', stay: '看晚场时可选附近住宿，或提前约好散场后上车地点。', access: '票价和座区按各场活动的节目页面查询。' },
  },
  market: {
    es: { name: 'Mercado en funcionamiento', rules: 'Deja espacio a vendedores y carros de carga, y pide permiso antes de retratar un puesto.', stay: 'Si el mercado será la primera parada, una base céntrica te permite llegar temprano.', access: 'Presupuesta por separado las compras y la comida.' },
    en: { name: 'Working market', rules: 'Give vendors and delivery carts room, and ask permission before photographing a stall.', stay: 'A central base makes it easier to get an early start at the market.', access: 'Budget separately for shopping and food.' },
    zh: { name: '日常营业市场', rules: '给摊主和运货车留出通道，拍摊位前先询问。', stay: '若打算一早先逛市场，选市区住宿方便早到。', access: '购买商品和餐饮分别按摊位计价。' },
  },
  museum: {
    es: { name: 'Museo o centro cultural', rules: 'Consulta las reglas de fotografía de la sala y deja las actividades con hora fija para el inicio del plan.', stay: 'Si el día gira en torno a museos, elige base según el sector de tu primera exposición.', access: 'Consulta la exposición, sala o actividad concreta antes de organizar el acceso.' },
    en: { name: 'Museum or cultural centre', rules: 'Check gallery photography rules and plan activities with set times first.', stay: 'For a museum day, choose a base around the first exhibition you plan to see.', access: 'Check the specific exhibition, gallery or activity when planning admission.' },
    zh: { name: '博物馆或文化场馆', rules: '先查展厅拍摄规则。有固定时段的活动优先排入行程。', stay: '若安排一整天看展，住宿选在当天第一站所在片区更方便。', access: '按想看的展览、展厅或活动查询入场安排。' },
  },
  thermal: {
    es: { name: 'Piscinas termales', rules: 'Lleva traje de baño y muda seca; camina con cuidado en los bordes mojados y sigue las reglas de la piscina.', stay: 'Para una visita de día, vuelve a Manizales. Si quieres cenar y descansar allí, reserva alojamiento con el establecimiento.', access: 'El pasadía y el alojamiento se consultan por separado.' },
    en: { name: 'Thermal pools', rules: 'Bring swimwear and dry clothes, tread carefully on wet surfaces and follow pool rules.', stay: 'Return to Manizales after a day visit. For dinner and an overnight stay, book a room directly with the property.', access: 'Check day admission and accommodation separately.' },
    zh: { name: '温泉浴场', rules: '带泳衣和干衣服，池边湿滑时放慢脚步，遵守各池的现场规定。', stay: '当日往返可住马尼萨莱斯。想泡完在园区餐叙和休息，就向温泉方单独订房。', access: '温泉日票和住宿费用分别查询。' },
  },
  mountain: {
    es: { name: 'Ingreso a parque de alta montaña', rules: 'Lleva capas de abrigo y sigue el recorrido autorizado y las indicaciones del personal del parque.', stay: 'Para llegar temprano a la inducción, organiza alojamiento y transporte en Manizales antes de la salida.', access: 'Consulta la entrada y los cobros por seguro y vehículo con el parque.' },
    en: { name: 'High mountain park entrance', rules: 'Bring warm layers and follow the authorised route and instructions from park staff.', stay: 'Arrange a Manizales base and early transport to make the visitor induction.', access: 'Check admission, insurance and vehicle charges with the park.' },
    zh: { name: '高山国家公园入口', rules: '穿可增减的保暖衣物，按公园人员指示走核准线路。', stay: '想赶早场入园说明，可提前住在马尼萨莱斯并安排清早的车。', access: '向公园查询门票、保险及车辆收费。' },
  },
  farm: {
    es: { name: 'Finca cafetera con recorrido', rules: 'Lleva calzado cerrado y sigue al guía en las áreas de cultivo y procesamiento.', stay: 'Si quieres recorrer la finca con más calma, consulta sus habitaciones. Para combinar visitas urbanas, vuelve a Manizales.', access: 'El tour se cotiza según modalidad, idioma y número de visitantes.' },
    en: { name: 'Working coffee farm tour', rules: 'Wear closed shoes and follow your guide through growing and processing areas.', stay: 'Ask about farm rooms for a slower visit. For an itinerary that includes city sights, return to Manizales.', access: 'Ask for the tour price for your format, language and group size.' },
    zh: { name: '咖啡农庄导览', rules: '穿包脚鞋，种植区和加工区按导览员指定路线走。', stay: '想从容逛庄园，可向庄园咨询客房。还要串市区景点，可回马尼萨莱斯住宿。', access: '导览费用按形式、语种和人数向庄园查询。' },
  },
};

export function visitProfile(plan: Plan, locale: Locale) {
  return profiles[plan.kind][locale];
}
