// Natural features of the Valley of Mexico (approximate footprints)

// Forests & large green areas: polygon-ish ellipses (center + radii in world units)
export const FORESTS = [
  { name: 'Bosque de Chapultepec', lat: 19.4185, lon: -99.1955, rx: 4.2, rz: 2.8, rot: 0.2, type: 'Bosque urbano', area: '678 ha', desc: 'El bosque urbano más grande e importante de la ciudad, dividido en tres secciones. Alberga el Castillo, museos, lagos y el Zoológico.' },
  { name: 'Desierto de los Leones', lat: 19.312, lon: -99.305, rx: 6.0, rz: 5.0, rot: 0.4, type: 'Parque Nacional', area: '1,529 ha', desc: 'Primer Parque Nacional de México (1917). Bosque de oyamel y pino con el ex convento carmelita del siglo XVII.' },
  { name: 'Bosque de Tlalpan', lat: 19.2945, lon: -99.1955, rx: 2.6, rz: 2.2, rot: 0, type: 'Área Natural Protegida', area: '252 ha', desc: 'Bosque sobre derrames de lava del Xitle, con encinos, pirul y fauna nativa.' },
  { name: 'Reserva Ecológica del Pedregal (REPSA)', lat: 19.315, lon: -99.188, rx: 2.4, rz: 1.6, rot: 0.3, type: 'Reserva ecológica', area: '237 ha', desc: 'Ecosistema único de matorral xerófilo sobre roca volcánica dentro de Ciudad Universitaria.' },
  { name: 'Bosque de San Juan de Aragón', lat: 19.4605, lon: -99.0705, rx: 2.8, rz: 2.4, rot: 0, type: 'Bosque urbano', area: '162 ha', desc: 'Segundo bosque urbano más grande de la ciudad, con lago, zoológico y pista de atletismo.' },
  { name: 'Cerro de la Estrella', lat: 19.3425, lon: -99.0885, rx: 2.6, rz: 2.0, rot: 0.5, type: 'Parque Nacional', area: '1,100 ha', desc: 'Huizachtépetl: sitio de la ceremonia mexica del Fuego Nuevo cada 52 años.', hill: 2.0 },
  { name: 'Sierra de Guadalupe', lat: 19.535, lon: -99.125, rx: 5.5, rz: 3.2, rot: -0.3, type: 'Área Natural Protegida', area: '5,300 ha', desc: 'Cadena montañosa que delimita el norte de la ciudad, con el Cerro del Chiquihuite.', hill: 3.4 },
  { name: 'Cerro del Peñón de los Baños', lat: 19.4425, lon: -99.0825, rx: 0.9, rz: 0.8, rot: 0, type: 'Cerro', area: '—', desc: 'Antiguo islote volcánico del Lago de Texcoco con aguas termales.', hill: 1.2 },
  { name: 'Bosque de Tláhuac', lat: 19.2875, lon: -99.031, rx: 1.4, rz: 1.1, rot: 0, type: 'Bosque urbano', area: '80 ha', desc: 'Área verde con lago artificial en el oriente de la ciudad.' },
  { name: 'Parque Ecológico de Xochimilco', lat: 19.2935, lon: -99.0945, rx: 2.0, rz: 1.4, rot: 0.2, type: 'Parque ecológico', area: '215 ha', desc: 'Humedal restaurado junto a la pista olímpica de canotaje de Cuemanco.' },
];

