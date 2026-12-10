# Atlas 3D CDMX — by Extasis Records

Maqueta 3D isométrica e interactiva de la **Ciudad de México** que integra la superficie urbana, la red completa de **Movilidad Integrada**, el **subsuelo** (Metro, Drenaje Profundo y hallazgos arqueológicos del INAH), una **Máquina del Tiempo (1325 – Hoy)**, datos en tiempo real y un **Sintetizador Generativo (Modo Synth CDMX)**.

## Características Principales

* **Red completa del Metro CDMX (12 líneas · 195 estaciones):** Elevaciones reales (elevada, superficial, subterránea y profunda), simulación de trenes por horarios, buscador universal (`/`) y **174 pictogramas vectoriales locales**.
* **Movilidad Integrada independiente:** Toggles por separado para **Metro, Metrobús, Cablebús, Trolebús Elevado, Tren Ligero, Tren Suburbano** y **Ciclovías**.
* **Máquina del Tiempo 3D (1325 – Hoy):** Sustituye los edificios modernos por la arquitectura, chinampas, calzadas, lagos y señoríos de cada época (*1325, 1519, 1628, 1855, 1950, Hoy*) con aparición cronológica de **25+ monumentos históricos**.
* **Subsuelo e Infraestructura:**
  * **Gran Sistema de Drenaje Profundo:** Túnel Emisor Oriente (TEO), Túnel Emisor Central (TEC), Interceptores y lumbreras verticales.
  * **Hallazgos INAH:** Pirámide de Ehécatl, Mamut de Talismán, Templo Mayor/Coyolxauhqui, Tlatelolco, Acueducto de Chapultepec, Mixcoac y Cuicuilco.
  * **Capas Territoriales:** Topografía 3D vectorial, Zonificación Sísmica, Red Eléctrica (400/230 kV), Antenas de Telecomunicaciones, Límite CDMX, 16 Alcaldías y Señoríos Prehispánicos.
* **Datos en Vivo:** Clima y Calidad del Aire (Open-Meteo) + **Ecobici en tiempo real (GBFS)**.
* **Modo Synth CDMX (Opcional):** Sintetizador Web Audio API autogenerativo y secuenciador polirrítmico con escalas, drone del drenaje profundo y ejecución interactiva al hacer clic en estaciones y monumentos.

## Instalación y Desarrollo Local

```bash
npm install
npm run dev
```

Compilar para producción:
```bash
npm run build
```

## Documentación Anexa
* [Manual de Uso](docs/MANUAL.md)
* [Fuentes, Mapas Históricos e Iconografía](docs/FUENTES_Y_MAPAS.md)

## Créditos y Licencias
* Iconografía del Metro CDMX y Movilidad Integrada bajo **Licencia de Gobierno Abierto de la Ciudad de México (LGACDMX)** y repositorio comunitario [`yorkfx/icons-metro-df`](https://github.com/yorkfx/icons-metro-df).
* Proyecto creado con React, Vite, Three.js y Web Audio API.
