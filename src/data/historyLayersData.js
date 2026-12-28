// Historical Eras ("Cebolla en el Tiempo"), Historical Towns (Señoríos),
// Chronological Monuments (Precolombina -> Conquista -> Virreinal -> Independencia -> Revolución -> Hoy),
// and Thematic Infrastructure Layers (Bike Lanes, Antennas, Seismic Zones, Power Grid).

export const HISTORICAL_ERAS = [
  {
    year: 1325,
    label: '1325 · Fundación',
    title: '1325 · Fundación de México-Tenochtitlan',
    summary: 'Islote mexica en el centro del Lago de Texcoco, rodeado de señoríos ribereños (Azcapotzalco, Tlacopan, Coyoacán, Iztapalapa, Xochimilco).',
    lakeScale: 1.0,
    showCalzadas: true,
    lakeOpacity: 0.44,
    eraStyle: 'prehispanic-early',
  },
  {
    year: 1519,
    label: '1519 · Tenochtitlan',
    title: '1519 · Esplendor Mexica (Mapa de Núremberg)',
    summary: 'Más de 200,000 habitantes, Templo Mayor, chinampas, calzadas (Iztapalapa, Tlacopan, Tepeyac) y Albarradón de Nezahualcóyotl.',
    lakeScale: 0.96,
    showCalzadas: true,
    lakeOpacity: 0.38,
    eraStyle: 'prehispanic-peak',
  },
  {
    year: 1628,
    label: '1628 · Virreinato',
    title: '1628 · Ciudad Virreinal (Mapa de Trasmonte)',
    summary: 'Traza colonial en damero con techos de teja y cantera sobre las ruinas de Tenochtitlan; acequias activas y pueblos de indios.',
    lakeScale: 0.72,
    showCalzadas: true,
    lakeOpacity: 0.3,
    eraStyle: 'colonial',
  },
  {
    year: 1855,
    label: '1855 · Siglo XIX',
    title: '1855 · México Independiente (Orozco y Berra)',
    summary: 'El lago retrocede al oriente; la ciudad se extiende hacia la Alameda, Reforma, Santa María la Ribera y Tacubaya.',
    lakeScale: 0.45,
    showCalzadas: false,
    lakeOpacity: 0.22,
    eraStyle: 'century19',
  },
  {
    year: 1950,
    label: '1950 · Metrópoli',
    title: '1950 · Metrópoli Moderna',
    summary: 'Explosión urbana hacia Roma, Condesa, Del Valle, Polanco y Ciudad Universitaria; los pueblos originarios son absorbidos.',
    lakeScale: 0.16,
    showCalzadas: false,
    lakeOpacity: 0.14,
    eraStyle: 'modern1950',
  },
  {
    year: 1970,
    label: '1970 · Nace el Metro',
    title: '1970 · Inauguración del Metro (L1, L2 y L3)',
    summary: 'Nacen las primeras 3 líneas del STC Metro (1969–1970) y se descubre la Pirámide de Ehécatl en Pino Suárez.',
    lakeScale: 0.12,
    showCalzadas: false,
    lakeOpacity: 0.08,
    eraStyle: 'modern1950',
  },
  {
    year: 1985,
    label: '1985 · Expansión',
    title: '1985 · Expansión del Metro (L1–L7) y TEC',
    summary: 'La red crece a 7 líneas (incluyendo la profunda L7 y el hallazgo del Mamut de Talismán en L4) y opera el Túnel Emisor Central.',
    lakeScale: 0.1,
    showCalzadas: false,
    lakeOpacity: 0.04,
    eraStyle: 'modern1950',
  },
  {
    year: 2026,
    label: 'Hoy · CDMX',
    title: 'Hoy · Megaciudad Contemporánea',
    summary: 'Ciudad contemporánea completa: rascacielos de Reforma y Mítikah, 12 líneas de Metro, Cablebús, Metrobús y Drenaje Profundo.',
    lakeScale: 0.08,
    showCalzadas: false,
    lakeOpacity: 0.0,
    eraStyle: 'contemporary',
  },
  {
    year: 2050,
    label: '2050 · Plan Maestro',
    title: '2050 · Metrópoli Intermodal y Ciudad Esponja',
    summary: 'Ampliaciones del Plan Maestro del Metro (L4, L5, L8, L9, L12, LA), Tren México–Querétaro, Ramal AIFA y Parque Ecológico Lago de Texcoco.',
    lakeScale: 0.28,
    showCalzadas: false,
    lakeOpacity: 0.24,
    eraStyle: 'future2050',
  },
  {
    year: 2100,
    label: '2100 · Adaptación',
    title: '2100 · Renacimiento Fluvial y Torres Bioclimáticas (UNAM / AGU)',
    summary: 'Hundimiento acumulado de +15–20 m y -25% lluvia anual: ríos reabiertos (Viaducto/Churubusco), gran lago regulador y torres verdes en roca firme.',
    lakeScale: 0.55,
    showCalzadas: false,
    lakeOpacity: 0.34,
    eraStyle: 'future2100',
  },
  {
    year: 2200,
    label: '2200 · Ciudad Anfibia',
    title: '2200 · La Nueva Tenochtitlan Anfibia',
    summary: 'Hasta 30 m de subsidencia acumulada devuelven grandes espejos de agua a la cuenca; movilidad aérea limpia sobre islas urbanas bioclimáticas.',
    lakeScale: 0.82,
    showCalzadas: false,
    lakeOpacity: 0.42,
    eraStyle: 'future2200',
  },
  {
    year: 2500,
    label: '2500 · Cuenca Renacida',
    title: '2500 · Bio-Metrópoli y Retorno Total del Lago',
    summary: 'Cierre del ciclo histórico (1325–2500): el Gran Lago Texcoco–Xochimilco renace limpio, rodeado de bio-arcologías en las laderas firmes.',
    lakeScale: 1.05,
    showCalzadas: false,
    lakeOpacity: 0.48,
    eraStyle: 'future2500',
  },
];

