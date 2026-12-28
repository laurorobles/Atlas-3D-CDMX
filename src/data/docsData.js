// Organized Documentation, Historical Map Archives, Official Iconography & Open Data Sources
// Annex integrated directly into Atlas 3D CDMX

export const DOCS_SECTIONS = [
  {
    title: 'Mapas Históricos y Cartografía',
    items: [
      {
        name: 'David Rumsey Map Collection — Mexico City',
        url: 'https://www.davidrumsey.com/luna/servlet/view/all/where/Mexico+City+%28Mexico%29',
        desc: 'Archivo digital de alta resolución con mapas históricos de la Ciudad de México y el Valle de México.',
      },
      {
        name: 'Old Maps Online — Ciudad de México',
        url: 'https://www.oldmapsonline.org/es/Ciudad_de_M%C3%A9xico',
        desc: 'Buscador georreferenciado de mapas históricos de la CDMX a lo largo de los siglos.',
      },
      {
        name: 'Wikimedia Commons — Maps of Tenochtitlan & CDMX',
        url: 'https://commons.wikimedia.org/wiki/Category:Maps_of_Tenochtitlan',
        desc: 'Mapa de Núremberg (1524), Mapa de Uppsala (1550), planos virreinales de Trasmonte (1628) y Orozco y Berra.',
      },
      {
        name: 'Mapoteca Manuel Orozco y Berra (SADER)',
        url: 'https://mapoteca.siap.gob.mx/',
        desc: 'Acervo cartográfico histórico, topográfico e hidrográfico oficial de México.',
      },
    ],
  },
  {
    title: 'Iconografía Oficial y Movilidad Integrada (LGACDMX)',
    items: [
      {
        name: 'Manual de Identidad — Jefatura de Gobierno CDMX',
        url: 'https://jefaturadegobierno.cdmx.gob.mx/manual-de-identidad',
        desc: 'Paquetes oficiales de iconografía, tipografías y sistema visual institucional.',
      },
      {
        name: 'Manual de Integración Gráfica MI 2024 (SEMOVI)',
        url: 'https://www.semovi.cdmx.gob.mx/storage/app/media/comites/Manual%20MI%202024.pdf',
        desc: 'Retículas, colores Pantone y señalética oficial de Movilidad Integrada.',
      },
      {
        name: 'Mapa Oficial de Movilidad Integrada (PDF Vectorial)',
        url: 'https://metro.cdmx.gob.mx/storage/app/media/red/mapa_transporte_cdxm_150419.pdf',
        desc: 'Mapa oficial en formato vectorial del STC Metro y sistemas conectados.',
      },
      {
        name: 'Wikimedia Commons — Categoría Movilidad Integrada',
        url: 'https://commons.wikimedia.org/wiki/Category:Movilidad_Integrada',
        desc: 'Logotipos SVG oficiales de Metro, Metrobús, Cablebús, STE (Trolebús/Tren Ligero), RTP y Ecobici.',
      },
      {
        name: 'GitHub: yorkfx/icons-metro-df',
        url: 'https://github.com/yorkfx/icons-metro-df',
        desc: 'Fuente vectorial con los 174 pictogramas oficiales de estaciones del Metro CDMX y Tren Suburbano.',
      },
    ],
  },
  {
    title: 'Datos Abiertos, APIs en Vivo e Infraestructura',
    items: [
      {
        name: 'Ecobici CDMX — Feed en Tiempo Real (GBFS)',
        url: 'https://gbfs.mex.lyftbikes.com/gbfs/gbfs.json',
        desc: 'Disponibilidad en vivo de bicicletas y anclajes en todas las cicloestaciones.',
      },
      {
        name: 'Portal de Datos Abiertos CDMX (ADIP / SEMOVI)',
        url: 'https://datos.cdmx.gob.mx/',
        desc: 'GTFS estático del Metro, Metrobús, Cablebús, Trolebús, calidad del aire (SIMAT) y capas GIS.',
      },
      {
        name: 'GitHub: galigaribaldi/Apimetro',
        url: 'https://github.com/galigaribaldi/Apimetro',
        desc: 'API REST open-source que expone geometrías GeoJSON de la movilidad de la CDMX.',
      },
      {
        name: 'Open-Meteo — Clima y Calidad del Aire en Vivo',
        url: 'https://open-meteo.com/',
        desc: 'API abierta de temperatura, viento, precipitación y PM2.5 / AQI en tiempo real.',
      },
      {
        name: 'INAH — Salvamento Arqueológico y Conagua (TEO / TEC)',
        url: 'https://www.inah.gob.mx/',
        desc: 'Documentación de hallazgos en excavaciones del Metro (Ehécatl, Mamut de Talismán) y Drenaje Profundo.',
      },
      {
        name: 'UNAM ICAyCC / AGU — Subsidencia (150 años) y Clima CDMX',
        url: 'https://www.atmosfera.unam.mx/',
        desc: 'Proyecciones científicas de hundimiento de hasta 30 m, cambio climático (-25% lluvia) y transición a Ciudad Esponja (2050–2200).',
      },
    ],
  },
];
