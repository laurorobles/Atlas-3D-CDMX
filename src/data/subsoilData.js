// Subsoil Layers of Mexico City:
// 1. Gran Sistema de Drenaje Profundo (TEO, TEC, Interceptores, Lumbreras)
// 2. Hallazgos Arqueológicos y Paleontológicos (INAH)
// 3. Antiguo Lago de Texcoco (1519) & Ríos Entubados

export const DRAINAGE_TUNNELS = [
  {
    id: 'teo',
    name: 'Túnel Emisor Oriente (TEO)',
    color: '#06b6d4',
    depthY: -8.6,
    diameter: '7.0 m (interior)',
    length: '62.4 km',
    depthMeters: '28 a 150 m',
    capacity: '150 m³/s',
    opened: '2019',
    description:
      'La obra de drenaje profundo más grande de América Latina. Desaloja aguas pluviales y residuales del Valle de México hasta la planta de tratamiento de Atotonilco, Hidalgo, aliviando al TEC.',
    points: [
      { lat: 19.4909, lon: -99.0467, y: -7.8 }, // Confluencia Río de los Remedios / Gran Canal
      { lat: 19.515, lon: -99.035, y: -8.2 },
      { lat: 19.545, lon: -99.025, y: -8.8 },
      { lat: 19.575, lon: -99.018, y: -9.4 },
    ],
  },
  {
    id: 'tec',
    name: 'Túnel Emisor Central (TEC)',
    color: '#0284c7',
    depthY: -9.2,
    diameter: '6.5 m',
    length: '50 km',
    depthMeters: '30 a 200 m',
    capacity: '170 m³/s',
    opened: '1975',
    description:
      'Columna vertebral histórica del Drenaje Profundo de la CDMX. Recibe el flujo de los Interceptores Central y Oriente en Tenayuca y lo conduce hacia el norte del Valle de México.',
    points: [
      { lat: 19.489, lon: -99.1449, y: -8.0 }, // Zona Instituto del Petróleo / Tenayuca
      { lat: 19.518, lon: -99.155, y: -8.8 },
      { lat: 19.555, lon: -99.172, y: -9.6 },
    ],
  },
  {
    id: 'interceptor-central',
    name: 'Interceptor Central',
    color: '#38bdf8',
    depthY: -7.6,
    diameter: '5.0 m',
    length: '28 km',
    depthMeters: '25 a 45 m',
    capacity: '90 m³/s',
    opened: '1975',
    description:
      'Colector profundo que atraviesa la ciudad de sur a norte por debajo de la zona centro, conduciendo las aguas hacia el Túnel Emisor Central.',
    points: [
      { lat: 19.345, lon: -99.145, y: -7.2 },
      { lat: 19.395, lon: -99.146, y: -7.5 },
      { lat: 19.435, lon: -99.143, y: -7.7 },
      { lat: 19.489, lon: -99.1449, y: -8.0 },
    ],
  },
  {
    id: 'interceptor-oriente',
    name: 'Interceptor Oriente',
    color: '#22d3ee',
    depthY: -7.4,
    diameter: '5.0 m',
    length: '32 km',
    depthMeters: '20 a 40 m',
    capacity: '85 m³/s',
    opened: '1982',
    description:
      'Recoge los escurrimientos del oriente de la CDMX (Iztapalapa, Iztacalco, Venustiano Carranza) y conecta con el Gran Canal y el TEO.',
    points: [
      { lat: 19.345, lon: -99.075, y: -7.0 },
      { lat: 19.405, lon: -99.085, y: -7.3 },
      { lat: 19.455, lon: -99.075, y: -7.5 },
      { lat: 19.4909, lon: -99.0467, y: -7.8 },
    ],
  },
  {
    id: 'interceptor-poniente',
    name: 'Interceptor Poniente',
    color: '#0ea5e9',
    depthY: -7.5,
    diameter: '4.0 m',
    length: '22 km',
    depthMeters: '20 a 38 m',
    capacity: '60 m³/s',
    opened: '1980',
    description:
      'Capta los escurrimientos de las lomas del poniente (Tacubaya, Polanco, Azcapotzalco) para evitar inundaciones en las zonas bajas del centro.',
    points: [
      { lat: 19.375, lon: -99.188, y: -7.1 },
      { lat: 19.425, lon: -99.188, y: -7.4 },
      { lat: 19.475, lon: -99.185, y: -7.7 },
      { lat: 19.518, lon: -99.155, y: -8.8 },
    ],
  },
];