// Señoríos y Pueblos Originarios de la Cuenca de México
export const HISTORICAL_TOWNS = [
  { name: 'Tlatelolco', lat: 19.4512, lon: -99.1375, size: 2.2, since: 1337 },
  { name: 'Tlacopan (Tacuba)', lat: 19.4595, lon: -99.1886, size: 2.4, since: 1325 },
  { name: 'Azcapotzalco', lat: 19.484, lon: -99.184, size: 2.6, since: 1325 },
  { name: 'Tacubaya', lat: 19.4032, lon: -99.1871, size: 2.0, since: 1325 },
  { name: 'Mixcoac', lat: 19.3759, lon: -99.1875, size: 1.8, since: 1325 },
  { name: 'Coyoacán', lat: 19.3498, lon: -99.1622, size: 2.6, since: 1325 },
  { name: 'Iztacalco', lat: 19.395, lon: -99.115, size: 1.7, since: 1325 },
  { name: 'Iztapalapa', lat: 19.3578, lon: -99.0935, size: 2.5, since: 1325 },
  { name: 'Xochimilco', lat: 19.263, lon: -99.104, size: 2.8, since: 1325 },
  { name: 'Tlalpan', lat: 19.288, lon: -99.167, size: 2.0, since: 1519 },
];

// Prehispanic Calzadas (1325 - 1628)
export const PREHISPANIC_CALZADAS = [
  { name: 'Calzada de Iztapalapa', points: [[19.4326, -99.1332], [19.3578, -99.135]] },
  { name: 'Calzada México-Tacuba (Tlacopan)', points: [[19.4326, -99.1332], [19.4595, -99.1886]] },
  { name: 'Calzada del Tepeyac', points: [[19.4326, -99.1332], [19.485, -99.118]] },
  { name: 'Albarradón de Nezahualcóyotl', points: [[19.49, -99.07], [19.44, -99.065], [19.37, -99.07]] },
];

