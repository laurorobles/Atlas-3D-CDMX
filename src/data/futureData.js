// Future Projections for Mexico City: 2050, 2100, 2200, and 2500
// Grounded in Plan Maestro Metro 2030/2050, UNAM ICAyCC climate studies, and AGU 150-year subsidence models.

export const FUTURE_METRO_EXTENSIONS = [
  { name: 'Ampliación L12 (Mixcoac → Observatorio)', color: '#B09A57', points: [[19.3759, -99.1875], [19.388, -99.194], [19.3983, -99.2004]] },
  { name: 'Ampliación L9 (Tacubaya → Observatorio)', color: '#51281E', points: [[19.4032, -99.1871], [19.3983, -99.2004]] },
  { name: 'Ampliación L8 (Constitución → Santa Marta)', color: '#009A44', points: [[19.3459, -99.0638], [19.352, -99.030], [19.3601, -98.9951]] },
  { name: 'Ampliación LA (La Paz → Chalco)', color: '#981D97', points: [[19.3506, -98.9609], [19.315, -98.935], [19.270, -98.905]] },
  { name: 'Ampliación L5 (Politécnico → Tlalnepantla)', color: '#FFD100', points: [[19.5008, -99.1492], [19.522, -99.172], [19.538, -99.195]] },
  { name: 'Ampliación L4 (Martín Carrera → Tepexpan)', color: '#6BBBAE', points: [[19.4851, -99.1044], [19.535, -99.065], [19.585, -99.015]] },
];

export const FUTURE_REGIONAL_RAIL = [
  {
    name: 'Tren México–Querétaro (200 km/h · 2050)',
    color: '#06b6d4',
    desc: 'Tren de pasajeros de alta velocidad saliendo de Buenavista hacia Tula, San Juan del Río y Querétaro en ~1h 40m.',
    points: [[19.4465, -99.1533], [19.505, -99.182], [19.565, -99.205], [19.61, -99.22]],
  },
  {
    name: 'Ramal Suburbano AIFA — Pachuca',
    color: '#8b5cf6',
    desc: 'Conexión ferroviaria directa Buenavista → Lechería → AIFA → Pachuca.',
    points: [[19.5945, -99.1915], [19.585, -99.115], [19.570, -99.035]],
  },
];

export const SPONGE_PARKS_2050 = [
  { name: 'Parque Ecológico Lago de Texcoco (Ciudad Esponja)', lat: 19.465, lon: -99.005, rx: 9.5, rz: 8.0, desc: 'Más de 14,000 hectáreas de humedales reguladores, lagunas y áreas verdes para contener inundaciones y enfriar el oriente.' },
  { name: 'Parque Inundable Iztapalapa (Acupuntura Hídrica)', lat: 19.348, lon: -99.055, rx: 4.2, rz: 3.5, desc: 'Vaso regulador y pozos de infiltración profunda para recargar el acuífero ante tormentas extremas.' },
];

export const BIOCLIMATIC_TOWERS_2100 = [
  { name: 'Bosque Vertical Santa Fe (2100)', lat: 19.365, lon: -99.268, height: 8.5, desc: 'Torres bioclimáticas con captación pluvial y energía solar sobre suelo rocoso estable.' },
  { name: 'Ecodistrito Pedregal / CU (2100)', lat: 19.325, lon: -99.195, height: 7.4, desc: 'Densificación sustentable sobre la roca volcánica del Xitle, libre de hundimientos.' },
  { name: 'Corredor Bioclimático Reforma (2100)', lat: 19.426, lon: -99.172, height: 8.0, desc: 'Rascacielos con fachadas vegetales y captura directa de agua atmosférica.' },
  { name: 'Hub Verde Vallejo (2100)', lat: 19.492, lon: -99.160, height: 6.8, desc: 'Reconversión industrial en distrito de energía limpia y centros de datos neutros en carbono.' },
];

export const AMPHIBIOUS_CORRIDORS_2200 = [
  {
    name: 'Corredor Aéreo Trans-Lacustre (2200)',
    color: '#2dd4bf',
    desc: 'Transporte eléctrico elevado y aéreo sobre el Lago de Texcoco renacido, conectando las islas urbanas del poniente y oriente.',
    points: [[19.365, -99.268], [19.426, -99.172], [19.433, -99.133], [19.455, -99.035], [19.355, -99.015]],
  },
  {
    name: 'Anillo Aéreo Norte–Sur (2200)',
    color: '#34d399',
    desc: 'Red de movilidad limpia sobre el valle anfibio desde Sierra de Guadalupe hasta Xochimilco.',
    points: [[19.545, -99.125], [19.433, -99.133], [19.325, -99.185], [19.265, -99.100]],
  },
];

export const ARCOLOGIES_2500 = [
  { name: 'Bio-Arcología Ajusco (2500)', lat: 19.245, lon: -99.225, height: 11.5, desc: 'Ecosistema urbano autosuficiente integrado a las laderas boscosas del sur de la cuenca.' },
  { name: 'Bio-Arcología Sierra de las Cruces (2500)', lat: 19.365, lon: -99.275, height: 10.5, desc: 'Ciudad vertical de cero emisiones sobre la roca firme del poniente, mirando al Gran Lago Renacido.' },
  { name: 'Bio-Arcología Tepeyac / Guadalupe (2500)', lat: 19.535, lon: -99.125, height: 9.8, desc: 'Santuario energético solar y geotérmico en la sierra norte.' },
  { name: 'Isla Chinampa Biotecnológica Tenochtitlan (2500)', lat: 19.4326, lon: -99.1332, height: 6.5, desc: 'El corazón histórico convertido en isla-museo flotante rodeada de agua limpia y chinampas regenerativas.' },
];
