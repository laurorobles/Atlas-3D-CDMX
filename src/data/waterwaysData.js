// Xochimilco Canal Network, Historical Evolution (1325 - Present), Embarcaderos,
// and Complete Water Bodies of Mexico City (Lagos, Presas, Humedales).

export const XOCHIMILCO_CANALS = [
  {
    name: 'Canal de Cuemanco (Xochimilco)',
    desc: 'Principal arteria turística y ecológica de la zona chinampera norte, junto a la Pista Olímpica de Remo.',
    points: [[19.288, -99.104], [19.278, -99.101], [19.268, -99.098], [19.260, -99.095]],
  },
  {
    name: 'Canal de Apatlaco / Nativitas',
    desc: 'Canal histórico de trajineras que conecta el Embarcadero Nativitas con las chinampas tradicionales.',
    points: [[19.255, -99.098], [19.262, -99.092], [19.270, -99.086], [19.279, -99.082]],
  },
  {
    name: 'Canal de Japón y Laguna de Toro',
    desc: 'Zona de humedales y chinampas productivas en el corazón de la Reserva Ecológica de Xochimilco, hábitat del ajolote.',
    points: [[19.274, -99.105], [19.272, -99.092], [19.268, -99.080], [19.263, -99.074]],
  },
  {
    name: 'Canal de la Viga (Trazo Histórico hacia Tenochtitlan)',
    desc: 'Antigua vía fluvial navegable que conectaba las chinampas de Xochimilco directo con el Mercado de Jamaica y el Centro Histórico hasta el siglo XX.',
    points: [[19.288, -99.104], [19.325, -99.118], [19.365, -99.122], [19.403, -99.122], [19.425, -99.125]],
  },
];

// Historical extent scale of the Southern Xochimilco-Chalco Lake across the 6 eras
export const XOCHIMILCO_ERA_SCALES = {
  1325: { scale: 2.3, opacity: 0.48, note: 'Gran Lago dulce de Xochimilco–Chalco en su máxima extensión.' },
  1519: { scale: 2.15, opacity: 0.44, note: 'Red chinampera en auge; navegación directa por el Canal de la Viga hasta Tenochtitlan.' },
  1628: { scale: 1.75, opacity: 0.36, note: 'Lago virreinal activo; abasto de flores y verduras en canoas.' },
  1855: { scale: 1.35, opacity: 0.3, note: 'Reducción gradual; el Paseo de la Viga sigue siendo navegable.' },
  1950: { scale: 1.05, opacity: 0.22, note: 'Entubamiento de manantiales y retroceso por crecimiento urbano.' },
  1970: { scale: 0.98, opacity: 0.2, note: 'Urbanización acelerada del sur de la ciudad.' },
  1985: { scale: 0.92, opacity: 0.18, note: 'Declaratoria de Patrimonio Mundial UNESCO (1987).' },
  2026: { scale: 0.85, opacity: 0.16, note: '180 km de canales remanentes, Patrimonio UNESCO (1987) y refugio del ajolote.' },
  2050: { scale: 1.05, opacity: 0.24, note: 'Restauración de humedales y parques esponja en el sur.' },
  2100: { scale: 1.45, opacity: 0.32, note: 'Expansión del vaso regulador sur ante tormentas extremas.' },
  2200: { scale: 1.9, opacity: 0.4, note: 'Reconexión progresiva de los lagos de Xochimilco y Texcoco.' },
  2500: { scale: 2.35, opacity: 0.48, note: 'Gran Lago dulce del sur completamente regenerado.' },
};

export const XOCHIMILCO_EMBARCADEROS = [
  { name: 'Embarcadero Nativitas', lat: 19.2548, lon: -99.0975, icon: '🛶', desc: 'El embarcadero más famoso y tradicional de Xochimilco para recorridos en trajinera.' },
  { name: 'Embarcadero Cuemanco', lat: 19.2865, lon: -99.1028, icon: '🛶', desc: 'Puerta norte a los canales ecológicos, zona de ajolotarios y la Pista de Canotaje.' },
  { name: 'Isla de las Muñecas (Xochimilco)', lat: 19.2725, lon: -99.0878, icon: '🏝️', desc: 'Chinampa célebre en los canales profundos de la Laguna de Teshuilo.' },
];

// Complete Water Bodies of Mexico City (Presas, Lagos, Humedales)
export const CDMX_WATER_BODIES = [
  { name: 'Presa Anzaldo', kind: 'Presa reguladora', lat: 19.3168, lon: -99.2165, r: 0.85, icon: '💧', desc: 'Presa reguladora sobre el Río Magdalena en Periférico Sur, vital contra inundaciones.' },
  { name: 'Presa Tarango', kind: 'Presa / Barranca', lat: 19.3635, lon: -99.2185, r: 0.75, icon: '💧', desc: 'Cuerpo de agua y área de valor ambiental en las barrancas de Álvaro Obregón.' },
  { name: 'Presa Mixcoac', kind: 'Presa reguladora', lat: 19.3685, lon: -99.2085, r: 0.65, icon: '💧', desc: 'Embalse histórico en el poniente para captar escurrimientos de la Sierra de las Cruces.' },
  { name: 'Lago Mayor y Menor de Chapultepec', kind: 'Lago urbano', lat: 19.4205, lon: -99.1845, r: 1.0, icon: '🌊', desc: 'Lagos emblemáticos de la 1ª y 2ª Sección del Bosque de Chapultepec.' },
  { name: 'Lago del Parque Tezozómoc', kind: 'Lago urbano', lat: 19.4875, lon: -99.2085, r: 0.85, icon: '🌊', desc: 'Lago artificial diseñado a escala del antiguo Lago de Texcoco en Azcapotzalco.' },
  { name: 'Lago de San Juan de Aragón', kind: 'Lago urbano', lat: 19.4605, lon: -99.0705, r: 0.95, icon: '🌊', desc: 'Lago de 12 hectáreas y humedal artificial en Gustavo A. Madero.' },
  { name: 'Humedales de Tláhuac / Lago de los Reyes', kind: 'Humedal / Lago', lat: 19.274, lon: -98.995, r: 1.4, icon: '🦆', desc: 'Último remanente del antiguo Lago de Chalco, santuario de aves migratorias.' },
  { name: 'Lago de Huayamilpas', kind: 'Lago ecológico', lat: 19.3295, lon: -99.1555, r: 0.65, icon: '💧', desc: 'Lago alimentado por manantiales en el Parque Ecológico Huayamilpas, Coyoacán.' },
];