// 25+ Historical Sites & Monuments across all eras (with yearBuilt for chronological filtering!)
export const MONUMENTS_DATA = [
  // PRECOLOMBINA
  { id: 'cuicuilco', name: 'Pirámide de Cuicuilco', era: 'Precolombina', year: '~800 a.C.', yearBuilt: -800, lat: 19.3015, lon: -99.1815, type: 'pyramid', height: 2.0, color: '#d97706', icon: '🌋', desc: 'Uno de los centros ceremoniales más antiguos de Mesoamérica, sepultado por la erupción del volcán Xitle.' },
  { id: 'tenayuca', name: 'Pirámide de Tenayuca', era: 'Precolombina', year: '~1200 d.C.', yearBuilt: 1200, lat: 19.5315, lon: -99.1695, type: 'pyramid', height: 2.2, color: '#d97706', icon: '🐍', desc: 'Capital chichimeca rodeada por un muro de serpientes (Coatepantli), modelo arquitectónico del Templo Mayor.' },
  { id: 'templo-mayor', name: 'Templo Mayor de Tenochtitlan', era: 'Precolombina', year: '1325–1521', yearBuilt: 1325, lat: 19.435, lon: -99.1313, type: 'pyramid', height: 3.4, color: '#f59e0b', icon: '🛕', desc: 'Corazón sagrado del Imperio Mexica con templos gemelos dedicados a Huitzilopochtli y Tláloc.' },
  { id: 'tlatelolco', name: 'Recinto de México-Tlatelolco', era: 'Precolombina / Conquista', year: '1337 / 1521', yearBuilt: 1337, lat: 19.4512, lon: -99.1375, type: 'pyramid', height: 2.4, color: '#f59e0b', icon: '🏛️', desc: 'Sede del mayor mercado de Mesoamérica y escenario de la última resistencia mexica el 13 de agosto de 1521.' },
  { id: 'cerro-estrella', name: 'Templo del Fuego Nuevo', era: 'Precolombina', year: '~1350', yearBuilt: 1350, lat: 19.3425, lon: -99.0885, type: 'pyramid', height: 1.8, color: '#fb923c', icon: '🔥', desc: 'En la cima del Huizachtépetl (Cerro de la Estrella) se encendía el Fuego Nuevo cada 52 años.' },

  // CONQUISTA
  { id: 'noche-victoriosa', name: 'Árbol de la Noche Victoriosa', era: 'Conquista', year: '1520', yearBuilt: 1520, lat: 19.4522, lon: -99.1748, type: 'monument', height: 2.0, color: '#22c55e', icon: '🌳', desc: 'Ahuehuete en Popotla donde Hernán Cortés lloró tras la derrota española del 30 de junio de 1520.' },
  { id: 'coyoacan-cortes', name: 'Casa de Cortés / Coyoacán', era: 'Conquista', year: '1522', yearBuilt: 1522, lat: 19.3498, lon: -99.1622, type: 'monument', height: 1.9, color: '#eab308', icon: '🏰', desc: 'Primera sede del ayuntamiento de la Nueva España mientras se reconstruía la Ciudad de México.' },
  { id: 'hospital-jesus', name: 'Hospital de Jesús (Encuentro 1519)', era: 'Conquista / Virreinal', year: '1524', yearBuilt: 1524, lat: 19.4292, lon: -99.1333, type: 'monument', height: 2.0, color: '#f8fafc', icon: '✝️', desc: 'Hospital más antiguo en funciones de América, fundado en el sitio del encuentro entre Moctezuma II y Cortés.' },

  // VIRREINAL
  { id: 'zocalo', name: 'Zócalo / Palacio Nacional', era: 'Virreinal', year: '1522', yearBuilt: 1522, lat: 19.4326, lon: -99.1332, type: 'plaza', icon: '🇲🇽', desc: 'Plaza Mayor y sede del poder virreinal y republicano, edificado sobre el palacio de Moctezuma II.' },
  { id: 'catedral', name: 'Catedral Metropolitana', era: 'Virreinal', year: '1573–1813', yearBuilt: 1573, lat: 19.4342, lon: -99.1331, type: 'monument', height: 2.8, color: '#e2e8f0', icon: '⛪', desc: 'La catedral más grande de América Latina, construida con piedras del antiguo Recinto Sagrado.' },
  { id: 'churubusco', name: 'Ex Convento de Churubusco', era: 'Virreinal / Siglo XIX', year: '1678 / 1847', yearBuilt: 1678, lat: 19.3547, lon: -99.1489, type: 'monument', height: 2.1, color: '#cbd5e1', icon: '🏰', desc: 'Convento franciscano y bastión de la heroica Batalla de Churubusco (1847); hoy Museo de las Intervenciones.' },
  { id: 'basilica', name: 'Basílica de Guadalupe (Tepeyac)', era: 'Virreinal / Moderna', year: '1709 / 1976', yearBuilt: 1709, lat: 19.4847, lon: -99.1178, type: 'monument', height: 2.7, color: '#34d399', icon: '⛪', desc: 'Santuario al pie del Cerro del Tepeyac, centro de peregrinación desde la época virreinal.' },
  { id: 'castillo', name: 'Castillo de Chapultepec', era: 'Virreinal / Independencia', year: '1785 / 1847', yearBuilt: 1785, lat: 19.4204, lon: -99.1819, type: 'monument', height: 2.6, color: '#f8fafc', icon: '🏰', desc: 'Palacio virreinal, Colegio Militar (Niños Héroes, 1847), residencia imperial de Maximiliano y Museo Nacional de Historia.' },
  { id: 'mineria', name: 'Palacio de Minería', era: 'Virreinal', year: '1797', yearBuilt: 1797, lat: 19.4357, lon: -99.1396, type: 'monument', height: 2.2, color: '#e2e8f0', icon: '🏛️', desc: 'Obra maestra del neoclásico diseñada por Manuel Tolsá.' },

  // INDEPENDENCIA Y SIGLO XIX
  { id: 'buenavista', name: 'Antigua Estación Buenavista', era: 'Siglo XIX', year: '1873', yearBuilt: 1873, lat: 19.4465, lon: -99.1533, type: 'monument', height: 2.0, color: '#94a3b8', icon: '🚂', desc: 'Terminal histórica del Ferrocarril Mexicano (México–Veracruz) inaugurada en 1873.' },
  { id: 'angel', name: 'Ángel de la Independencia', era: 'Independencia / Centenario', year: '1910', yearBuilt: 1910, lat: 19.4270, lon: -99.1677, type: 'monument', height: 3.6, color: '#fbbf24', icon: '🗽', desc: 'Columna y mausoleo de los héroes de la Independencia en Paseo de la Reforma, inaugurado en el Centenario.' },
  { id: 'hemiciclo', name: 'Hemiciclo a Juárez', era: 'Independencia / Reforma', year: '1910', yearBuilt: 1910, lat: 19.4348, lon: -99.1436, type: 'monument', height: 2.1, color: '#f8fafc', icon: '🏛️', desc: 'Monumento neoclásico en mármol de Carrara dedicado a Benito Juárez en la Alameda Central.' },

  // REVOLUCIÓN Y SIGLO XX–XXI
  { id: 'bellas-artes', name: 'Palacio de Bellas Artes', era: 'Revolución / Siglo XX', year: '1934', yearBuilt: 1934, lat: 19.4352, lon: -99.1412, type: 'monument', height: 2.6, color: '#fde047', icon: '🎭', desc: 'Máximo recinto cultural del país, con murales de Rivera, Orozco, Siqueiros y Tamayo.' },
  { id: 'revolucion', name: 'Monumento a la Revolución', era: 'Revolución', year: '1938', yearBuilt: 1938, lat: 19.4362, lon: -99.1546, type: 'monument', height: 3.2, color: '#cbd5e1', icon: '🏛️', desc: 'Mausoleo de Madero, Carranza, Villa, Calles y Cárdenas; construido sobre la estructura del fallido Palacio Legislativo.' },
  { id: 'cu-estadio', name: 'Ciudad Universitaria (UNAM)', era: 'Siglo XX', year: '1952', yearBuilt: 1952, lat: 19.3319, lon: -99.1921, type: 'stadium', icon: '🎓', desc: 'Patrimonio de la Humanidad (UNESCO) y sede principal de los Juegos Olímpicos de 1968.' },
  { id: 'torre-latino', name: 'Torre Latinoamericana', era: 'Siglo XX', year: '1956', yearBuilt: 1956, lat: 19.4339, lon: -99.1406, type: 'tower', height: 4.8, color: '#60a5fa', icon: '🏙️', desc: 'Primer rascacielos antisísmico en zona lacustre (182 m). Resistió los sismos de 1957, 1985 y 2017.' },
  { id: 'azteca', name: 'Estadio Azteca', era: 'Siglo XX', year: '1966', yearBuilt: 1966, lat: 19.3029, lon: -99.1505, type: 'stadium', icon: '🏟️', desc: 'Único estadio en albergar tres Copas del Mundo (1970, 1986 y 2026).' },
  { id: 'torre-mayor', name: 'Torre Mayor / Reforma', era: 'Siglo XXI', year: '2003', yearBuilt: 2003, lat: 19.4242, lon: -99.1753, type: 'tower', height: 5.6, color: '#38bdf8', icon: '🏢', desc: 'Rascacielos icónico de Paseo de la Reforma con 98 amortiguadores sísmicos.' },
  { id: 'torre-bbva', name: 'Torre BBVA', era: 'Siglo XXI', year: '2015', yearBuilt: 2015, lat: 19.4227, lon: -99.1740, type: 'tower', height: 5.2, color: '#818cf8', icon: '🏢', desc: 'Torre de 235 m diseñada por Richard Rogers y Legorreta+Legorreta.' },
  { id: 'mitikah', name: 'Torre Mítikah', era: 'Siglo XXI', year: '2022', yearBuilt: 2022, lat: 19.3586, lon: -99.1682, type: 'tower', height: 5.8, color: '#93c5fd', icon: '🏙️', desc: 'El rascacielos más alto de la CDMX (267 m), en Coyoacán.' },
];

