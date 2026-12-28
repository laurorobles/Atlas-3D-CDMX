// Historical & Projected Population + 3D Spatial Density Distribution (1325 - 2500)
// Sources: INEGI, CONAPO, UN World Urbanization Prospects, historical estimates (Tenochtitlan).

export const ERA_POPULATION = {
  1325: { total: '~20,000 hab.', densityNote: 'Asentamiento inicial en el islote', centerWeight: 0.4, eastWeight: 0.05, westWeight: 0.05, northWeight: 0.05, southWeight: 0.05 },
  1519: { total: '~250,000 hab.', densityNote: 'Una de las urbes más grandes del mundo', centerWeight: 1.0, eastWeight: 0.1, westWeight: 0.18, northWeight: 0.12, southWeight: 0.2 },
  1628: { total: '~80,000 hab.', densityNote: 'Traza virreinal tras epidemias e inundaciones', centerWeight: 0.55, eastWeight: 0.05, westWeight: 0.1, northWeight: 0.06, southWeight: 0.1 },
  1855: { total: '~200,000 hab.', densityNote: 'Expansión hacia Reforma y Tacubaya', centerWeight: 0.75, eastWeight: 0.08, westWeight: 0.25, northWeight: 0.12, southWeight: 0.15 },
  1950: { total: '3.1 M hab.', densityNote: 'Inicio de la explosión urbana del s. XX', centerWeight: 1.4, eastWeight: 0.55, westWeight: 0.85, northWeight: 0.65, southWeight: 0.6 },
  1970: { total: '8.8 M hab.', densityNote: 'Metropolización acelerada (ZMVM)', centerWeight: 1.6, eastWeight: 1.25, westWeight: 1.1, northWeight: 1.2, southWeight: 0.9 },
  1985: { total: '14.5 M hab.', densityNote: 'Crecimiento masivo en Iztapalapa y Edomex', centerWeight: 1.5, eastWeight: 1.9, westWeight: 1.3, northWeight: 1.75, southWeight: 1.2 },
  2026: { total: '22.5 M hab.', densityNote: 'Megaciudad ZMVM (~9.2 M en CDMX)', centerWeight: 1.6, eastWeight: 2.4, westWeight: 1.65, northWeight: 2.2, southWeight: 1.55 },
  2050: { total: '24.8 M hab.', densityNote: 'Pico demográfico proyectado (CONAPO/ONU)', centerWeight: 1.7, eastWeight: 2.5, westWeight: 1.9, northWeight: 2.3, southWeight: 1.7 },
  2100: { total: '19.5 M hab.', densityNote: 'Migración hacia zonas de roca firme (poniente/sur)', centerWeight: 1.1, eastWeight: 1.1, westWeight: 2.2, northWeight: 1.4, southWeight: 1.95 },
  2200: { total: '14.0 M hab.', densityNote: 'Redistribución en islas y laderas altas', centerWeight: 0.7, eastWeight: 0.4, westWeight: 2.1, northWeight: 1.2, southWeight: 2.0 },
  2500: { total: '10.0 M hab.', densityNote: 'Bio-arcologías en equilibrio con la cuenca', centerWeight: 0.6, eastWeight: 0.2, westWeight: 1.9, northWeight: 1.3, southWeight: 2.1 },
};

// Spatial density nodes across the Valley of Mexico
export const POPULATION_NODES = [
  { name: 'Centro / Cuauhtémoc', lat: 19.433, lon: -99.140, region: 'center' },
  { name: 'Tlatelolco / Doctores', lat: 19.448, lon: -99.142, region: 'center' },
  { name: 'Benito Juárez / Roma–Del Valle', lat: 19.392, lon: -99.162, region: 'center' },
  { name: 'Iztapalapa Centro', lat: 19.358, lon: -99.075, region: 'east' },
  { name: 'Iztapalapa Oriente / Santa Marta', lat: 19.355, lon: -99.015, region: 'east' },
  { name: 'Nezahualcóyotl / Oriente', lat: 19.410, lon: -99.030, region: 'east' },
  { name: 'Tláhuac', lat: 19.295, lon: -99.025, region: 'east' },
  { name: 'Gustavo A. Madero / Aragón', lat: 19.485, lon: -99.110, region: 'north' },
  { name: 'Ecatepec / Norte', lat: 19.535, lon: -99.045, region: 'north' },
  { name: 'Azcapotzalco / Tlalnepantla', lat: 19.495, lon: -99.188, region: 'north' },
  { name: 'Polanco / Miguel Hidalgo', lat: 19.434, lon: -99.195, region: 'west' },
  { name: 'Álvaro Obregón / Santa Fe', lat: 19.368, lon: -99.245, region: 'west' },
  { name: 'Cuajimalpa / Lomas', lat: 19.375, lon: -99.290, region: 'west' },
  { name: 'Coyoacán / Pedregal', lat: 19.338, lon: -99.168, region: 'south' },
  { name: 'Tlalpan / Ajusco', lat: 19.275, lon: -99.195, region: 'south' },
  { name: 'Xochimilco', lat: 19.265, lon: -99.104, region: 'south' },
];