// Clickable Deep Drainage Lumbreras (Vertical Access Shafts)
export const DRAINAGE_SHAFTS = [
  {
    id: 'lumbrera-0-teo',
    markerType: 'drainage',
    name: 'Lumbrera 0 — Inicio TEO',
    lat: 19.4909,
    lon: -99.0467,
    depthY: -7.8,
    depthLabel: '28 m de profundidad',
    diameter: '16 m de diámetro',
    system: 'Túnel Emisor Oriente (TEO)',
    description:
      'Punto de arranque del Túnel Emisor Oriente en la confluencia del Gran Canal del Desagüe y el Río de los Remedios. Marca el inicio de los 62.4 km de túnel hacia Hidalgo.',
  },
  {
    id: 'lumbrera-tenayuca',
    markerType: 'drainage',
    name: 'Confluencia TEC (Tenayuca)',
    lat: 19.489,
    lon: -99.1449,
    depthY: -8.0,
    depthLabel: '45 m de profundidad',
    diameter: '14 m de diámetro',
    system: 'Túnel Emisor Central (TEC)',
    description:
      'Nodo subterráneo estratégico donde el Interceptor Central descarga hacia el Túnel Emisor Central, construido en 1975 para proteger al Centro Histórico de inundaciones.',
  },
  {
    id: 'lumbrera-centro',
    markerType: 'drainage',
    name: 'Lumbrera Interceptor Central',
    lat: 19.435,
    lon: -99.143,
    depthY: -7.7,
    depthLabel: '35 m de profundidad',
    diameter: '12 m de diámetro',
    system: 'Interceptor Central',
    description:
      'Pozo vertical de inspección y ventilación que atraviesa los estratos de arcilla lacustre del Centro Histórico, por debajo de los túneles de las Líneas 2 y 8 del Metro.',
  },
  {
    id: 'lumbrera-oriente',
    markerType: 'drainage',
    name: 'Lumbrera Interceptor Oriente',
    lat: 19.405,
    lon: -99.085,
    depthY: -7.3,
    depthLabel: '32 m de profundidad',
    diameter: '12 m de diámetro',
    system: 'Interceptor Oriente',
    description:
      'Estación de control hidráulico en la zona de mayor hundimiento diferencial del oriente de la ciudad, esencial durante la temporada de lluvias intensas.',
  },
];