export const BIKE_LANES = [
  { id: 'ciclo-reforma', name: 'Ciclovía Paseo de la Reforma', length: '12 km', points: [[19.4208, -99.1763], [19.4270, -99.1677], [19.435, -99.150], [19.448, -99.139]] },
  { id: 'ciclo-insurgentes', name: 'Ciclovía Av. Insurgentes', length: '28.5 km', points: [[19.485, -99.131], [19.4465, -99.1533], [19.4235, -99.1628], [19.392, -99.175], [19.350, -99.185], [19.324, -99.187]] },
  { id: 'ciclo-ferrocarril', name: 'Ciclovía Ferrocarril de Cuernavaca', length: '60 km', points: [[19.445, -99.205], [19.415, -99.210], [19.375, -99.218], [19.330, -99.230]] },
  { id: 'ciclo-eje7', name: 'Ciclovía Eje 7 Sur (Félix Cuevas)', length: '9.5 km', points: [[19.3735, -99.188], [19.3710, -99.1650], [19.369, -99.142], [19.366, -99.115]] },
  { id: 'ciclo-revolucion', name: 'Ciclovía Av. Revolución / Patriotismo', length: '11 km', points: [[19.406, -99.179], [19.385, -99.186], [19.355, -99.188], [19.338, -99.189]] },
];

