// Airports, Major Bus Terminals (Centrales Camioneras), Interurban/Commuter Rail, and Guided 3D Tours

export const AIRPORTS_DATA = [
  { name: 'AICM — Terminal 1', lat: 19.4363, lon: -99.0721, icon: '✈️', desc: 'Aeropuerto Internacional Benito Juárez (T1), principal hub aéreo de México inaugurado en 1952.' },
  { name: 'AICM — Terminal 2', lat: 19.4220, lon: -99.0794, icon: '✈️', desc: 'Terminal 2 del AICM, conectada por el Aerotrén y cercana a Metro Pantitlán.' },
  { name: 'Conexión AIFA (Norte / Santa Lucía)', lat: 19.565, lon: -99.035, icon: '🛫', desc: 'Corredor norte hacia el Aeropuerto Internacional Felipe Ángeles (Santa Lucía) y ramal del Tren Suburbano.' },
];

export const BUS_TERMINALS_DATA = [
  { name: 'Central de Autobuses del Norte', lat: 19.4791, lon: -99.1407, icon: '🚌', desc: 'Principal terminal terrestre hacia el norte y bajío de México (conectada a Metro Autobuses del Norte L5).' },
  { name: 'TAPO (Terminal de Autobuses de Oriente)', lat: 19.4301, lon: -99.1135, icon: '🚌', desc: 'Icónica cúpula diseñada por Juan José Díaz Infante (1978); rutas hacia el golfo y sureste (Metro San Lázaro).' },
  { name: 'Central de Autobuses del Sur (Tasqueña)', lat: 19.3442, lon: -99.1405, icon: '🚌', desc: 'Terminal hacia Morelos, Guerrero y el sur del país (Metro Tasqueña L2 y Tren Ligero).' },
  { name: 'Terminal de Autobuses Poniente (Observatorio)', lat: 19.3988, lon: -99.2008, icon: '🚌', desc: 'Terminal hacia Toluca, Michoacán y el occidente (Metro Observatorio L1 y Tren El Insurgente).' },
];

export const RAIL_LINES_DATA = [
  {
    id: 'insurgente',
    name: 'Tren Interurbano "El Insurgente"',
    route: 'Observatorio — Santa Fe — Toluca',
    color: '#9f1239',
    desc: 'Tren eléctrico interurbano de alta velocidad que conecta el Valle de Toluca con Santa Fe y Observatorio.',
    stations: [
      ['Observatorio (Interurbano)', 19.3983, -99.2004],
      ['Vasco de Quiroga', 19.3725, -99.2665],
      ['Santa Fe (Interurbano)', 19.3655, -99.2750],
      ['Salida a Lerma / Toluca', 19.335, -99.310],
    ],
  },
];

export const GUIDED_TOURS = [
  {
    id: 'tenochtitlan',
    name: 'Tour Tenochtitlan (1519)',
    eraIndex: 1, // 1519
    stops: ['Templo Mayor de Tenochtitlan', 'Recinto de México-Tlatelolco', 'Pirámide de Cuicuilco', 'Templo del Fuego Nuevo'],
  },
  {
    id: 'subsuelo',
    name: 'Tour Subsuelo (INAH + TEO)',
    eraIndex: 5, // Hoy
    stops: ['Pirámide de Ehécatl', 'Mamut de Talismán', 'Lumbrera 0 — Inicio TEO', 'Confluencia TEC (Tenayuca)'],
  },
  {
    id: 'reforma',
    name: 'Tour Reforma – Centro',
    eraIndex: 5, // Hoy
    stops: ['Castillo de Chapultepec', 'Torre Mayor / Reforma', 'Ángel de la Independencia', 'Monumento a la Revolución', 'Palacio de Bellas Artes', 'Zócalo / Palacio Nacional'],
  },
];