// Archaeological & Paleontological Findings (INAH)
export const ARCHAEOLOGY_FINDINGS = [
  {
    id: 'ehecatl',
    markerType: 'archaeology',
    name: 'Pirámide de Ehécatl',
    location: 'Metro Pino Suárez (L1 / L2)',
    lat: 19.4253,
    lon: -99.1329,
    depthY: -1.4,
    year: '1967–1970',
    era: 'Posclásico Tardío (Mexica, ~1400 d.C.)',
    category: 'Arqueología',
    icon: '🛕',
    color: '#f59e0b',
    description:
      'Adoratorio circular dedicado a Ehécatl, dios mexica del viento. Descubierto durante las excavaciones de las Líneas 1 y 2; hoy es la zona arqueológica más pequeña y visitada de México, integrada dentro de la estación.',
  },
  {
    id: 'mamut-talisman',
    markerType: 'archaeology',
    name: 'Mamut de Talismán',
    location: 'Metro Talismán (L4)',
    lat: 19.4743,
    lon: -99.1081,
    depthY: -1.8,
    year: '1978',
    era: 'Pleistoceno (~10,000–12,000 años)',
    category: 'Paleontología',
    icon: '🦣',
    color: '#fb923c',
    description:
      'Osamenta de un mamut adulto (Mammuthus imperator) rescatada por el INAH durante la construcción de la Línea 4. Confirma el ecosistema pantanoso y de pastizales de la antigua Cuenca de México.',
  },
  {
    id: 'templo-mayor',
    markerType: 'archaeology',
    name: 'Recinto Sagrado y Coyolxauhqui',
    location: 'Zócalo / Tenochtitlan (L2)',
    lat: 19.435,
    lon: -99.1313,
    depthY: -1.2,
    year: '1978',
    era: 'Imperio Mexica (1325–1521)',
    category: 'Arqueología',
    icon: '☀️',
    color: '#f59e0b',
    description:
      'El hallazgo fortuito del monolito de la diosa Coyolxauhqui por trabajadores de luz en 1978 detonó el Proyecto Templo Mayor. Los pasillos del Metro Zócalo resguardan vestigios y maquetas del corazón de Tenochtitlan.',
  },
  {
    id: 'salto-del-agua',
    markerType: 'archaeology',
    name: 'Acueducto de Chapultepec',
    location: 'Metro Salto del Agua / Chapultepec (L1)',
    lat: 19.4267,
    lon: -99.1422,
    depthY: -1.5,
    year: '1968',
    era: 'Época Prehispánica y Virreinal',
    category: 'Ingeniería Histórica',
    icon: '⛲',
    color: '#eab308',
    description:
      'Cimientos de la caja de agua y arquería virreinal (construida sobre el trazo del acueducto mexica de Nezahualcóyotl) que abastecía de agua dulce desde los manantiales de Chapultepec hasta el centro.',
  },
  {
    id: 'tlatelolco',
    markerType: 'archaeology',
    name: 'Vestigios de México-Tlatelolco',
    location: 'Metro Tlatelolco (L3)',
    lat: 19.4512,
    lon: -99.1375,
    depthY: -1.4,
    year: '1960–1970',
    era: 'Posclásico Tardío (1337–1521)',
    category: 'Arqueología',
    icon: '🏛️',
    color: '#f59e0b',
    description:
      'Antigua ciudad gemela de Tenochtitlan y sede del mercado más grande de Mesoamérica. Las obras en la zona revelaron templos, entierros y ofrendas ceremoniales.',
  },
  {
    id: 'megafauna-potrero',
    markerType: 'archaeology',
    name: 'Fauna Pleistocénica Lacustre',
    location: 'Zona Potrero / Lindavista (L3 / L6)',
    lat: 19.4769,
    lon: -99.1322,
    depthY: -2.0,
    year: '1970–1983',
    era: 'Pleistoceno Tardío',
    category: 'Paleontología',
    icon: '🦴',
    color: '#fb923c',
    description:
      'Restos fósiles de bisontes, caballos prehistóricos y camélidos hallados en los sedimentos arcillosos del norte de la ciudad durante excavaciones del Metro y colectores.',
  },
  {
    id: 'piramide-mixcoac',
    markerType: 'archaeology',
    name: 'Zona Arqueológica de Mixcoac',
    location: 'Metro San Pedro de los Pinos / Mixcoac (L7 / L12)',
    lat: 19.3865,
    lon: -99.1885,
    depthY: -1.3,
    year: '1916 / Salvamento L7',
    era: 'Teotihuacana y Mexica',
    category: 'Arqueología',
    icon: '🔺',
    color: '#f59e0b',
    description:
      'Basamento piramidal dedicado a Mixcóatl ("Serpiente de Nube"), ubicado a pocos metros del Periférico y la profunda Línea 7 del Metro.',
  },
  {
    id: 'cuicuilco',
    markerType: 'archaeology',
    name: 'Pirámide Circular de Cuicuilco',
    location: 'Sur / Zona Universidad (L3)',
    lat: 19.3015,
    lon: -99.1815,
    depthY: -1.0,
    year: '1922',
    era: 'Preclásico (~800 a.C. – 250 d.C.)',
    category: 'Arqueología',
    icon: '🌋',
    color: '#f59e0b',
    description:
      'Uno de los centros ceremoniales más antiguos del Valle de México, sepultado parcialmente por la erupción del volcán Xitle que formó el Pedregal de San Ángel.',
  },
];

// Ancient Lake Texcoco (1519) approximate footprint in the CDMX basin
export const LAKE_TEXCOCO_POLYGON = [
  { lat: 19.53, lon: -99.11 },
  { lat: 19.51, lon: -99.03 },
  { lat: 19.44, lon: -98.98 },
  { lat: 19.36, lon: -98.98 },
  { lat: 19.31, lon: -99.04 },
  { lat: 19.33, lon: -99.13 },
  { lat: 19.38, lon: -99.15 },
  { lat: 19.42, lon: -99.165 },
  { lat: 19.46, lon: -99.16 },
  { lat: 19.50, lon: -99.13 },
];

// Piped Rivers (Ríos Entubados) running beneath major CDMX avenues
export const PIPED_RIVERS = [
  {
    id: 'rio-piedad',
    name: 'Río de la Piedad (Viaducto)',
    color: '#60a5fa',
    points: [
      { lat: 19.402, lon: -99.188 },
      { lat: 19.401, lon: -99.155 },
      { lat: 19.401, lon: -99.136 },
      { lat: 19.404, lon: -99.105 },
      { lat: 19.410, lon: -99.075 },
    ],
  },
  {
    id: 'rio-churubusco',
    name: 'Río Churubusco',
    color: '#60a5fa',
    points: [
      { lat: 19.354, lon: -99.175 },
      { lat: 19.355, lon: -99.142 },
      { lat: 19.359, lon: -99.105 },
      { lat: 19.395, lon: -99.085 },
      { lat: 19.430, lon: -99.075 },
    ],
  },
  {
    id: 'rio-consulado',
    name: 'Río Consulado (Circuito Interior)',
    color: '#60a5fa',
    points: [
      { lat: 19.455, lon: -99.175 },
      { lat: 19.461, lon: -99.145 },
      { lat: 19.458, lon: -99.114 },
      { lat: 19.446, lon: -99.087 },
    ],
  },
];
