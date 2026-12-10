// Complete CDMX Metro Network Dataset — All 12 Lines & 195 Stations
// Coordinates in WGS84 (lat, lon), projected onto the 3D isometric diorama.

export const MAP_CENTER = { lat: 19.412, lon: -99.132 };
export const MAP_SCALE = 360;

export function geoToWorld(lat, lon) {
  const cosLat = Math.cos((MAP_CENTER.lat * Math.PI) / 180);
  const x = (lon - MAP_CENTER.lon) * cosLat * MAP_SCALE;
  const z = -(lat - MAP_CENTER.lat) * MAP_SCALE;
  return { x, z };
}

export const LEVEL_DEPTHS = {
  elevated: 1.4,
  surface: 0.25,
  underground: -2.2,
  deep: -4.6,
};

export const LEVEL_LABELS = {
  elevated: 'Elevada (Viaducto)',
  surface: 'Superficial',
  underground: 'Subterránea',
  deep: 'Subterránea Profunda (25–35 m)',
};

// Compact tuple format: [name, lat, lon, level, iconSymbol, meaning]
// level: 'e'=elevated, 's'=surface, 'u'=underground, 'd'=deep
const LEVEL_MAP = { e: 'elevated', s: 'surface', u: 'underground', d: 'deep' };

const RAW_LINES = [
  {
    id: '1',
    name: 'Línea 1',
    route: 'Observatorio — Pantitlán',
    color: '#F04E98',
    opened: '1969',
    stations: [
      ['Observatorio', 19.3983, -99.2004, 's', '🔭', 'Antiguo Observatorio Astronómico Nacional'],
      ['Tacubaya', 19.4032, -99.1871, 'u', '🏺', 'Atlacuihuayan: "lugar donde se toma agua"'],
      ['Juanacatlán', 19.4129, -99.1822, 'u', '🦋', 'Xonacatlán: "lugar de cebollas" (mariposa)'],
      ['Chapultepec', 19.4208, -99.1763, 'u', '🦗', 'Chapultepetl: "en el cerro del chapulín"'],
      ['Sevilla', 19.4219, -99.1706, 'u', '🏛️', 'Arcos del antiguo Acueducto de Chapultepec'],
      ['Insurgentes', 19.4235, -99.1628, 'u', '🔔', 'Campana de Dolores, símbolo de la Independencia'],
      ['Cuauhtémoc', 19.4259, -99.1547, 'u', '🦅', 'Águila que desciende, último tlatoani mexica'],
      ['Balderas', 19.4274, -99.1491, 'u', '💣', 'Cañón histórico de La Ciudadela'],
      ['Salto del Agua', 19.4267, -99.1422, 'u', '⛲', 'Fuente terminal del Acueducto de Chapultepec'],
      ['Isabel la Católica', 19.4265, -99.1376, 'u', '⛵', 'Carabela de la expedición de 1492'],
      ['Pino Suárez', 19.4253, -99.1329, 'u', '🛕', 'Pirámide de Ehécatl descubierta en la excavación'],
      ['Merced', 19.4256, -99.1246, 'u', '🍎', 'Huacal de frutas del mercado de La Merced'],
      ['Candelaria', 19.4288, -99.1194, 'u', '🦆', 'Pato de la antigua zona lacustre de Candelaria'],
      ['San Lázaro', 19.4303, -99.1148, 'u', '🚂', 'Locomotora de la antigua estación de ferrocarril'],
      ['Moctezuma', 19.4272, -99.1103, 'u', '🪶', 'Penacho del emperador Moctezuma II'],
      ['Balbuena', 19.4230, -99.1023, 'u', '🌸', 'Flores de los jardines de Balbuena'],
      ['Boulevard Puerto Aéreo', 19.4197, -99.0961, 'u', '✈️', 'Puente y cercanía al Aeropuerto Internacional'],
      ['Gómez Farías', 19.4158, -99.0903, 'u', '📜', 'Constitución de 1857 y Valentín Gómez Farías'],
      ['Zaragoza', 19.4123, -99.0824, 'u', '🐎', 'Estatua ecuestre del Gral. Ignacio Zaragoza'],
      ['Pantitlán', 19.4154, -99.0722, 'u', '🚩', '"Entre banderas": señalaban remolinos del lago'],
    ],
  },
  {
    id: '2',
    name: 'Línea 2',
    route: 'Cuatro Caminos — Tasqueña',
    color: '#005EB8',
    opened: '1970',
    stations: [
      ['Cuatro Caminos', 19.4596, -99.2159, 's', '🏟️', 'Antigua Plaza de Toros El Toreo de Cuatro Caminos'],
      ['Panteones', 19.4588, -99.2031, 'u', '✝️', 'Panteones Español y Francés de San Joaquín'],
      ['Tacuba', 19.4595, -99.1886, 'u', '🌺', 'Tlacopan: "lugar de jarillas"'],
      ['Cuitláhuac', 19.4575, -99.1822, 'u', '🛡️', 'Chimalli (escudo) del tlatoani Cuitláhuac'],
      ['Popotla', 19.4522, -99.1748, 'u', '🌳', 'Árbol de la Noche Victoriosa (ahuehuete)'],
      ['Colegio Militar', 19.4493, -99.1717, 'u', '🏰', 'Silueta del antiguo Colegio Militar de Popotla'],
      ['Normal', 19.4444, -99.1674, 'u', '🏫', 'Torre de la Escuela Nacional de Maestros'],
      ['San Cosme', 19.4418, -99.1610, 'u', '🪟', 'Ventanal de la Casa de los Mascarones'],
      ['Revolución', 19.4394, -99.1546, 'u', '🏛️', 'Monumento a la Revolución Mexicana'],
      ['Hidalgo', 19.4372, -99.1471, 'u', '👤', 'Silueta de Miguel Hidalgo y Costilla'],
      ['Bellas Artes', 19.4362, -99.1419, 'u', '🎭', 'Cúpula del Palacio de Bellas Artes'],
      ['Allende', 19.4356, -99.1374, 'u', '👤', 'Busto del insurgente Ignacio Allende'],
      ['Zócalo / Tenochtitlan', 19.4326, -99.1332, 'u', '🦅', 'Escudo Nacional en la Plaza de la Constitución'],
      ['Pino Suárez', 19.4253, -99.1329, 'u', '🛕', 'Pirámide de Ehécatl descubierta en la excavación'],
      ['San Antonio Abad', 19.4186, -99.1341, 's', '⛪', 'Silueta del patrono San Antonio Abad'],
      ['Chabacano', 19.4091, -99.1356, 's', '🍑', 'Fruto de chabacano de las antiguas huertas'],
      ['Viaducto', 19.4008, -99.1369, 's', '🛣️', 'Trébol vial del Viaducto Miguel Alemán'],
      ['Xola', 19.3952, -99.1378, 's', '🌴', 'Palmera icónica de la avenida Xola'],
      ['Villa de Cortés', 19.3876, -99.1390, 's', '⚔️', 'Yelmo español de la colonia Villa de Cortés'],
      ['Nativitas', 19.3795, -99.1402, 's', '🛶', 'Trajinera en referencia al pueblo de Nativitas'],
      ['Portales', 19.3699, -99.1416, 's', '🏛️', 'Arcos de la antigua Hacienda de los Portales'],
      ['Ermita', 19.3616, -99.1429, 's', '⛪', 'Antigua ermita de la calzada de Tlalpan'],
      ['General Anaya', 19.3532, -99.1450, 's', '🏰', 'Ex Convento de Churubusco (Batalla de 1847)'],
      ['Tasqueña', 19.3441, -99.1396, 's', '🌙', 'Luna creciente de la antigua calzada Taxqueña'],
    ],
  },
  {
    id: '3',
    name: 'Línea 3',
    route: 'Indios Verdes — Universidad',
    color: '#AF9800',
    opened: '1970',
    stations: [
      ['Indios Verdes', 19.4954, -99.1195, 's', '🗿', 'Estatuas de bronce de Itzcóatl y Ahuízotl'],
      ['Deportivo 18 de Marzo', 19.4836, -99.1266, 's', '⚾', 'Jugador de pelota prehispánico'],
      ['Potrero', 19.4769, -99.1322, 's', '🐴', 'Caballo en un potrero de antiguas haciendas'],
      ['La Raza', 19.4703, -99.1369, 'u', '🔺', 'Monumento a La Raza (pirámide)'],
      ['Tlatelolco', 19.4552, -99.1427, 'u', '🏢', 'Torre Insignia de Nonoalco-Tlatelolco'],
      ['Guerrero', 19.4449, -99.1453, 'u', '👤', 'Busto de Vicente Guerrero'],
      ['Hidalgo', 19.4372, -99.1471, 'u', '👤', 'Silueta de Miguel Hidalgo y Costilla'],
      ['Juárez', 19.4333, -99.1478, 'u', '👤', 'Perfil de Benito Juárez'],
      ['Balderas', 19.4274, -99.1491, 'u', '💣', 'Cañón histórico de La Ciudadela'],
      ['Niños Héroes', 19.4194, -99.1505, 'u', '🎖️', 'Kepi militar de los cadetes de Chapultepec'],
      ['Hospital General', 19.4136, -99.1539, 'u', '➕', 'Cruz médica del Hospital General de México'],
      ['Centro Médico', 19.4068, -99.1558, 'u', '⚕️', 'Caduceo médico del Centro Médico Nacional'],
      ['Etiopía / Plaza de la Transparencia', 19.3955, -99.1563, 'u', '🦁', 'León de Judá, símbolo de Etiopía'],
      ['Eugenia', 19.3855, -99.1574, 'u', '🕊️', 'Cigüeña: "Eugenia" significa bien nacida'],
      ['División del Norte', 19.3799, -99.1591, 'u', '🐎', 'Estatua ecuestre de Francisco Villa'],
      ['Zapata', 19.3710, -99.1650, 'u', '🤠', 'Silueta de Emiliano Zapata'],
      ['Coyoacán', 19.3614, -99.1707, 'u', '🐺', 'Coyohuacan: "lugar de coyotes"'],
      ['Viveros / Derechos Humanos', 19.3536, -99.1760, 'u', '🌲', 'Árboles de los Viveros de Coyoacán'],
      ['Miguel Ángel de Quevedo', 19.3463, -99.1810, 'u', '🌳', 'Árbol en honor al "Apóstol del Árbol"'],
      ['Copilco', 19.3359, -99.1766, 'u', '🌋', 'Copilli (corona) sobre lava volcánica del Xitle'],
      ['Universidad', 19.3244, -99.1740, 's', '🎓', 'Escudo de la UNAM'],
    ],
  },
  {
    id: '4',
    name: 'Línea 4',
    route: 'Martín Carrera — Santa Anita',
    color: '#6BBBAE',
    opened: '1981',
    stations: [
      ['Martín Carrera', 19.4851, -99.1044, 's', '👤', 'Busto del general Martín Carrera'],
      ['Talismán', 19.4743, -99.1081, 'e', '🦣', 'Mamut del Pleistoceno hallado en su excavación'],
      ['Bondojito', 19.4647, -99.1119, 'e', '🌵', 'Nopalera de la antigua zona de Bondojito'],
      ['Consulado', 19.4578, -99.1139, 'e', '🌊', 'Ducto del Río Consulado entubado'],
      ['Canal del Norte', 19.4488, -99.1162, 'e', '💧', 'Cauce del antiguo Canal del Norte'],
      ['Morelos', 19.4391, -99.1197, 'e', '👤', 'Perfil de José María Morelos y Pavón'],
      ['Candelaria', 19.4288, -99.1194, 'e', '🦆', 'Pato de la antigua zona lacustre'],
      ['Fray Servando', 19.4216, -99.1205, 'e', '👤', 'Silueta de Fray Servando Teresa de Mier'],
      ['Jamaica', 19.4092, -99.1221, 'e', '🌽', 'Mazorca de maíz del Mercado de Jamaica'],
      ['Santa Anita', 19.4029, -99.1216, 'e', '🛶', 'Chinampa y canoa del Canal de la Viga'],
    ],
  },
  {
    id: '5',
    name: 'Línea 5',
    route: 'Politécnico — Pantitlán',
    color: '#FFD100',
    opened: '1981',
    stations: [
      ['Politécnico', 19.5008, -99.1492, 's', '⚙️', 'Escudo del Instituto Politécnico Nacional (IPN)'],
      ['Instituto del Petróleo', 19.4890, -99.1449, 's', '🛢️', 'Torre de perforación petrolera'],
      ['Autobuses del Norte', 19.4791, -99.1407, 's', '🚌', 'Terminal Central de Autobuses del Norte'],
      ['La Raza', 19.4703, -99.1369, 's', '🔺', 'Monumento a La Raza'],
      ['Misterios', 19.4633, -99.1309, 's', '⛪', 'Monumentos de la Calzada de los Misterios'],
      ['Valle Gómez', 19.4592, -99.1194, 's', '🌾', 'Maguey de la antigua colonia Valle Gómez'],
      ['Consulado', 19.4578, -99.1139, 's', '🌊', 'Ducto del Río Consulado'],
      ['Eduardo Molina', 19.4514, -99.1055, 's', '💧', 'Acueducto en honor al Ing. Eduardo Molina'],
      ['Aragón', 19.4513, -99.0961, 's', '🐿️', 'Ardilla del Bosque de San Juan de Aragón'],
      ['Oceanía', 19.4455, -99.0872, 's', '🦘', 'Canguro en alusión al continente de Oceanía'],
      ['Terminal Aérea', 19.4337, -99.0876, 'u', '✈️', 'Avión del Aeropuerto Internacional (AICM)'],
      ['Hangares', 19.4243, -99.0878, 'u', '🛩️', 'Hangar de aviación'],
      ['Pantitlán', 19.4154, -99.0722, 's', '🚩', '"Entre banderas"'],
    ],
  },
  {
    id: '6',
    name: 'Línea 6',
    route: 'El Rosario — Martín Carrera',
    color: '#DA291C',
    opened: '1983',
    stations: [
      ['El Rosario', 19.5047, -99.2001, 's', '📿', 'Rosario tradicional de la antigua hacienda'],
      ['Tezozómoc', 19.4950, -99.1963, 'u', '👑', 'Glifo del gobernante tepaneca Tezozómoc'],
      ['UAM-Azcapotzalco', 19.4912, -99.1862, 'u', '🐜', 'Hormiga: Azcapotzalco ("en el hormiguero")'],
      ['Ferrería / Arena CDMX', 19.4906, -99.1738, 'u', '🐂', 'Cabeza de res del antiguo rastro de Ferrería'],
      ['Norte 45', 19.4886, -99.1633, 'u', '🧭', 'Rosa de los vientos apuntando al norte'],
      ['Vallejo', 19.4906, -99.1558, 'u', '🏭', 'Fábrica de la zona industrial de Vallejo'],
      ['Instituto del Petróleo', 19.4890, -99.1449, 'u', '🛢️', 'Torre petrolera del IMP'],
      ['Lindavista', 19.4878, -99.1348, 'u', '⛪', 'Parroquia de San Cayetano en Lindavista'],
      ['Deportivo 18 de Marzo', 19.4836, -99.1266, 'u', '⚾', 'Jugador de pelota prehispánico'],
      ['La Villa-Basílica', 19.4814, -99.1179, 'u', '⛪', 'Silueta de la Basílica de Guadalupe'],
      ['Martín Carrera', 19.4851, -99.1044, 'u', '👤', 'Busto del general Martín Carrera'],
    ],
  },
  {
    id: '7',
    name: 'Línea 7',
    route: 'El Rosario — Barranca del Muerto',
    color: '#E87722',
    opened: '1984',
    stations: [
      ['El Rosario', 19.5047, -99.2001, 's', '📿', 'Rosario de la antigua hacienda'],
      ['Aquiles Serdán', 19.4904, -99.1950, 'd', '👤', 'Perfil del revolucionario Aquiles Serdán'],
      ['Camarones', 19.4792, -99.1901, 'd', '🦐', 'Camarón de los antiguos ríos de Azcapotzalco'],
      ['Refinería', 19.4701, -99.1903, 'd', '🏭', 'Tanques de la antigua Refinería 18 de Marzo'],
      ['Tacuba', 19.4595, -99.1886, 'd', '🌺', 'Tlacopan: "lugar de jarillas"'],
      ['San Joaquín', 19.4458, -99.1918, 'd', '🌉', 'Puente de Río San Joaquín'],
      ['Polanco', 19.4337, -99.1912, 'd', '🗼', 'Torre del Reloj del Parque Lincoln'],
      ['Auditorio', 19.4254, -99.1920, 'd', '🎶', 'Fachada del Auditorio Nacional'],
      ['Constituyentes', 19.4119, -99.1914, 'd', '📜', 'Pluma y Constitución de 1917'],
      ['Tacubaya', 19.4032, -99.1871, 'd', '🏺', 'Atlacuihuayan'],
      ['San Pedro de los Pinos', 19.3913, -99.1862, 'd', '🔑', 'Llaves de San Pedro y pinos'],
      ['San Antonio', 19.3847, -99.1864, 'd', '⛪', 'San Antonio de Padua'],
      ['Mixcoac', 19.3759, -99.1875, 'd', '🐍', '"Lugar de la serpiente de nube"'],
      ['Barranca del Muerto', 19.3606, -99.1897, 'd', '🦅', 'Buitres sobre la antigua barranca'],
    ],
  },
  {
    id: '8',
    name: 'Línea 8',
    route: 'Garibaldi — Constitución de 1917',
    color: '#009A44',
    opened: '1994',
    stations: [
      ['Garibaldi / Lagunilla', 19.4444, -99.1397, 'u', '🎸', 'Guitarrón y sombrero de mariachi'],
      ['Bellas Artes', 19.4362, -99.1419, 'u', '🎭', 'Cúpula del Palacio de Bellas Artes'],
      ['San Juan de Letrán', 19.4313, -99.1416, 'u', '🏙️', 'Silueta de la Torre Latinoamericana'],
      ['Salto del Agua', 19.4267, -99.1422, 'u', '⛲', 'Fuente del Acueducto de Chapultepec'],
      ['Doctores', 19.4216, -99.1432, 'u', '🩺', 'Estetoscopio de la colonia Doctores'],
      ['Obrera', 19.4131, -99.1440, 'u', '⚙️', 'Engrane de la colonia Obrera'],
      ['Chabacano', 19.4091, -99.1356, 'u', '🍑', 'Fruto de chabacano'],
      ['La Viga', 19.4066, -99.1262, 'u', '🐟', 'Peces del mercado de pescados La Viga'],
      ['Santa Anita', 19.4029, -99.1216, 'u', '🛶', 'Canoa del Canal de la Viga'],
      ['Coyuya', 19.3987, -99.1135, 'u', '🔔', 'Cascabel: Coyuya ("lugar de cascabeles")'],
      ['Iztacalco', 19.3886, -99.1122, 's', '🧂', '"En la casa de la sal" (antiguas salinas)'],
      ['Apatlaco', 19.3792, -99.1095, 's', '💧', '"Lugar de aguas medicinales"'],
      ['Aculco', 19.3739, -99.1076, 's', '🌀', '"Lugar donde tuerce el agua"'],
      ['Escuadrón 201', 19.3649, -99.1093, 'u', '✈️', 'Emblema de la Fuerza Aérea Expedicionaria'],
      ['Atlalilco', 19.3562, -99.1014, 'u', '💧', '"Donde se detiene el agua"'],
      ['Iztapalapa', 19.3578, -99.0935, 'u', '⛰️', 'Cerro de la Estrella y Fuego Nuevo'],
      ['Cerro de la Estrella', 19.3560, -99.0855, 'u', '⭐', 'Cerro Huizachtépetl (Cerro de la Estrella)'],
      ['UAM-I', 19.3507, -99.0747, 'u', '🎓', 'Emblema de la UAM Iztapalapa'],
      ['Constitución de 1917', 19.3459, -99.0638, 's', '📜', 'Pluma y Carta Magna de 1917'],
    ],
  },
  {
    id: '9',
    name: 'Línea 9',
    route: 'Tacubaya — Pantitlán',
    color: '#51281E',
    opened: '1987',
    stations: [
      ['Tacubaya', 19.4032, -99.1871, 'u', '🏺', 'Atlacuihuayan'],
      ['Patriotismo', 19.4061, -99.1788, 'u', '🇲🇽', 'Bandera ondeando en Av. Patriotismo'],
      ['Chilpancingo', 19.4062, -99.1684, 'u', '🐝', '"Lugar de avispas" (Chilpancingo)'],
      ['Centro Médico', 19.4068, -99.1558, 'u', '⚕️', 'Caduceo médico'],
      ['Lázaro Cárdenas', 19.4069, -99.1448, 'u', '👤', 'Perfil del presidente Lázaro Cárdenas'],
      ['Chabacano', 19.4091, -99.1356, 'u', '🍑', 'Fruto de chabacano'],
      ['Jamaica', 19.4092, -99.1221, 'u', '🌽', 'Mazorca de maíz'],
      ['Mixiuhca', 19.4086, -99.1128, 'u', '🤱', '"Lugar de alumbramiento" en náhuatl'],
      ['Velódromo', 19.4086, -99.1030, 'e', '🚴', 'Ciclista del Velódromo Olímpico'],
      ['Ciudad Deportiva', 19.4086, -99.0912, 'e', '🏃', 'Deportista de la Magdalena Mixhuca'],
      ['Puebla', 19.4071, -99.0824, 'e', '🏛️', 'Ángeles de la ciudad de Puebla'],
      ['Pantitlán', 19.4154, -99.0722, 'e', '🚩', '"Entre banderas"'],
    ],
  },
  {
    id: 'A',
    name: 'Línea A',
    route: 'Pantitlán — La Paz',
    color: '#981D97',
    opened: '1991',
    stations: [
      ['Pantitlán', 19.4154, -99.0722, 'u', '🚩', '"Entre banderas"'],
      ['Agrícola Oriental', 19.4048, -99.0699, 's', '🌱', 'Plantas de maíz en surcos'],
      ['Canal de San Juan', 19.3984, -99.0593, 's', '💧', 'Cauce del antiguo Canal de San Juan'],
      ['Tepalcates', 19.3913, -99.0464, 's', '🏺', 'Vasija prehispánica (tepalcate)'],
      ['Guelatao', 19.3851, -99.0355, 's', '👤', 'Perfil de Benito Juárez (nacido en Guelatao)'],
      ['Peñón Viejo', 19.3733, -99.0170, 's', '⛰️', 'Cerro del Peñón del Marqués'],
      ['Acatitla', 19.3647, -99.0056, 's', '🎋', '"Entre las cañas" en náhuatl'],
      ['Santa Marta', 19.3601, -98.9951, 's', '⛪', 'Santa Marta de Betania'],
      ['Los Reyes', 19.3589, -98.9768, 's', '👑', 'Coronas de los Reyes Magos'],
      ['La Paz', 19.3506, -98.9609, 's', '🕊️', 'Paloma de la Paz'],
    ],
  },
  {
    id: 'B',
    name: 'Línea B',
    route: 'Buenavista — Ciudad Azteca',
    color: '#B1B3B3',
    accentColor: '#009A44',
    opened: '1999',
    stations: [
      ['Buenavista', 19.4465, -99.1533, 'u', '🚆', 'Locomotora de la Estación Buenavista'],
      ['Guerrero', 19.4449, -99.1453, 'u', '👤', 'Busto de Vicente Guerrero'],
      ['Garibaldi / Lagunilla', 19.4444, -99.1397, 'u', '🎸', 'Guitarrón de mariachi'],
      ['Lagunilla', 19.4432, -99.1310, 'u', '🦆', 'Pato de la antigua laguna de Tenochtitlan'],
      ['Tepito', 19.4429, -99.1237, 'u', '🥊', 'Guante de boxeo, cuna de campeones'],
      ['Morelos', 19.4391, -99.1197, 'u', '👤', 'Perfil de José María Morelos'],
      ['San Lázaro', 19.4303, -99.1148, 'e', '🚂', 'Locomotora de San Lázaro'],
      ['Ricardo Flores Magón', 19.4366, -99.1037, 's', '👤', 'Perfil del periodista Ricardo Flores Magón'],
      ['Romero Rubio', 19.4408, -99.0943, 'e', '🏛️', 'Kiosco de la colonia Romero Rubio'],
      ['Oceanía', 19.4455, -99.0872, 'e', '🦘', 'Canguro'],
      ['Deportivo Oceanía', 19.4511, -99.0793, 's', '🏀', 'Atleta del Deportivo Oceanía'],
      ['Bosque de Aragón', 19.4581, -99.0691, 's', '🌲', 'Árboles del Bosque de Aragón'],
      ['Villa de Aragón', 19.4616, -99.0613, 's', '🏘️', 'Casas de la colonia Villa de Aragón'],
      ['Nezahualcóyotl', 19.4732, -99.0545, 's', '🐺', '"Coyote que ayuna"'],
      ['Impulsora', 19.4858, -99.0490, 's', '⚙️', 'Engrane de la colonia Impulsora'],
      ['Río de los Remedios', 19.4909, -99.0467, 's', '🌊', 'Puente sobre el Río de los Remedios'],
      ['Múzquiz', 19.5010, -99.0419, 's', '👤', 'Melchor Múzquiz'],
      ['Ecatepec', 19.5153, -99.0360, 's', '💨', 'Ehecatépetl: "cerro del viento"'],
      ['Olímpica', 19.5212, -99.0334, 's', '🏅', 'Aros olímpicos de 1968'],
      ['Plaza Aragón', 19.5284, -99.0302, 's', '🏬', 'Plaza comercial Aragón'],
      ['Ciudad Azteca', 19.5346, -99.0275, 's', '🛕', 'Glifo de la ciudad de Aztlán'],
    ],
  },
  {
    id: '12',
    name: 'Línea 12',
    route: 'Mixcoac — Tláhuac',
    color: '#B09A57',
    opened: '2012',
    stations: [
      ['Mixcoac', 19.3759, -99.1875, 'd', '🐍', '"Lugar de la serpiente de nube"'],
      ['Insurgentes Sur', 19.3735, -99.1788, 'd', '🔔', 'Campana de la Independencia'],
      ['Hospital 20 de Noviembre', 19.3720, -99.1711, 'd', '🏥', 'Hospital del ISSSTE 20 de Noviembre'],
      ['Zapata', 19.3710, -99.1650, 'd', '🤠', 'Emiliano Zapata'],
      ['Parque de los Venados', 19.3706, -99.1583, 'd', '🦌', 'Venado del parque homónimo'],
      ['Eje Central', 19.3614, -99.1516, 'd', '🚎', 'Trolebús del Eje Central Lázaro Cárdenas'],
      ['Ermita', 19.3616, -99.1429, 'u', '⛪', 'Antigua ermita'],
      ['Mexicaltzingo', 19.3578, -99.1231, 'u', '🛕', '"Lugar de los pequeños mexicas"'],
      ['Atlalilco', 19.3562, -99.1014, 'u', '💧', '"Donde se detiene el agua"'],
      ['Culhuacán', 19.3381, -99.1076, 'e', '⛰️', '"Lugar del cerro torcido"'],
      ['San Andrés Tomatlán', 19.3276, -99.1055, 'e', '🍅', 'Tomate verde de Tomatlán'],
      ['Lomas Estrella', 19.3220, -99.0958, 'e', '⭐', 'Estrella sobre las lomas'],
      ['Calle 11', 19.3204, -99.0862, 'e', '1️⃣', 'Número 11 estilizado'],
      ['Periférico Oriente', 19.3183, -99.0751, 'e', '🛣️', 'Anillo Periférico Oriente'],
      ['Tezonco', 19.3065, -99.0637, 'e', '🪨', '"Lugar de tezontle" (roca volcánica)'],
      ['Olivos', 19.3041, -99.0598, 'e', '🫒', 'Rama de olivo'],
      ['Nopalera', 19.3004, -99.0468, 'e', '🌵', 'Nopal de la zona de Tláhuac'],
      ['Zapotitlán', 19.2966, -99.0342, 'e', '🌳', '"Lugar de zapotes"'],
      ['Tlaltenco', 19.2950, -99.0235, 's', '⛰️', '"En la orilla de la tierra"'],
      ['Tláhuac', 19.2862, -99.0142, 's', '🛶', 'Cuitláhuac: chinampas y agua'],
    ],
  },
];

