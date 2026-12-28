// Major Avenues, Metropolitan Fiber Optic Network, Extra Piped Rivers,
// Historic Churches & Cathedrals, Emblematic Cemeteries (Panteones), and Colonias/Demarcaciones.

export const MAJOR_AVENUES = [
  {
    id: 'reforma',
    name: 'Paseo de la Reforma',
    length: '14.7 km',
    color: '#fbbf24',
    desc: 'Avenida monumental trazada en 1864 (Paseo de la Emperatriz), eje financiero, histórico y cultural de la CDMX.',
    points: [[19.372, -99.265], [19.418, -99.205], [19.424, -99.175], [19.427, -99.167], [19.435, -99.150], [19.448, -99.138]],
  },
  {
    id: 'insurgentes',
    name: 'Avenida de los Insurgentes',
    length: '28.8 km',
    color: '#f59e0b',
    desc: 'Una de las avenidas más largas del mundo; cruza la ciudad de norte a sur desde Indios Verdes hasta El Caminero.',
    points: [[19.495, -99.119], [19.465, -99.140], [19.446, -99.153], [19.423, -99.162], [19.392, -99.175], [19.350, -99.185], [19.324, -99.187], [19.289, -99.186]],
  },
  {
    id: 'periferico',
    name: 'Anillo Periférico',
    length: '95+ km (tramo CDMX)',
    color: '#fb923c',
    desc: 'Vía rápida circunvalatoria que rodea la Zona Metropolitana del Valle de México.',
    points: [[19.495, -99.235], [19.435, -99.215], [19.380, -99.195], [19.315, -99.210], [19.295, -99.150], [19.305, -99.095], [19.330, -99.065], [19.400, -99.055], [19.465, -99.055]],
  },
  {
    id: 'circuito',
    name: 'Circuito Interior Bicentenario',
    length: '42 km',
    color: '#fcd34d',
    desc: 'Anillo vial interno que conecta el Aeropuerto, Reforma, Chapultepec, Río Churubusco y Río Consulado.',
    points: [[19.461, -99.145], [19.458, -99.114], [19.435, -99.085], [19.380, -99.095], [19.355, -99.142], [19.365, -99.175], [19.420, -99.178], [19.455, -99.170], [19.461, -99.145]],
  },
  {
    id: 'tlalpan',
    name: 'Calzada de Tlalpan',
    length: '18 km',
    color: '#eab308',
    desc: 'Sigue el trazo milenario de la Calzada de Iztapalapa (1325), por donde entró Hernán Cortés en 1519.',
    points: [[19.425, -99.133], [19.400, -99.137], [19.361, -99.143], [19.320, -99.146], [19.288, -99.160]],
  },
  {
    id: 'eje-central',
    name: 'Eje Central Lázaro Cárdenas',
    length: '17 km',
    color: '#fde047',
    desc: 'Eje troncal norte–sur que atraviesa el Centro Histórico, Bellas Artes y la Torre Latinoamericana.',
    points: [[19.485, -99.142], [19.444, -99.140], [19.431, -99.141], [19.395, -99.145], [19.361, -99.151]],
  },
];

// Metropolitan Fiber Optic Rings & IXP / Data Center Nodes
export const FIBER_OPTIC_NETWORK = {
  nodes: [
    { name: 'IXP México / Nodo KIO (Santa Fe)', lat: 19.366, lon: -99.262, desc: 'Punto de intercambio de tráfico de Internet (IXP) y centro de datos de alta densidad.' },
    { name: 'Nodo Fibra Reforma–Polanco', lat: 19.432, lon: -99.190, desc: 'Anillo metropolitano de fibra oscura para corporativos y telecomunicaciones.' },
    { name: 'Nodo Central de Telecomunicaciones (Cuauhtémoc)', lat: 19.4315, lon: -99.1620, desc: 'Hub troncal de fibra óptica nacional e interconexión de carriers.' },
    { name: 'Nodo Industrial Vallejo (Data Centers)', lat: 19.490, lon: -99.156, desc: 'Corredor norte de centros de datos y enlaces de fibra hacia Querétaro.' },
    { name: 'Nodo Del Valle / WTC', lat: 19.3948, lon: -99.1746, desc: 'Concentrador metropolitano sur-poniente de fibra óptica.' },
    { name: 'Nodo Oriente / AICM', lat: 19.436, lon: -99.080, desc: 'Enlace de telecomunicaciones aeroportuarias y fibra hacia el oriente.' },
  ],
  rings: [
    [
      [19.366, -99.262],
      [19.432, -99.190],
      [19.4315, -99.1620],
      [19.490, -99.156],
      [19.436, -99.080],
      [19.3948, -99.1746],
      [19.366, -99.262],
    ],
  ],
};