// Smaller city parks (circles)
export const PARKS = [
  { name: 'Alameda Central', lat: 19.4357, lon: -99.1441, r: 1.1, desc: 'El parque público más antiguo de América (1592).' },
  { name: 'Parque México', lat: 19.4122, lon: -99.1695, r: 0.9, desc: 'Corazón art déco de la colonia Condesa.' },
  { name: 'Parque España', lat: 19.4165, lon: -99.1735, r: 0.6, desc: 'Parque vecinal de la Condesa.' },
  { name: 'Viveros de Coyoacán', lat: 19.3542, lon: -99.1712, r: 1.4, desc: 'Vivero forestal creado por Miguel Ángel de Quevedo en 1907.' },
  { name: 'Parque Hundido', lat: 19.3785, lon: -99.1785, r: 0.9, desc: 'Antigua ladrillera convertida en parque, con reloj floral.' },
  { name: 'Parque de los Venados', lat: 19.3706, lon: -99.1583, r: 0.8, desc: 'Parque Francisco Villa en la colonia Portales.' },
  { name: 'Deportivo Los Galeana', lat: 19.4835, lon: -99.1170, r: 0.8, desc: 'Gran deportivo en Gustavo A. Madero.' },
  { name: 'Ciudad Deportiva Magdalena Mixhuca', lat: 19.4035, lon: -99.0935, r: 1.6, desc: 'Complejo deportivo con el Autódromo y el Foro Sol.' },
  { name: 'Parque Tezozómoc', lat: 19.4875, lon: -99.2085, r: 1.0, desc: 'Parque que recrea la cuenca lacustre del Valle de México.' },
  { name: 'Huayamilpas', lat: 19.3295, lon: -99.1555, r: 0.7, desc: 'Parque ecológico con cuerpo de agua en Coyoacán.' },
];

// Lakes & water bodies (polygons in lat/lon)
export const LAKES = [
  {
    name: 'Lago Nabor Carrillo (remanente de Texcoco)',
    desc: 'Lago artificial de 1,000 ha creado en 1982 en el antiguo vaso del Lago de Texcoco para regular inundaciones y conservar aves migratorias.',
    poly: [[19.475, -99.005], [19.47, -98.985], [19.455, -98.982], [19.448, -98.998], [19.458, -99.012]],
  },
  {
    name: 'Lago de Chapultepec',
    desc: 'Lagos artificiales de la Primera y Segunda Sección del Bosque de Chapultepec.',
    poly: [[19.4225, -99.1835], [19.421, -99.1805], [19.4185, -99.1815], [19.4195, -99.185]],
  },
  {
    name: 'Lago de San Juan de Aragón',
    desc: 'Lago de 12 ha en el centro del Bosque de Aragón.',
    poly: [[19.4625, -99.0725], [19.4615, -99.0685], [19.4585, -99.069], [19.459, -99.0735]],
  },
  {
    name: 'Lago de Xochimilco y Canales',
    desc: 'Último remanente vivo del sistema lacustre mexica: 180 km de canales y chinampas, Patrimonio de la Humanidad (UNESCO, 1987).',
    poly: [[19.285, -99.115], [19.29, -99.09], [19.278, -99.075], [19.262, -99.08], [19.258, -99.105], [19.268, -99.12]],
  },
  {
    name: 'Pista Olímpica de Canotaje Cuemanco',
    desc: 'Pista de remo de 2.2 km construida para los Juegos Olímpicos de 1968.',
    poly: [[19.2885, -99.1055], [19.2895, -99.0855], [19.2875, -99.0855], [19.2865, -99.1055]],
  },
  {
    name: 'Lagos de Tláhuac (Los Reyes)',
    desc: 'Humedal remanente del antiguo Lago de Chalco.',
    poly: [[19.285, -99.0], [19.28, -98.975], [19.268, -98.98], [19.27, -99.005]],
  },
];

// Surface (open-air) rivers and canals
export const SURFACE_RIVERS = [
  {
    name: 'Río Magdalena',
    desc: 'El último río vivo a cielo abierto de la CDMX, nace en el Desierto de los Leones / Los Dinamos.',
    points: [[19.285, -99.285], [19.305, -99.255], [19.325, -99.225], [19.338, -99.205], [19.345, -99.19]],
  },
  {
    name: 'Canal Nacional',
    desc: 'Canal prehispánico que conectaba Xochimilco con el centro de Tenochtitlan; hoy parque lineal.',
    points: [[19.288, -99.1], [19.31, -99.115], [19.33, -99.125], [19.355, -99.128]],
  },
  {
    name: 'Gran Canal del Desagüe',
    desc: 'Canal a cielo abierto de 47 km inaugurado por Porfirio Díaz en 1900 para drenar el valle hacia el norte.',
    points: [[19.435, -99.105], [19.455, -99.088], [19.475, -99.068], [19.4909, -99.0467], [19.53, -99.03]],
  },
  {
    name: 'Río de los Remedios',
    desc: 'Límite natural entre CDMX y el Estado de México al norte.',
    points: [[19.515, -99.165], [19.505, -99.12], [19.495, -99.075], [19.4909, -99.0467]],
  },
];
