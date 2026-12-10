// Other public transport systems of the CDMX (approximate alignments)
// height: world-units above street (surface 0.15, viaduct ~1.4, cable ~3.2)

export const TRANSIT_SYSTEMS = {
  metrobus: { name: 'Metrobús', short: 'MB', color: '#C8102E', badge: '#C8102E', desc: 'Sistema BRT con carriles confinados. 7 líneas, 283 estaciones.' },
  tren_ligero: { name: 'Tren Ligero', short: 'TL', color: '#1E40AF', badge: '#1E40AF', desc: 'Línea de tren ligero operada por el STE entre Tasqueña y Xochimilco.' },
  cablebus: { name: 'Cablebús', short: 'CB', color: '#0EA5A4', badge: '#0EA5A4', desc: 'Teleférico urbano que conecta zonas en lomeríos con el Metro.' },
  suburbano: { name: 'Tren Suburbano', short: 'TS', color: '#7C3AED', badge: '#7C3AED', desc: 'Tren de cercanías Buenavista – Cuautitlán, extensión al AIFA.' },
  trolebus: { name: 'Trolebús Elevado', short: 'TE', color: '#16A34A', badge: '#16A34A', desc: 'Línea 10 de Trolebús elevado sobre Eje 8 Sur (Constitución – Mixcoac Oriente).' },
};

export const TRANSIT_LINES = [
  {
    id: 'MB1', system: 'metrobus', name: 'Metrobús L1', route: 'Indios Verdes — El Caminero', height: 0.15,
    stations: [['Indios Verdes', 19.4954, -99.1195], ['Euzkadi', 19.4865, -99.1315], ['Buenavista', 19.4465, -99.1533], ['Insurgentes', 19.4235, -99.1628], ['Álvaro Obregón', 19.4175, -99.1660], ['Nápoles', 19.3925, -99.1755], ['Félix Cuevas', 19.3735, -99.1788], ['Dr. Gálvez', 19.3455, -99.1855], ['C.U.', 19.3245, -99.1875], ['El Caminero', 19.2895, -99.1865]],
  },
  {
    id: 'MB2', system: 'metrobus', name: 'Metrobús L2', route: 'Tacubaya — Tepalcates', height: 0.15,
    stations: [['Tacubaya', 19.4032, -99.1871], ['Nuevo León', 19.4005, -99.1695], ['Etiopía', 19.3955, -99.1563], ['Xola', 19.3952, -99.1378], ['Andrés Molina', 19.3955, -99.1255], ['Tlacotal', 19.3925, -99.1015], ['Tepalcates', 19.3913, -99.0464]],
  },
  {
    id: 'TL', system: 'tren_ligero', name: 'Tren Ligero', route: 'Tasqueña — Xochimilco', height: 0.2,
    stations: [['Tasqueña', 19.3441, -99.1396], ['Las Torres', 19.3405, -99.1405], ['Estadio Azteca', 19.3025, -99.1485], ['Huipulco', 19.2945, -99.1515], ['Xomali', 19.2895, -99.1455], ['Embarcadero', 19.2665, -99.1095], ['Xochimilco', 19.2595, -99.1065]],
  },
  {
    id: 'CB1', system: 'cablebus', name: 'Cablebús L1', route: 'Indios Verdes — Cuautepec', height: 3.2,
    stations: [['Indios Verdes', 19.4954, -99.1195], ['Ticomán', 19.5075, -99.1295], ['La Pastora', 19.5175, -99.1375], ['Campos Revolución', 19.5255, -99.1435], ['Tlalpexco', 19.5325, -99.1485], ['Cuautepec', 19.5405, -99.1455]],
  },
  {
    id: 'CB2', system: 'cablebus', name: 'Cablebús L2', route: 'Constitución de 1917 — Santa Marta', height: 3.2,
    stations: [['Constitución de 1917', 19.3459, -99.0638], ['Quetzalcóatl', 19.3435, -99.0525], ['Las Torres', 19.3455, -99.0405], ['Lomas de la Estancia', 19.3475, -99.0255], ['San Miguel Teotongo', 19.3525, -99.0115], ['Santa Marta', 19.3601, -98.9951]],
  },
  {
    id: 'CB3', system: 'cablebus', name: 'Cablebús L3', route: 'Los Pinos — Vasco de Quiroga', height: 3.2,
    stations: [['Los Pinos / Constituyentes', 19.4119, -99.1914], ['Panteón Dolores', 19.4095, -99.2045], ['CENCALLI', 19.4055, -99.2155], ['Parque La Mexicana', 19.3655, -99.2585], ['Vasco de Quiroga', 19.3725, -99.2665]],
  },
  {
    id: 'TS', system: 'suburbano', name: 'Tren Suburbano', route: 'Buenavista — Cuautitlán', height: 0.2,
    stations: [['Buenavista', 19.4465, -99.1533], ['Fortuna', 19.4875, -99.1775], ['Tlalnepantla', 19.5325, -99.1945], ['San Rafael', 19.5555, -99.1985], ['Lechería', 19.5945, -99.1915]],
  },
  {
    id: 'TE', system: 'trolebus', name: 'Trolebús Elevado L10', route: 'Constitución de 1917 — Mixcoac Oriente', height: 1.6,
    stations: [['Constitución de 1917', 19.3459, -99.0638], ['Universidad Iztapalapa', 19.3485, -99.0745], ['Lomas Estrella', 19.3415, -99.0895], ['Cerro de la Estrella', 19.3435, -99.1005], ['Atlalilco', 19.3562, -99.1014]],
  },
];

// Simulated operation (based on published STC averages; not live telemetry)
export const LINE_HEADWAYS_MIN = { '1': 2.0, '2': 2.0, '3': 2.0, '4': 6.0, '5': 4.0, '6': 6.0, '7': 3.5, '8': 3.0, '9': 3.0, A: 3.5, B: 3.0, '12': 4.0 };
export const AVG_SPEED_KMH = 36;
export const DWELL_SEC = 22;