// Additional Piped Rivers of the Valley of Mexico
export const EXTRA_RIVERS = [
  { name: 'Río Mixcoac (Entubado)', points: [[19.373, -99.215], [19.372, -99.187], [19.370, -99.165], [19.368, -99.142]] },
  { name: 'Río Becerra (Entubado)', points: [[19.392, -99.210], [19.396, -99.188], [19.401, -99.175]] },
  { name: 'Río San Joaquín (Entubado)', points: [[19.442, -99.225], [19.445, -99.195], [19.452, -99.172]] },
  { name: 'Río Tacubaya (Entubado)', points: [[19.398, -99.215], [19.402, -99.188], [19.402, -99.170]] },
];

// Historic Churches & Cathedrals
export const CHURCHES_CATHEDRALS = [
  { name: 'Catedral Metropolitana', year: '1573–1813', lat: 19.4342, lon: -99.1331, desc: 'Sede de la Arquidiócesis Primada de México; la catedral más grande de América Latina.' },
  { name: 'Basílica de Santa María de Guadalupe', year: '1709 / 1976', lat: 19.4847, lon: -99.1178, desc: 'Santuario mariano más visitado de América, al pie del Cerro del Tepeyac.' },
  { name: 'Templo de Santo Domingo', year: '1736', lat: 19.4375, lon: -99.1337, desc: 'Joya del barroco novohispano en la Plaza de Santo Domingo.' },
  { name: 'Templo de San Francisco (Madero)', year: '1525 / 1716', lat: 19.4337, lon: -99.1401, desc: 'Antiguo convento grande de los franciscanos en la calle de Madero.' },
  { name: 'Templo de La Profesa', year: '1720', lat: 19.4335, lon: -99.1361, desc: 'Iglesia barroca histórica vinculada a la consumación de la Independencia.' },
  { name: 'Templo de San Hipólito', year: '1599–1740', lat: 19.4374, lon: -99.1476, desc: 'Erigido en conmemoración de la toma de Tenochtitlan; hoy dedicado a San Judas Tadeo.' },
  { name: 'Parroquia de San Juan Bautista (Coyoacán)', year: '1522–1552', lat: 19.3496, lon: -99.1623, desc: 'Uno de los templos más antiguos del Valle de México, en el corazón de Coyoacán.' },
  { name: 'Parroquia de San Jacinto (San Ángel)', year: '1566', lat: 19.3452, lon: -99.1902, desc: 'Antiguo convento dominico con atrio histórico en San Ángel.' },
  { name: 'Iglesia de la Sagrada Familia (Roma)', year: '1910–1925', lat: 19.4192, lon: -99.1602, desc: 'Templo neorrománico y neogótico icónico de la colonia Roma.' },
];

// Emblematic Cemeteries (Panteones Históricos)
export const CEMETERIES_DATA = [
  { name: 'Panteón Civil de Dolores', year: '1875', lat: 19.4065, lon: -99.2055, desc: 'El panteón civil más grande de la CDMX; alberga la Rotonda de las Personas Ilustres (Diego Rivera, Siqueiros, Rosario Castellanos).' },
  { name: 'Museo Panteón de San Fernando', year: '1832', lat: 19.4383, lon: -99.1494, desc: 'Panteón histórico del siglo XIX donde descansan Benito Juárez, Ignacio Zaragoza, Vicente Guerrero y Melchor Ocampo.' },
  { name: 'Panteón Francés de la Piedad', year: '1865', lat: 19.4062, lon: -99.1520, desc: 'Panteón histórico con arquitectura funeraria europea frente a Centro Médico.' },
  { name: 'Panteón Español', year: '1886', lat: 19.4565, lon: -99.2015, desc: 'Histórico cementerio de la comunidad española en México, cerca del Metro Panteones.' },
  { name: 'Panteón Jardín', year: '1941', lat: 19.3385, lon: -99.2115, desc: 'Famoso por albergar el lote de la ANDA con figuras de la Época de Oro del cine mexicano (Pedro Infante, Jorge Negrete).' },
  { name: 'Panteón Civil San Nicolás Tolentino', year: '1970', lat: 19.3220, lon: -99.0760, desc: 'Uno de los panteones más extensos del oriente de la ciudad, en Iztapalapa.' },
];

// Demarcaciones / Colonias y Barrios Emblemáticos
export const COLONIAS_DATA = [
  { name: 'Centro Histórico', lat: 19.433, lon: -99.135 },
  { name: 'Polanco', lat: 19.434, lon: -99.194 },
  { name: 'Roma / Condesa', lat: 19.415, lon: -99.166 },
  { name: 'Santa Fe', lat: 19.365, lon: -99.265 },
  { name: 'Del Valle / Narvarte', lat: 19.388, lon: -99.160 },
  { name: 'Coyoacán', lat: 19.350, lon: -99.162 },
  { name: 'San Ángel', lat: 19.346, lon: -99.190 },
  { name: 'Tepito / Lagunilla', lat: 19.444, lon: -99.126 },
  { name: 'Lindavista', lat: 19.490, lon: -99.132 },
  { name: 'Iztapalapa', lat: 19.358, lon: -99.090 },
  { name: 'Xochimilco', lat: 19.265, lon: -99.104 },
];