export const ANTENNAS_DATA = [
  { id: 'chiquihuite', name: 'Cerro del Chiquihuite (Antenas TV/Radio)', lat: 19.5318, lon: -99.1301, height: 6.2, elevation: '2,730 msnm', desc: 'Principal complejo de transmisión de televisión abierta y radio FM del Valle de México.' },
  { id: 'wtc-antena', name: 'Antena World Trade Center CDMX', lat: 19.3948, lon: -99.1746, height: 5.4, elevation: '207 m', desc: 'Torre emblemática en la colonia Nápoles con mástil de telecomunicaciones.' },
  { id: 'central-telecom', name: 'Torre Central de Telecomunicaciones', lat: 19.4315, lon: -99.1620, height: 4.5, elevation: '115 m', desc: 'Nodo histórico de enlaces de microondas y fibra óptica en Reforma–Cuauhtémoc.' },
  { id: 'cerro-estrella-antena', name: 'Repetidora Cerro de la Estrella', lat: 19.3425, lon: -99.0885, height: 4.2, elevation: '2,460 msnm', desc: 'Estación repetidora de comunicaciones para el oriente y sur de la CDMX.' },
  { id: 'ajusco-antena', name: 'Estación de Telecomunicaciones Ajusco', lat: 19.285, lon: -99.225, height: 5.8, elevation: '3,000+ msnm', desc: 'Enlaces de microondas y sistemas de alerta sísmica/meteorológica.' },
];

export const SEISMIC_ZONES = [
  { id: 'zona-iii', name: 'Zona III — Lago (Arcilla blanda)', color: '#ef4444', desc: 'Antiguo lecho lacustre con arcillas compresibles.', poly: [[19.51, -99.11], [19.49, -99.03], [19.42, -98.99], [19.34, -99.02], [19.33, -99.13], [19.39, -99.15], [19.45, -99.15]] },
  { id: 'zona-ii', name: 'Zona II — Transición', color: '#f59e0b', desc: 'Franja intermedia entre lomas volcánicas y lago.', poly: [[19.50, -99.18], [19.43, -99.185], [19.35, -99.18], [19.32, -99.15], [19.35, -99.14], [19.44, -99.155], [19.49, -99.14]] },
];

export const POWER_GRID = {
  substations: [
    { name: 'Subestación Remedios (400 kV)', lat: 19.495, lon: -99.215 },
    { name: 'Subestación Cerro Gordo (400 kV)', lat: 19.525, lon: -99.055 },
    { name: 'Subestación Texcoco / Oriente (400 kV)', lat: 19.430, lon: -98.985 },
    { name: 'Subestación Magdalena (230 kV)', lat: 19.315, lon: -99.035 },
    { name: 'Subestación Topilejo / Sur (400 kV)', lat: 19.295, lon: -99.165 },
    { name: 'Subestación Victoria / Poniente (230 kV)', lat: 19.385, lon: -99.225 },
  ],
  ring: [
    [19.495, -99.215], [19.525, -99.055], [19.430, -98.985],
    [19.315, -99.035], [19.295, -99.165], [19.385, -99.225], [19.495, -99.215],
  ],
};