export const METRO_LINES = RAW_LINES.map((line) => ({
  ...line,
  stations: line.stations.map(([name, lat, lon, lvl, icon, meaning]) => ({
    name,
    lat,
    lon,
    level: LEVEL_MAP[lvl] || 'underground',
    icon,
    meaning,
  })),
}));

export const CITY_LANDMARKS = [
  { name: 'Zócalo / Palacio Nacional', lat: 19.4326, lon: -99.1332, type: 'plaza', size: 2.2 },
  { name: 'Torre Latinoamericana', lat: 19.4339, lon: -99.1406, type: 'tower', height: 4.8, color: '#60a5fa' },
  { name: 'Ángel de la Independencia', lat: 19.4270, lon: -99.1677, type: 'monument', height: 3.4, color: '#fbbf24' },
  { name: 'Torre Mayor / Reforma', lat: 19.4242, lon: -99.1753, type: 'tower', height: 5.5, color: '#38bdf8' },
  { name: 'Torre BBVA', lat: 19.4227, lon: -99.1740, type: 'tower', height: 5.1, color: '#818cf8' },
  { name: 'Monumento a la Revolución', lat: 19.4362, lon: -99.1546, type: 'monument', height: 2.8, color: '#cbd5e1' },
  { name: 'Bosque de Chapultepec', lat: 19.4204, lon: -99.1895, type: 'park', radius: 6.5 },
  { name: 'Alameda Central', lat: 19.4357, lon: -99.1441, type: 'park', radius: 2.0 },
  { name: 'Parque México / Condesa', lat: 19.4122, lon: -99.1695, type: 'park', radius: 2.4 },
  { name: 'Viveros de Coyoacán', lat: 19.3542, lon: -99.1712, type: 'park', radius: 2.8 },
  { name: 'Ciudad Universitaria (UNAM)', lat: 19.3320, lon: -99.1860, type: 'park', radius: 4.0 },
  { name: 'Estadio Azteca', lat: 19.3029, lon: -99.1505, type: 'stadium', radius: 2.4 },
  { name: 'AICM (Aeropuerto)', lat: 19.4361, lon: -99.0719, type: 'airport', radius: 4.2 },
];

export function buildStationIndex() {
  const map = new Map();
  for (const line of METRO_LINES) {
    for (const st of line.stations) {
      const key = st.name;
      if (!map.has(key)) {
        const { x, z } = geoToWorld(st.lat, st.lon);
        map.set(key, {
          markerType: 'station',
          name: st.name,
          lat: st.lat,
          lon: st.lon,
          x,
          z,
          icon: st.icon,
          meaning: st.meaning,
          lines: [{ id: line.id, name: line.name, color: line.color, level: st.level, opened: line.opened }],
          primaryLevel: st.level,
        });
      } else {
        const existing = map.get(key);
        if (!existing.lines.some((l) => l.id === line.id)) {
          existing.lines.push({ id: line.id, name: line.name, color: line.color, level: st.level, opened: line.opened });
        }
        const order = { deep: 0, underground: 1, surface: 2, elevated: 3 };
        if (order[st.level] < order[existing.primaryLevel]) {
          existing.primaryLevel = st.level;
        }
      }
    }
  }
  return Array.from(map.values());
}
