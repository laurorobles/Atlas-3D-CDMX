// Detailed Valley of Mexico Digital Elevation Model (analytical multi-peak DEM),
// Volcán Xitle Lava Flow (~250 AD), Differential Subsidence Zones, and Cultural/Market Landmarks.

export const BASE_ELEVATION_M = 2240;

export const TOPOGRAPHIC_PEAKS = [
  { name: 'Volcán Ajusco (Pico del Águila)', peak: '3,930 msnm', lat: 19.208, lon: -99.258, elevM: 3930, rx: 0.085, rz: 0.065 },
  { name: 'Volcán Xitle', peak: '3,100 msnm', lat: 19.245, lon: -99.223, elevM: 3100, rx: 0.032, rz: 0.032 },
  { name: 'Sierra de las Cruces', peak: '3,600 msnm', lat: 19.32, lon: -99.315, elevM: 3600, rx: 0.06, rz: 0.095 },
  { name: 'Lomas / Santa Fe', peak: '2,580 msnm', lat: 19.39, lon: -99.255, elevM: 2580, rx: 0.045, rz: 0.06 },
  { name: 'Sierra de Guadalupe (Chiquihuite)', peak: '3,050 msnm', lat: 19.555, lon: -99.125, elevM: 3050, rx: 0.065, rz: 0.035 },
  { name: 'Sierra de Santa Catarina', peak: '2,750 msnm', lat: 19.325, lon: -99.01, elevM: 2750, rx: 0.055, rz: 0.028 },
  { name: 'Cerro de la Estrella', peak: '2,460 msnm', lat: 19.3425, lon: -99.0885, elevM: 2460, rx: 0.02, rz: 0.018 },
  { name: 'Peñón de los Baños', peak: '2,290 msnm', lat: 19.4425, lon: -99.0825, elevM: 2290, rx: 0.008, rz: 0.008 },
  { name: 'Peñón del Marqués', peak: '2,390 msnm', lat: 19.373, lon: -99.028, elevM: 2390, rx: 0.014, rz: 0.012 },
];

/**
 * Compute approximate elevation in meters above sea level (msnm) at (lat, lon)
 */
export function getElevationMeters(lat, lon) {
  let elev = BASE_ELEVATION_M;
  for (let i = 0; i < TOPOGRAPHIC_PEAKS.length; i++) {
    const p = TOPOGRAPHIC_PEAKS[i];
    const dx = (lon - p.lon) / p.rx;
    const dz = (lat - p.lat) / p.rz;
    const d2 = dx * dx + dz * dz;
    if (d2 < 9) {
      const add = (p.elevM - BASE_ELEVATION_M) * Math.exp(-d2 * 0.9);
      elev += add;
    }
  }
  return elev;
}

// Derrame de lava del Volcán Xitle (~250 d.C.) — Pedregal de San Ángel
export const XITLE_LAVA_FLOW = {
  name: 'Derrame de Lava del Volcán Xitle (~250 d.C.)',
  desc: 'Flujo basáltico de ~80 km² que cubrió el sur de la cuenca, sepultando parcialmente Cuicuilco y formando el Pedregal de San Ángel (donde hoy se asienta Ciudad Universitaria).',
  poly: [
    [19.245, -99.225],
    [19.275, -99.235],
    [19.315, -99.220],
    [19.342, -99.195],
    [19.338, -99.170],
    [19.310, -99.162],
    [19.285, -99.175],
    [19.255, -99.195],
  ],
};

// Hundimientos Diferenciales (Subsidencia anual en cm/año)
export const SUBSIDENCE_ZONES = [
  {
    name: 'Hundimiento Extremo — Oriente / Texcoco',
    rate: '30 a 40 cm / año',
    lat: 19.42,
    lon: -99.03,
    rx: 8.5,
    rz: 7.5,
    color: '#e11d48',
    desc: 'Zona de mayor subsidencia del Valle de México debido a la consolidación de las arcillas lacustres del antiguo Lago de Texcoco.',
  },
  {
    name: 'Hundimiento Severo — Iztapalapa / Tláhuac',
    rate: '20 a 30 cm / año',
    lat: 19.335,
    lon: -99.055,
    rx: 7.5,
    rz: 5.5,
    color: '#f43f5e',
    desc: 'Hundimiento diferencial que genera grietas urbanas y afecta infraestructura hidráulica y viaductos.',
  },
  {
    name: 'Hundimiento Histórico — Centro Histórico',
    rate: '10 a 15 cm / año',
    lat: 19.433,
    lon: -99.135,
    rx: 4.2,
    rz: 4.0,
    color: '#fb7185',
    desc: 'El Centro Histórico se ha hundido más de 10 metros en el último siglo (visible en el Ángel de la Independencia y la Catedral).',
  },
];

// Corredor Cultural, Museos y Mercados Icónicos
export const CULTURE_MARKETS = [
  { name: 'Museo Nacional de Antropología', kind: 'Museo', lat: 19.4260, lon: -99.1863, icon: '🗿', desc: 'Obra maestra de Pedro Ramírez Vázquez (1964); resguarda la Piedra del Sol y tesoros mesoamericanos.' },
  { name: 'Museo Frida Kahlo (Casa Azul)', kind: 'Museo', lat: 19.3551, lon: -99.1625, icon: '🎨', desc: 'Residencia histórica de Frida Kahlo y Diego Rivera en el corazón de Coyoacán.' },
  { name: 'Museo Soumaya', kind: 'Museo', lat: 19.4407, lon: -99.2047, icon: '🏛️', desc: 'Icono arquitectónico contemporáneo en Nuevo Polanco.' },
  { name: 'MUNAL (Museo Nacional de Arte)', kind: 'Museo', lat: 19.4363, lon: -99.1394, icon: '🖼️', desc: 'Antiguo Palacio de Comunicaciones frente a la estatua ecuestre de "El Caballito".' },
  { name: 'Mercado de La Merced', kind: 'Mercado', lat: 19.4256, lon: -99.1246, icon: '🍎', desc: 'El mercado tradicional más grande del centro de la CDMX, heredero del comercio lacustre.' },
  { name: 'Central de Abasto (CEDA)', kind: 'Mercado', lat: 19.3712, lon: -99.0928, icon: '🥬', desc: 'El mercado mayorista de alimentos más grande del mundo (327 hectáreas) en Iztapalapa.' },
  { name: 'Mercado de Jamaica', kind: 'Mercado', lat: 19.4092, lon: -99.1221, icon: '🌻', desc: 'Famoso mercado de flores y plantas ornamentales, abierto las 24 horas.' },
  { name: 'Barrio de San Ángel', kind: 'Barrio Histórico', lat: 19.3465, lon: -99.1905, icon: '🏘️', desc: 'Pueblo originario empedrado con arquitectura virreinal y el Bazar Sábado.' },
];
