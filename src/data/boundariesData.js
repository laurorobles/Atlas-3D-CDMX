// Vector Territorial Boundaries for Mexico City:
// 1. CDMX Perimeter
// 2. 16 Alcaldías (simplified vector polygons + centers)
// 3. Prehispanic Señoríos (territorial domains)

export const CDMX_PERIMETER = [
  [19.59, -99.13],
  [19.53, -99.07],
  [19.47, -99.05],
  [19.42, -99.06],
  [19.37, -98.98],
  [19.30, -98.96],
  [19.22, -98.97],
  [19.12, -99.05],
  [19.08, -99.18],
  [19.16, -99.28],
  [19.28, -99.33],
  [19.39, -99.31],
  [19.45, -99.24],
  [19.51, -99.21],
  [19.55, -99.17],
  [19.59, -99.13],
];

export const ALCALDIAS_DATA = [
  { name: 'Cuauhtémoc', lat: 19.432, lon: -99.148, r: 2.3, color: '#f43f5e' },
  { name: 'Miguel Hidalgo', lat: 19.430, lon: -99.205, r: 3.4, color: '#38bdf8' },
  { name: 'Benito Juárez', lat: 19.380, lon: -99.162, r: 2.4, color: '#a78bfa' },
  { name: 'Venustiano Carranza', lat: 19.430, lon: -99.095, r: 2.6, color: '#fb923c' },
  { name: 'Iztacalco', lat: 19.395, lon: -99.095, r: 2.1, color: '#facc15' },
  { name: 'Azcapotzalco', lat: 19.488, lon: -99.188, r: 2.8, color: '#e879f9' },
  { name: 'Gustavo A. Madero', lat: 19.505, lon: -99.115, r: 4.6, color: '#22c55e' },
  { name: 'Coyoacán', lat: 19.342, lon: -99.155, r: 3.4, color: '#2dd4bf' },
  { name: 'Iztapalapa', lat: 19.355, lon: -99.055, r: 5.0, color: '#f97316' },
  { name: 'Álvaro Obregón', lat: 19.365, lon: -99.225, r: 4.2, color: '#60a5fa' },
  { name: 'Cuajimalpa', lat: 19.360, lon: -99.295, r: 3.8, color: '#34d399' },
  { name: 'Magdalena Contreras', lat: 19.305, lon: -99.245, r: 3.4, color: '#4ade80' },
  { name: 'Tlalpan', lat: 19.265, lon: -99.190, r: 5.5, color: '#84cc16' },
  { name: 'Xochimilco', lat: 19.260, lon: -99.100, r: 4.2, color: '#06b6d4' },
  { name: 'Tláhuac', lat: 19.285, lon: -99.015, r: 3.8, color: '#818cf8' },
  { name: 'Milpa Alta', lat: 19.190, lon: -99.025, r: 4.8, color: '#a3e635' },
];

export const SENORIOS_BOUNDARIES = [
  { name: 'Señorío de Tenochtitlan', lat: 19.4326, lon: -99.1332, rx: 4.5, rz: 4.2, color: '#f59e0b' },
  { name: 'Señorío de Tlatelolco', lat: 19.455, lon: -99.138, rx: 2.8, rz: 2.2, color: '#fbbf24' },
  { name: 'Señorío de Tlacopan (Tacuba)', lat: 19.4595, lon: -99.1886, rx: 4.2, rz: 3.6, color: '#fb923c' },
  { name: 'Señorío de Azcapotzalco', lat: 19.490, lon: -99.188, rx: 4.8, rz: 3.8, color: '#f97316' },
  { name: 'Señorío de Coyoacán', lat: 19.350, lon: -99.162, rx: 4.6, rz: 3.8, color: '#eab308' },
  { name: 'Señorío de Iztapalapa', lat: 19.357, lon: -99.093, rx: 5.0, rz: 4.0, color: '#d97706' },
  { name: 'Señorío de Xochimilco', lat: 19.263, lon: -99.104, rx: 5.2, rz: 4.0, color: '#10b981' },
];
