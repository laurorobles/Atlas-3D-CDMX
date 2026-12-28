# Atlas 3D CDMX — by Extasis Records

Maqueta 3D isométrica e interactiva de la **Ciudad de México y el Valle de México** que abarca **1,175 años de historia y futuro (1325 – 2500)**, integrando la red completa de **Movilidad Integrada**, el **subsuelo**, la **topografía 3D**, **datos en tiempo real** y un **Sintetizador Generativo (Modo Synth CDMX)**.

* **Versión Web en Vivo:** https://laurorobles.github.io/Atlas-3D-CDMX/
* **Repositorio:** https://github.com/laurorobles/Atlas-3D-CDMX

## Características Principales

### 1. Movilidad Integrada y Rutas 3D
* **Metro CDMX (12 líneas · 195 estaciones):** Elevaciones reales (elevada, superficial, subterránea y profunda), **174 pictogramas vectoriales locales**, simulación de trenes por horarios, navegación estación por estación (`← Anterior / Siguiente →`) y **Calculador de Rutas 3D (A → B)**.
* **Toggles independientes + Modo Solo (`S`):** Metro, Metrobús, Cablebús, Trolebús Elevado, Tren Ligero, Tren Suburbano, **Tren Interurbano "El Insurgente"**, **Aeropuertos (AICM T1/T2, AIFA)**, **Centrales Camioneras (Norte, TAPO, Sur, Poniente)** y **Ciclovías**.

### 2. Máquina del Tiempo 3D (1325 – 2500)
* **Pasado y Presente (`1325 · 1519 · 1628 · 1855 · 1950 · 1970 · 1985 · Hoy`):** Filtrado cronológico estricto de todas las capas, sustitución arquitectónica por época, evolución del Lago de Texcoco y los **Canales de Xochimilco**, más botón **👻 Metro Hoy** para comparar el Metro actual sobre Tenochtitlan.
* **Proyecciones Futuras (`2050 · 2100 · 2200 · 2500`):** Basadas en el **Plan Maestro del Metro**, estudios de **UNAM ICAyCC** y **AGU (subsidencia a 150 años)**: Ciudad Esponja, Tren México–Querétaro, Torres Bioclimáticas en roca firme, Corredores Aéreos Trans-Lacustres y Bio-Arcologías.

### 3. Topografía, Agua, Subsuelo y Territorio
* **Topografía 3D continua (Malla DEM):** Gradiente hipsométrico, volcanes en el horizonte (**Popocatépetl e Iztaccíhuatl**), exageración vertical (1×–4×) y **Derrame de lava del Volcán Xitle (~250 d.C.)**.
* **Agua y Subsuelo:** Gran Sistema de **Drenaje Profundo (TEO, TEC, Interceptores, Lumbreras)**, **Hallazgos INAH** (Ehécatl, Mamut de Talismán, Templo Mayor, Tlatelolco, Cuicuilco), **Hundimientos (Subsidencia)**, **Canales de Xochimilco**, ríos entubados y presas/lagos de la CDMX.
* **Infraestructura y Patrimonio:** Avenidas Principales, **Red de Fibra Óptica (Anillo Metropolitano)**, Antenas, Red Eléctrica (400/230 kV), Zonificación Sísmica, **Densidad de Población 3D (1325–2500)**, Iglesias/Catedrales, Panteones Emblemáticos, Museos/Mercados, Límite CDMX, **16 Alcaldías**, Colonias y Señoríos Prehispánicos.

### 4. Datos en Tiempo Real, Navegación y Synth CDMX
* **En Vivo:** Clima y Calidad del Aire (Open-Meteo) + **Ecobici GBFS en tiempo real** (`InstancedMesh`).
* **Navegación Avanzada:** Zoom hacia el cursor (*Zoom-to-Cursor*), doble clic para volar, teclado (`WASD` / Flechas / `Q` / `E` / `+` / `−`), Brújula interactiva, botón `2D ↔ 3D`, **Tours Guiados 3D**, Modo Día/Noche, Pantalla Limpia (`👁️`), Postal 3D en PNG (`⬇️`) y diseño *Bottom Sheet* optimizado para teléfonos.
* **Modo Synth CDMX (Opcional):** Sintetizador Web Audio API autogenerativo con escalas, *Drone TEO* y ejecución interactiva al hacer clic en el mapa.

## Instalación Local

```bash
npm install
npm run dev
```

## Documentación Anexa
* [Manual de Uso](docs/MANUAL.md)
* [Fuentes, Mapas Históricos y Estudios Científicos](docs/FUENTES_Y_MAPAS.md)
