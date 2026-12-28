import React, { useMemo, useState, useEffect, useRef } from 'react';
import {
  Layers, Search, X, Compass, Camera, Train, Radio, Eye, EyeOff, Box, Landmark, Bike, Zap, Activity, Wind, RotateCcw, Mountain, History, Music, BookOpen, ExternalLink, Sun, Moon, Route, SlidersHorizontal, Plus, Minus, Download, Ghost, ChevronDown, ChevronRight, Sparkles,
} from 'lucide-react';
import MetroScene3D from './components/MetroScene3D.jsx';
import { OfficialStationBadge, SystemLogo, getStationIconClass } from './components/OfficialIcons.jsx';
import { metroSynth, SYNTH_SCALES } from './audio/metroSynth.js';
import { DOCS_SECTIONS } from './data/docsData.js';
import { METRO_LINES, LEVEL_LABELS, buildStationIndex, geoToWorld } from './data/metroData.js';
import { ARCHAEOLOGY_FINDINGS, DRAINAGE_SHAFTS } from './data/subsoilData.js';
import { FORESTS, PARKS, LAKES } from './data/natureData.js';
import { TRANSIT_LINES, TRANSIT_SYSTEMS, LINE_HEADWAYS_MIN } from './data/transitData.js';
import {
  HISTORICAL_ERAS, MONUMENTS_DATA, BIKE_LANES, ANTENNAS_DATA, POWER_GRID,
} from './data/historyLayersData.js';
import {
  MAJOR_AVENUES, FIBER_OPTIC_NETWORK, CHURCHES_CATHEDRALS, CEMETERIES_DATA,
} from './data/urbanLayersData.js';
import { AIRPORTS_DATA, BUS_TERMINALS_DATA, RAIL_LINES_DATA, GUIDED_TOURS } from './data/terminalsData.js';
import { XOCHIMILCO_CANALS, XOCHIMILCO_EMBARCADEROS, CDMX_WATER_BODIES } from './data/waterwaysData.js';
import { ERA_POPULATION } from './data/populationData.js';

const fmtTime = (s) => {
  const h = Math.floor(s / 3600) % 24;
  const m = Math.floor((s % 3600) / 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
};

// Official Wikimedia Commons SVG URLs for CDMX Mobility Systems (with graceful fallback)
const OFFICIAL_SYSTEM_SVGS = {
  metro: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Metro_de_la_Ciudad_de_M%C3%A9xico_logo.svg',
  metrobus: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Metrob%C3%BAs_CDMX_logo.svg',
  cablebus: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Cableb%C3%BAs_logo.svg',
  trolebus: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Troleb%C3%BAs_CDMX_logo.svg',
  tren_ligero: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Tren_Ligero_CDMX_logo.svg',
};

function StationPictogram({ marker, size = 60 }) {
  const [imgFailed, setImgFailed] = useState(false);
  const c = marker.lines?.[0]?.color || marker.systemColor || '#38bdf8';

  // Wikimedia Commons standard naming for CDMX Metro station SVGs
  const wikiName = marker.markerType === 'station'
    ? `Metro_${marker.name.split('/')[0].trim().replace(/\s+/g, '_')}.svg`
    : null;
  const wikiUrl = wikiName ? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(wikiName)}` : null;

  useEffect(() => setImgFailed(false), [marker.name]);

  return (
    <div className="picto" style={{ width: size, height: size, '--c': c, overflow: 'hidden' }}>
      <div className="picto-inner" />
      {wikiUrl && !imgFailed ? (
        <img
          src={wikiUrl}
          alt={marker.name}
          onError={() => setImgFailed(true)}
          style={{ width: size * 0.72, height: size * 0.72, objectFit: 'contain', position: 'relative', zIndex: 2 }}
        />
      ) : (
        <span className="em" style={{ fontSize: size * 0.46 }}>{marker.icon || '🚇'}</span>
      )}
      {marker.lines && (
        <span className="num">{marker.lines.map((l) => l.id).join('·')}</span>
      )}
    </div>
  );
}

function Toggle({ on, onClick, onSolo, isSolo, icon, title, sub, color }) {
  return (
    <div className="toggle-row">
      <button className={`toggle ${on ? 'on' : ''}`} onClick={onClick} style={{ '--c': color }}>
        <span className="ic" style={{ background: `${color}22`, color }}>{icon}</span>
        <span className="txt">
          <b>{title}</b>
          {sub && <small>{sub}</small>}
        </span>
        <span className="switch" />
      </button>
      {onSolo && (
        <button
          className={`solo-btn ${isSolo ? 'on' : ''}`}
          onClick={onSolo}
          title={`Mostrar únicamente: ${title}`}
        >
          S
        </button>
      )}
    </div>
  );
}

function Slider({ label, value, onChange, min = 0, max = 100, suffix = '%' }) {
  const p = ((value - min) / (max - min)) * 100;
  return (
    <div className="slider-row">
      <div className="slider-head">
        <span>{label}</span>
        <span>{value}{suffix}</span>
      </div>
      <input type="range" min={min} max={max} value={value} style={{ '--p': `${p}%` }} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState('capas');
  const [panelOpen, setPanelOpen] = useState(() => (typeof window !== 'undefined' ? window.innerWidth >= 768 : true));
  const [hudHidden, setHudHidden] = useState(false);
  const [zoomTrigger, setZoomTrigger] = useState(null);
  const TODAY_ERA_INDEX = HISTORICAL_ERAS.findIndex((e) => e.year === 2026);
  const [eraIndex, setEraIndex] = useState(TODAY_ERA_INDEX >= 0 ? TODAY_ERA_INDEX : 7); // Default: Hoy (2026)
  const [cityOpacity, setCityOpacity] = useState(88);
  const [glow, setGlow] = useState(55);
  const [topoExaggeration, setTopoExaggeration] = useState(1.6);
  const [lightMode, setLightMode] = useState(false);
  const [routeFrom, setRouteFrom] = useState('');
  const [routeTo, setRouteTo] = useState('');
  const [compassAngle, setCompassAngle] = useState(0);

  const DEFAULT_SHOW = {
    city: true,
    buildings: true,
    monuments: true,
    nature: true,
    topography: true,
    xitle: true,
    subsidence: false,
    culture: true,
    history: true,
    metro: true,
    lake: true,
    drainage: true,
    archaeology: true,
    trains: true,
    bikes: true,
    antennas: true,
    seismic: false,
    power: false,
    ecobici: false,
    cdmxBorder: true,
    alcaldias: true,
    senorios: false,
    colonias: false,
    avenues: true,
    fiber: false,
    churches: false,
    cemeteries: false,
    terminals: true,
    xochimilco: true,
    population: false,
    future: true,
  };
  const DEFAULT_SYSTEMS = {
    metrobus: true,
    cablebus: true,
    trolebus: true,
    tren_ligero: true,
    suburbano: true,
  };

  const [show, setShow] = useState(DEFAULT_SHOW);
  const [visibleSystems, setVisibleSystems] = useState(DEFAULT_SYSTEMS);
  const [soloKey, setSoloKey] = useState(null);
  const [activePreset, setActivePreset] = useState('normal');
  const [openGroups, setOpenGroups] = useState({
    surface: true,
    infra: false,
    heritage: false,
    limits: false,
    subsoil: true,
  });

  const toggleGroup = (g) => setOpenGroups((prev) => ({ ...prev, [g]: !prev[g] }));

  const applyScenePreset = (presetId) => {
    setSoloKey(null);
    setActivePreset(presetId);
    const allOff = Object.fromEntries(Object.keys(DEFAULT_SHOW).map((k) => [k, false]));
    const sysOff = Object.fromEntries(Object.keys(DEFAULT_SYSTEMS).map((k) => [k, false]));
    const findEra = (yr) => {
      const idx = HISTORICAL_ERAS.findIndex((e) => e.year === yr);
      return idx >= 0 ? idx : TODAY_ERA_INDEX;
    };

    if (presetId === 'normal') {
      setEraIndex(TODAY_ERA_INDEX);
      setLightMode(false);
      setCityOpacity(88);
      setGlow(55);
      setShow(DEFAULT_SHOW);
      setVisibleSystems(DEFAULT_SYSTEMS);
      setCameraPreset({ name: 'north', ts: Date.now() });
    } else if (presetId === 'subsuelo') {
      setEraIndex(TODAY_ERA_INDEX);
      setCityOpacity(25);
      setShow({ ...allOff, city: true, metro: true, trains: true, drainage: true, archaeology: true, lake: true, cdmxBorder: true, alcaldias: true });
      setVisibleSystems(sysOff);
      setCameraPreset({ name: 'underground', ts: Date.now() });
    } else if (presetId === 'tenochtitlan') {
      setEraIndex(findEra(1519));
      setCityOpacity(90);
      setShow({ ...allOff, city: true, buildings: true, monuments: true, nature: true, xochimilco: true, topography: true, history: true, senorios: true, xitle: true, cdmxBorder: true, alcaldias: true });
      setVisibleSystems(sysOff);
      setCameraPreset({ name: 'isometric', ts: Date.now() });
    } else if (presetId === 'nocturna') {
      setEraIndex(TODAY_ERA_INDEX);
      setLightMode(false);
      setCityOpacity(92);
      setGlow(75);
      setShow({ ...DEFAULT_SHOW, fiber: true, avenues: true, antennas: true, monuments: true, buildings: true, metro: true, trains: true, cdmxBorder: true, alcaldias: true });
      setVisibleSystems(DEFAULT_SYSTEMS);
      setCameraPreset({ name: 'centro', ts: Date.now() });
    } else if (presetId === 'futuro2100') {
      setEraIndex(findEra(2100));
      setCityOpacity(75);
      setShow({ ...allOff, city: true, buildings: true, topography: true, xochimilco: true, history: true, future: true, population: true, metro: true, trains: true, cdmxBorder: true, alcaldias: true });
      setVisibleSystems(DEFAULT_SYSTEMS);
      setCameraPreset({ name: 'isometric', ts: Date.now() });
    } else if (presetId === 'futuro2500') {
      setEraIndex(findEra(2500));
      setCityOpacity(65);
      setShow({ ...allOff, city: true, topography: true, nature: true, xochimilco: true, history: true, future: true, cdmxBorder: true, alcaldias: true });
      setVisibleSystems(sysOff);
      setCameraPreset({ name: 'isometric', ts: Date.now() });
    } else if (presetId === 'demografia') {
      setEraIndex(TODAY_ERA_INDEX);
      setCityOpacity(55);
      setShow({ ...allOff, city: true, population: true, alcaldias: true, cdmxBorder: true, history: true });
      setVisibleSystems(sysOff);
      setCameraPreset({ name: 'isometric', ts: Date.now() });
    }
  };

  const soloLayer = (key) => {
    if (soloKey === key) {
      setSoloKey(null);
      setShow(DEFAULT_SHOW);
      setVisibleSystems(DEFAULT_SYSTEMS);
      return;
    }
    setSoloKey(key);
    const allOff = Object.fromEntries(Object.keys(DEFAULT_SHOW).map((k) => [k, false]));
    const sysOff = Object.fromEntries(Object.keys(DEFAULT_SYSTEMS).map((k) => [k, false]));
    if (key in DEFAULT_SHOW) {
      allOff[key] = true;
      allOff.cdmxBorder = true;
      allOff.alcaldias = true;
      setShow(allOff);
      setVisibleSystems(sysOff);
    } else if (key in DEFAULT_SYSTEMS) {
      sysOff[key] = true;
      allOff.cdmxBorder = true;
      allOff.alcaldias = true;
      setShow(allOff);
      setVisibleSystems(sysOff);
    }
  };

  const handleReset = () => {
    setSoloKey(null);
    setActivePreset('normal');
    setShow(DEFAULT_SHOW);
    setVisibleSystems(DEFAULT_SYSTEMS);
    setVisibleLines(Object.fromEntries(METRO_LINES.map((l) => [l.id, true])));
    setEraIndex(TODAY_ERA_INDEX >= 0 ? TODAY_ERA_INDEX : 7);
    setCityOpacity(88);
    setGlow(55);
    setTopoExaggeration(1.6);
    setLightMode(false);
    setRouteFrom('');
    setRouteTo('');
    setSelected(null);
    setQuery('');
    setCameraMode('ortho');
    setCameraPreset({ name: 'north', ts: Date.now() });
  };

  const [visibleLines, setVisibleLines] = useState(() => Object.fromEntries(METRO_LINES.map((l) => [l.id, true])));
  const [cameraMode, setCameraMode] = useState('ortho');
  const [cameraPreset, setCameraPreset] = useState({ name: 'north', ts: 0 });
  const [focusMarker, setFocusMarker] = useState(null);
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [query, setQuery] = useState('');
  const [searchCat, setSearchCat] = useState('all'); // 'all' | 'station' | 'history' | 'terminal' | 'nature'
  const [timeScale, setTimeScale] = useState(10);
  const [sim, setSim] = useState({ time: 8 * 3600, trains: 0, inService: true });
  const [simJump, setSimJump] = useState(null);

  // Synth & Docs states
  const [synthOn, setSynthOn] = useState(false);
  const [synthScale, setSynthScale] = useState('pentatonic_minor');
  const [synthAuto, setSynthAuto] = useState(true);
  const [synthDrone, setSynthDrone] = useState(false);
  const [synthVol, setSynthVol] = useState(45);
  const [synthSpace, setSynthSpace] = useState(40);
  const [docsOpen, setDocsOpen] = useState(false);

  const toggleSynth = () => {
    const next = !synthOn;
    setSynthOn(next);
    metroSynth.setEnabled(next);
  };

  const handleSelectMarker = (m) => {
    setSelected(m);
    if (synthOn && m) {
      metroSynth.triggerMarker(m, HISTORICAL_ERAS[eraIndex]?.year ?? 2026);
    }
  };

  const [activeTour, setActiveTour] = useState(null);
  const [isTopView, setIsTopView] = useState(false);
  const [ghostMetro, setGhostMetro] = useState(false);

  const capturePostcard = () => {
    const srcCanvas = document.querySelector('canvas');
    if (!srcCanvas) return;
    const out = document.createElement('canvas');
    out.width = srcCanvas.width;
    out.height = srcCanvas.height;
    const ctx = out.getContext('2d');
    ctx.drawImage(srcCanvas, 0, 0);
    // Watermark badge
    const pad = 24;
    ctx.fillStyle = 'rgba(10, 15, 28, 0.82)';
    ctx.beginPath();
    ctx.roundRect(pad, out.height - 76, 420, 52, 12);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 20px "Space Grotesk", sans-serif';
    ctx.fillText(`Atlas 3D CDMX · ${HISTORICAL_ERAS[eraIndex]?.label || 'Hoy'}`, pad + 18, out.height - 44);
    const link = document.createElement('a');
    link.download = `atlas-3d-cdmx-${HISTORICAL_ERAS[eraIndex]?.year || 'hoy'}.png`;
    link.href = out.toDataURL('image/png');
    link.click();
  };

  // Live API states
  const [ecobiciStations, setEcobiciStations] = useState([]);
  const [ecobiciStatus, setEcobiciStatus] = useState('idle');
  const [liveWeather, setLiveWeather] = useState(null);
  const searchRef = useRef(null);

  const toggle = (k) => {
    setSoloKey(null);
    setActivePreset(null);
    setShow((s) => ({ ...s, [k]: !s[k] }));
  };

  // Fetch live Weather & Air Quality on mount (Open-Meteo CDMX)
  useEffect(() => {
    Promise.all([
      fetch('https://api.open-meteo.com/v1/forecast?latitude=19.4326&longitude=-99.1332&current=temperature_2m,wind_speed_10m,precipitation').then((r) => r.json()),
      fetch('https://air-quality-api.open-meteo.com/v1/air-quality?latitude=19.4326&longitude=-99.1332&current=pm2_5,us_aqi').then((r) => r.json()),
    ])
      .then(([w, aq]) => {
        setLiveWeather({
          temp: w?.current?.temperature_2m,
          wind: w?.current?.wind_speed_10m,
          rain: w?.current?.precipitation,
          pm25: aq?.current?.pm2_5,
          aqi: aq?.current?.us_aqi,
        });
      })
      .catch(() => {});
  }, []);

  // Fetch Live Ecobici GBFS when enabled
  const loadEcobici = async () => {
    setEcobiciStatus('loading');
    try {
      const [infoRes, statusRes] = await Promise.all([
        fetch('https://gbfs.mex.lyftbikes.com/gbfs/en/station_information.json').then((r) => r.json()),
        fetch('https://gbfs.mex.lyftbikes.com/gbfs/en/station_status.json').then((r) => r.json()),
      ]);
      const statusMap = new Map(statusRes.data.stations.map((s) => [s.station_id, s]));
      const merged = infoRes.data.stations.slice(0, 260).map((st) => {
        const s = statusMap.get(st.station_id) || {};
        return {
          id: st.station_id,
          name: st.name,
          lat: st.lat,
          lon: st.lon,
          bikes: s.num_bikes_available ?? 0,
          docks: s.num_docks_available ?? 0,
        };
      });
      setEcobiciStations(merged);
      setEcobiciStatus('ready');
      setShow((prev) => ({ ...prev, ecobici: true }));
    } catch {
      setEcobiciStatus('error');
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && document.activeElement !== searchRef.current) {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setSelected(null);
        setQuery('');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const searchable = useMemo(() => {
    const st = buildStationIndex().map((s) => ({ ...s, depthY: -2 }));
    const arch = ARCHAEOLOGY_FINDINGS.map((a) => ({ ...a, ...geoToWorld(a.lat, a.lon) }));
    const dr = DRAINAGE_SHAFTS.map((d) => ({ ...d, ...geoToWorld(d.lat, d.lon) }));
    const mon = MONUMENTS_DATA.map((m) => ({
      markerType: 'monument', name: m.name, year: m.year, description: m.desc, icon: m.icon, lat: m.lat, lon: m.lon, ...geoToWorld(m.lat, m.lon), depthY: 1,
    }));
    const ants = ANTENNAS_DATA.map((a) => ({
      markerType: 'antenna', name: a.name, elevation: a.elevation, description: a.desc, icon: '📡', lat: a.lat, lon: a.lon, ...geoToWorld(a.lat, a.lon), depthY: a.height,
    }));
    const bikes = BIKE_LANES.map((b) => ({
      markerType: 'bike', name: b.name, length: b.length, description: 'Ciclovía confinada CDMX', icon: '🚲', lat: b.points[0][0], lon: b.points[0][1], ...geoToWorld(b.points[0][0], b.points[0][1]), depthY: 0.2,
    }));
    const nat = [
      ...FORESTS.map((f) => ({ markerType: 'nature', kind: 'forest', name: f.name, subtitle: f.type, area: f.area, description: f.desc, lat: f.lat, lon: f.lon, icon: f.hill ? '⛰️' : '🌲' })),
      ...PARKS.map((p) => ({ markerType: 'nature', kind: 'park', name: p.name, subtitle: 'Parque urbano', description: p.desc, lat: p.lat, lon: p.lon, icon: '🌳' })),
      ...LAKES.map((l) => ({ markerType: 'nature', kind: 'lake', name: l.name, subtitle: 'Cuerpo de agua', description: l.desc, lat: l.poly[0][0], lon: l.poly[0][1], icon: '🌊' })),
    ].map((n) => ({ ...n, ...geoToWorld(n.lat, n.lon), depthY: 0 }));
    const tr = TRANSIT_LINES.flatMap((tl) => {
      const sys = TRANSIT_SYSTEMS[tl.system];
      return tl.stations.map(([name, lat, lon]) => ({
        markerType: 'transit', name, system: sys.name, systemShort: sys.short, systemColor: sys.color, lineName: tl.name, route: tl.route,
        description: sys.desc, lat, lon, ...geoToWorld(lat, lon), depthY: tl.height,
        icon: tl.system === 'cablebus' ? '🚡' : tl.system === 'metrobus' ? '🚌' : tl.system === 'trolebus' ? '🚎' : '🚆',
      }));
    });
    const avs = MAJOR_AVENUES.map((a) => ({
      markerType: 'avenue', name: a.name, length: a.length, description: a.desc, icon: '🛣️', lat: a.points[0][0], lon: a.points[0][1], ...geoToWorld(a.points[0][0], a.points[0][1]), depthY: 0.2,
    }));
    const fib = FIBER_OPTIC_NETWORK.nodes.map((f) => ({
      markerType: 'fiber', name: f.name, description: f.desc, icon: '🌐', lat: f.lat, lon: f.lon, ...geoToWorld(f.lat, f.lon), depthY: -0.4,
    }));
    const chs = CHURCHES_CATHEDRALS.map((c) => ({
      markerType: 'church', name: c.name, year: c.year, description: c.desc, icon: '⛪', lat: c.lat, lon: c.lon, ...geoToWorld(c.lat, c.lon), depthY: 1.1,
    }));
    const cems = CEMETERIES_DATA.map((c) => ({
      markerType: 'cemetery', name: c.name, year: c.year, description: c.desc, icon: '🪦', lat: c.lat, lon: c.lon, ...geoToWorld(c.lat, c.lon), depthY: 0.7,
    }));
    const terms = [
      ...AIRPORTS_DATA.map((a) => ({ markerType: 'terminal', name: a.name, description: a.desc, icon: a.icon, lat: a.lat, lon: a.lon, ...geoToWorld(a.lat, a.lon), depthY: 0.5 })),
      ...BUS_TERMINALS_DATA.map((b) => ({ markerType: 'terminal', name: b.name, description: b.desc, icon: b.icon, lat: b.lat, lon: b.lon, ...geoToWorld(b.lat, b.lon), depthY: 0.4 })),
      ...RAIL_LINES_DATA.flatMap((rl) => rl.stations.map(([name, lat, lon]) => ({ markerType: 'terminal', name, description: `${rl.name} (${rl.route}). ${rl.desc}`, icon: '🚄', lat, lon, ...geoToWorld(lat, lon), depthY: 1.6 }))),
    ];
    const wat = [
      ...XOCHIMILCO_CANALS.map((c) => ({ markerType: 'nature', kind: 'canal', name: c.name, subtitle: 'Canal de Xochimilco', description: c.desc, icon: '🛶', lat: c.points[0][0], lon: c.points[0][1], ...geoToWorld(c.points[0][0], c.points[0][1]), depthY: 0.2 })),
      ...XOCHIMILCO_EMBARCADEROS.map((e) => ({ markerType: 'nature', kind: 'canal', name: e.name, subtitle: 'Xochimilco', description: e.desc, icon: e.icon, lat: e.lat, lon: e.lon, ...geoToWorld(e.lat, e.lon), depthY: 0.35 })),
      ...CDMX_WATER_BODIES.map((w) => ({ markerType: 'nature', kind: 'lake', name: w.name, subtitle: w.kind, description: w.desc, icon: w.icon, lat: w.lat, lon: w.lon, ...geoToWorld(w.lat, w.lon), depthY: 0.2 })),
    ];
    return [...st, ...mon, ...arch, ...dr, ...ants, ...bikes, ...avs, ...fib, ...chs, ...cems, ...terms, ...wat, ...nat, ...tr];
  }, []);

  const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const results = useMemo(() => {
    const q = norm(query.trim());
    if (!q && searchCat === 'all') return [];
    return searchable
      .filter((i) => {
        if (searchCat === 'station' && i.markerType !== 'station') return false;
        if (searchCat === 'history' && !['monument', 'archaeology', 'church', 'cemetery'].includes(i.markerType)) return false;
        if (searchCat === 'terminal' && !['terminal', 'transit'].includes(i.markerType)) return false;
        if (searchCat === 'nature' && !['nature', 'bike'].includes(i.markerType)) return false;
        return !q || norm(i.name).includes(q);
      })
      .slice(0, 12);
  }, [query, searchCat, searchable]);

  const focus = (m) => {
    setSelected(m);
    setFocusMarker({ marker: m, ts: Date.now() });
    setQuery('');
    searchRef.current?.blur();
  };

  // Shortest-path BFS across all 195 Metro stations for 3D Route Highlighter
  const stationList = useMemo(() => buildStationIndex(), []);
  const activeRoute = useMemo(() => {
    if (!routeFrom || !routeTo || routeFrom === routeTo) return [];
    const adj = new Map();
    METRO_LINES.forEach((line) => {
      for (let i = 0; i < line.stations.length - 1; i++) {
        const a = line.stations[i].name;
        const b = line.stations[i + 1].name;
        if (!adj.has(a)) adj.set(a, new Set());
        if (!adj.has(b)) adj.set(b, new Set());
        adj.get(a).add(b);
        adj.get(b).add(a);
      }
    });
    const queue = [[routeFrom]];
    const visited = new Set([routeFrom]);
    const stMap = new Map(stationList.map((s) => [s.name, s]));
    while (queue.length) {
      const path = queue.shift();
      const last = path[path.length - 1];
      if (last === routeTo) return path.map((name) => stMap.get(name)).filter(Boolean);
      for (const next of adj.get(last) || []) {
        if (!visited.has(next)) {
          visited.add(next);
          queue.push([...path, next]);
        }
      }
    }
    return [];
  }, [routeFrom, routeTo, stationList]);

  // Guided Tour runner
  useEffect(() => {
    if (!activeTour) return;
    const tour = GUIDED_TOURS.find((t) => t.id === activeTour);
    if (!tour) return;
    setEraIndex(tour.eraIndex);
    let idx = 0;
    const go = () => {
      const name = tour.stops[idx % tour.stops.length];
      const target = searchable.find((s) => s.name === name);
      if (target) {
        setSelected(target);
        setFocusMarker({ marker: target, ts: Date.now() });
      }
      idx++;
    };
    go();
    const timer = setInterval(go, 4200);
    return () => clearInterval(timer);
  }, [activeTour, searchable]);

  const stepStation = (station, dir) => {
    const lineId = station.lines?.[0]?.id;
    const line = METRO_LINES.find((l) => l.id === lineId);
    if (!line) return;
    const i = line.stations.findIndex((s) => s.name === station.name);
    const nextSt = line.stations[i + dir];
    if (!nextSt) return;
    const found = stationList.find((s) => s.name === nextSt.name);
    if (found) focus(found);
  };

  const currentEra = HISTORICAL_ERAS[eraIndex];

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
      <MetroScene3D
        eraIndex={eraIndex}
        cityOpacity={cityOpacity}
        glow={glow}
        visibleLines={visibleLines}
        visibleSystems={visibleSystems}
        showCity={show.city}
        showBuildings={show.buildings}
        showMonuments={show.monuments}
        showNature={show.nature}
        showTopography={show.topography}
        topoExaggeration={topoExaggeration}
        showXitle={show.xitle}
        showSubsidence={show.subsidence}
        showCulture={show.culture}
        lightMode={lightMode}
        activeRoute={activeRoute}
        showHistory={show.history}
        showMetro={show.metro}
        showLake={show.lake}
        showDrainage={show.drainage}
        showArchaeology={show.archaeology}
        showTrains={show.trains}
        showBikes={show.bikes}
        showAntennas={show.antennas}
        showSeismic={show.seismic}
        showPower={show.power}
        showEcobici={show.ecobici}
        showCdmxBorder={show.cdmxBorder}
        showAlcaldias={show.alcaldias}
        showSenorios={show.senorios}
        showColonias={show.colonias}
        showAvenues={show.avenues}
        showFiber={show.fiber}
        showChurches={show.churches}
        showCemeteries={show.cemeteries}
        showTerminals={show.terminals}
        showXochimilco={show.xochimilco}
        showPopulation={show.population}
        showFuture={show.future}
        ghostMetro={ghostMetro}
        selectedMarker={selected}
        ecobiciStations={ecobiciStations}
        timeScale={timeScale}
        simJump={simJump}
        onSimTick={setSim}
        onCompassAngle={setCompassAngle}
        cameraMode={cameraMode}
        cameraPreset={cameraPreset}
        zoomTrigger={zoomTrigger}
        focusMarker={focusMarker}
        onSelectMarker={handleSelectMarker}
        onHoverMarker={setHovered}
      />
      <div className="vignette" />

      {/* ---------------- RESTORE HUD BUTTON (ZEN MODE) ---------------- */}
      {hudHidden && (
        <button
          className="glass"
          onClick={() => setHudHidden(false)}
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            color: '#f8fafc',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
            zIndex: 60,
          }}
        >
          <Eye size={15} color="#38bdf8" /> Mostrar menús
        </button>
      )}

      {/* ---------------- TOP BAR ---------------- */}
      {!hudHidden && (
      <div className="topbar">
        <div className="brand glass">
          <img
            src="./extasis-logo.png"
            alt="Extasis Records"
            style={{ width: 34, height: 34, borderRadius: 9, objectFit: 'cover', border: '1px solid rgba(255,255,255,0.2)' }}
          />
          <div>
            <h1>Atlas 3D CDMX</h1>
            <p>by Extasis Records · 1325 – Hoy</p>
          </div>
          <button
            className={`tbtn ${panelOpen ? 'on' : ''}`}
            onClick={() => setPanelOpen((o) => !o)}
            title="Mostrar/ocultar panel de capas"
            style={{ marginLeft: 4 }}
          >
            <SlidersHorizontal size={14} />
          </button>
        </div>

        <div className="search">
          <Search size={15} className="icon" />
          <input ref={searchRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar estación, monumento, ciclovía…" />
          {!query && <kbd>/</kbd>}
          {(results.length > 0 || searchCat !== 'all') && (
            <div className="results glass">
              <div style={{ display: 'flex', gap: 4, padding: '4px 4px 8px', borderBottom: '1px solid var(--line)', flexWrap: 'wrap' }}>
                {[
                  ['all', 'Todos'],
                  ['station', 'Metro'],
                  ['history', 'Historia'],
                  ['terminal', 'Terminales'],
                  ['nature', 'Naturaleza'],
                ].map(([k, lbl]) => (
                  <button
                    key={k}
                    onClick={() => setSearchCat(k)}
                    style={{
                      padding: '3px 8px',
                      borderRadius: 99,
                      border: '1px solid var(--line)',
                      background: searchCat === k ? 'rgba(56,189,248,0.25)' : 'transparent',
                      color: searchCat === k ? '#fff' : '#94a3b8',
                      fontSize: 10.5,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              {results.map((r, i) => {
                const ic = getStationIconClass(r);
                return (
                  <button key={i} className="result" onClick={() => { setSearchCat('all'); focus(r); }}>
                    {ic ? (
                      <em className={ic} style={{ fontStyle: 'normal', fontSize: 18, color: r.lines?.[0]?.color || '#38bdf8' }} />
                    ) : (
                      <span style={{ fontSize: 16 }}>{r.icon || '📍'}</span>
                    )}
                    {r.name}
                    <small>{r.markerType}</small>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="toolbar glass">
          <div className="desktop-only" style={{ gap: 4 }}>
            {[
              ['north', 'Norte'],
              ['isometric', 'Iso'],
              ['underground', 'Subsuelo'],
              ['centro', 'Centro'],
              ['top', 'Cenital'],
            ].map(([id, label]) => (
              <button key={id} className={`tbtn ${cameraPreset.name === id ? 'on' : ''}`} onClick={() => setCameraPreset({ name: id, ts: Date.now() })}>
                {id === 'north' && <Compass size={13} />}
                {label}
              </button>
            ))}
            <div className="sep" />
            <button className="tbtn on" onClick={() => setCameraMode((m) => (m === 'ortho' ? 'persp' : 'ortho'))}>
              <Camera size={13} />
              {cameraMode === 'ortho' ? 'Orto' : '3D'}
            </button>
            <button className="tbtn" onClick={() => setLightMode((m) => !m)} title="Modo Día (Museo) / Noche (Neón)">
              {lightMode ? <Moon size={13} /> : <Sun size={13} />}
              {lightMode ? 'Noche' : 'Día'}
            </button>
          </div>
          <button className="tbtn" onClick={capturePostcard} title="Guardar postal 3D (PNG)">
            <Download size={13} />
          </button>
          <button className="tbtn" onClick={handleReset} title="Restablecer vista y capas">
            <RotateCcw size={13} />
          </button>
          <button
            className={`tbtn ${synthOn ? 'on' : ''}`}
            onClick={toggleSynth}
            title="Modo Synth CDMX"
            style={synthOn ? { background: 'rgba(240, 78, 152, 0.25)', borderColor: '#f04e98', color: '#fff' } : undefined}
          >
            <Music size={13} />
          </button>
          <button className={`tbtn ${docsOpen ? 'on' : ''}`} onClick={() => setDocsOpen((o) => !o)} title="Documentación y fuentes">
            <BookOpen size={13} />
          </button>
          <button className="tbtn" onClick={() => setHudHidden(true)} title="Ocultar interfaz (Pantalla limpia)">
            <EyeOff size={13} />
          </button>
        </div>
      </div>
      )}

      {/* ---------------- SIDE PANEL (COLLAPSIBLE & MOBILE BOTTOM SHEET) ---------------- */}
      {!hudHidden && panelOpen && (
      <aside className="panel glass">
        <div className="tabs">
          {[
            ['capas', 'Capas', <Layers size={15} key="i" />],
            ['red', 'Movilidad', <Train size={15} key="i" />],
            ['vivo', 'En Vivo', <Radio size={15} key="i" />],
            ['vista', 'Vista', <Eye size={15} key="i" />],
          ].map(([id, label, icon]) => (
            <button key={id} className={`tab ${tab === id ? 'on' : ''}`} onClick={() => setTab(id)}>
              {icon}
              {label}
            </button>
          ))}
        </div>

        <div className="panel-body">
          {/* Active Solo Banner */}
          {soloKey && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '7px 10px',
                borderRadius: 10,
                background: 'rgba(251, 191, 36, 0.16)',
                border: '1px solid rgba(251, 191, 36, 0.45)',
                fontSize: 11.5,
                color: '#fde047',
                fontWeight: 600,
              }}
            >
              <span>Modo Solo: <b>{soloKey}</b></span>
              <button
                onClick={() => soloLayer(soloKey)}
                style={{ background: 'none', border: 'none', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: 11 }}
              >
                Salir ✕
              </button>
            </div>
          )}

          {tab === 'capas' && (
            <>
              {/* Quick Scene Presets */}
              <div>
                <div className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Sparkles size={11} color="#fbbf24" /> Presets Rápidos (1 clic)
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 5 }}>
                  {[
                    ['normal', '🏙️ Normal'],
                    ['subsuelo', '🚇 Subsuelo'],
                    ['tenochtitlan', '🛕 1519'],
                    ['nocturna', '🌆 Neón'],
                    ['futuro2100', '🌿 2100'],
                    ['futuro2500', '🛸 2500'],
                    ['demografia', '👥 Población'],
                  ].map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => applyScenePreset(id)}
                      style={{
                        padding: '6px 4px',
                        borderRadius: 8,
                        border: `1px solid ${activePreset === id ? '#38bdf8' : 'var(--line)'}`,
                        background: activePreset === id ? 'rgba(56,189,248,0.22)' : 'rgba(255,255,255,0.04)',
                        color: activePreset === id ? '#ffffff' : '#cbd5e1',
                        fontSize: 11,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <button className="section-title" onClick={() => toggleGroup('surface')} style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                  <span>Superficie y Ciudad</span>
                  {openGroups.surface ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                </button>
                {openGroups.surface && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <Toggle on={show.city} onClick={() => toggle('city')} onSolo={() => soloLayer('city')} isSolo={soloKey === 'city'} icon="🗺️" title="Suelo urbano" sub="Traza base de la CDMX" color="#94a3b8" />
                  <Toggle on={show.buildings} onClick={() => toggle('buildings')} onSolo={() => soloLayer('buildings')} isSolo={soloKey === 'buildings'} icon={<Box size={14} />} title="Edificios" sub="Bloques urbanos por época" color="#a78bfa" />
                  <Toggle on={show.monuments} onClick={() => toggle('monuments')} onSolo={() => soloLayer('monuments')} isSolo={soloKey === 'monuments'} icon={<Landmark size={14} />} title="Monumentos e Hitos" sub="Zócalo, Ángel, Torres, Estadios" color="#fbbf24" />
                  <Toggle on={show.nature} onClick={() => toggle('nature')} onSolo={() => soloLayer('nature')} isSolo={soloKey === 'nature'} icon="🌲" title="Bosques, Parques y Lagos" sub="Chapultepec, Xochimilco, ríos" color="#22c55e" />
                  <Toggle on={show.xochimilco} onClick={() => toggle('xochimilco')} onSolo={() => soloLayer('xochimilco')} isSolo={soloKey === 'xochimilco'} icon="🛶" title="Canales Xochimilco y Presas" sub="Evolución 1325–2500, presas y lagos" color="#0ea5e9" />
                  <Toggle on={show.topography} onClick={() => toggle('topography')} onSolo={() => soloLayer('topography')} isSolo={soloKey === 'topography'} icon={<Mountain size={14} />} title="Topografía 3D + Volcanes" sub="Malla DEM, Ajusco, Popo e Izta" color="#34d399" />
                  <Toggle on={show.xitle} onClick={() => toggle('xitle')} onSolo={() => soloLayer('xitle')} isSolo={soloKey === 'xitle'} icon="🌋" title="Derrame del Xitle (~250 d.C.)" sub="Pedregal de San Ángel / CU" color="#ea580c" />
                  <Toggle on={show.subsidence} onClick={() => toggle('subsidence')} onSolo={() => soloLayer('subsidence')} isSolo={soloKey === 'subsidence'} icon="⬇️" title="Hundimientos (Subsidencia)" sub="Hasta 40 cm/año en zona lacustre" color="#e11d48" />
                  <Toggle on={show.culture} onClick={() => toggle('culture')} onSolo={() => soloLayer('culture')} isSolo={soloKey === 'culture'} icon="🎨" title="Museos y Mercados Icónicos" sub="Antropología, Casa Azul, Merced…" color="#ec4899" />
                  <Toggle on={show.history} onClick={() => toggle('history')} onSolo={() => soloLayer('history')} isSolo={soloKey === 'history'} icon={<History size={14} />} title="Mapas Históricos y Futuro" sub="1325 – 2500 (Línea de tiempo)" color="#3b82f6" />
                  <Toggle on={show.future} onClick={() => toggle('future')} onSolo={() => soloLayer('future')} isSolo={soloKey === 'future'} icon="🛸" title="Futuro (Anillo Aéreo / Arcologías)" sub="Plan Maestro 2050, 2100, 2200 y 2500" color="#2dd4bf" />
                  <Toggle on={show.population} onClick={() => toggle('population')} onSolo={() => soloLayer('population')} isSolo={soloKey === 'population'} icon="👥" title="Densidad de Población 3D" sub="Evolución demográfica 1325–2500" color="#f43f5e" />
                </div>
                )}
              </div>

              <div>
                <button className="section-title" onClick={() => toggleGroup('infra')} style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                  <span>Infraestructura y Territorio</span>
                  {openGroups.infra ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                </button>
                {openGroups.infra && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <Toggle on={show.bikes} onClick={() => toggle('bikes')} onSolo={() => soloLayer('bikes')} isSolo={soloKey === 'bikes'} icon={<Bike size={14} />} title="Ciclovías" sub="Reforma, Insurgentes, Eje 7…" color="#84cc16" />
                  <Toggle on={show.avenues} onClick={() => toggle('avenues')} onSolo={() => soloLayer('avenues')} isSolo={soloKey === 'avenues'} icon="🛣️" title="Avenidas Principales" sub="Reforma, Insurgentes, Periférico…" color="#fbbf24" />
                  <Toggle on={show.fiber} onClick={() => toggle('fiber')} onSolo={() => soloLayer('fiber')} isSolo={soloKey === 'fiber'} icon="🌐" title="Red de Fibra Óptica" sub="Anillo metropolitano e IXP" color="#d946ef" />
                  <Toggle on={show.antennas} onClick={() => toggle('antennas')} onSolo={() => soloLayer('antennas')} isSolo={soloKey === 'antennas'} icon="📡" title="Antenas y Telecom" sub="Chiquihuite, WTC, Ajusco" color="#ef4444" />
                  <Toggle on={show.power} onClick={() => toggle('power')} onSolo={() => soloLayer('power')} isSolo={soloKey === 'power'} icon={<Zap size={14} />} title="Red Eléctrica (400 kV)" sub="Anillo de alta tensión" color="#facc15" />
                  <Toggle on={show.seismic} onClick={() => toggle('seismic')} onSolo={() => soloLayer('seismic')} isSolo={soloKey === 'seismic'} icon={<Activity size={14} />} title="Zonificación Sísmica" sub="Zona III Lago · Zona II Transición" color="#f97316" />
                </div>
                )}
              </div>

              <div>
                <button className="section-title" onClick={() => toggleGroup('heritage')} style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                  <span>Patrimonio Sacro y Memoria</span>
                  {openGroups.heritage ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                </button>
                {openGroups.heritage && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <Toggle on={show.churches} onClick={() => toggle('churches')} onSolo={() => soloLayer('churches')} isSolo={soloKey === 'churches'} icon="⛪" title="Iglesias y Catedrales" sub="Catedral, Basílica, Santo Domingo…" color="#fef08a" />
                  <Toggle on={show.cemeteries} onClick={() => toggle('cemeteries')} onSolo={() => soloLayer('cemeteries')} isSolo={soloKey === 'cemeteries'} icon="🪦" title="Panteones Emblemáticos" sub="Dolores, San Fernando, Francés…" color="#c4b5fd" />
                </div>
                )}
              </div>

              <div>
                <button className="section-title" onClick={() => toggleGroup('limits')} style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                  <span>Límites, Alcaldías y Demarcaciones</span>
                  {openGroups.limits ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                </button>
                {openGroups.limits && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <Toggle on={show.cdmxBorder} onClick={() => toggle('cdmxBorder')} onSolo={() => soloLayer('cdmxBorder')} isSolo={soloKey === 'cdmxBorder'} icon="🚩" title="Límite de la CDMX" sub="Perímetro de la Ciudad de México" color="#f43f5e" />
                  <Toggle on={show.alcaldias} onClick={() => toggle('alcaldias')} onSolo={() => soloLayer('alcaldias')} isSolo={soloKey === 'alcaldias'} icon="🗺️" title="Alcaldías / Delegaciones (16)" sub="Delimitación y nombres" color="#a78bfa" />
                  <Toggle on={show.colonias} onClick={() => toggle('colonias')} onSolo={() => soloLayer('colonias')} isSolo={soloKey === 'colonias'} icon="📍" title="Colonias y Demarcaciones" sub="Polanco, Roma, Coyoacán, Santa Fe…" color="#38bdf8" />
                  <Toggle on={show.senorios} onClick={() => toggle('senorios')} onSolo={() => soloLayer('senorios')} isSolo={soloKey === 'senorios'} icon="🪶" title="Señoríos Prehispánicos" sub="Tenochtitlan, Tlacopan, Coyoacán…" color="#f59e0b" />
                </div>
                )}
              </div>

              <div>
                <button className="section-title" onClick={() => toggleGroup('subsoil')} style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                  <span>Subsuelo e Historia</span>
                  {openGroups.subsoil ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                </button>
                {openGroups.subsoil && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <Toggle on={show.archaeology} onClick={() => toggle('archaeology')} onSolo={() => soloLayer('archaeology')} isSolo={soloKey === 'archaeology'} icon="🏺" title="Hallazgos INAH" sub="Ehécatl, Mamut, Templo Mayor" color="#f59e0b" />
                  <Toggle on={show.lake} onClick={() => toggle('lake')} onSolo={() => soloLayer('lake')} isSolo={soloKey === 'lake'} icon="〰️" title="Ríos entubados" sub="Viaducto, Churubusco, Consulado…" color="#3b82f6" />
                  <Toggle on={show.drainage} onClick={() => toggle('drainage')} onSolo={() => soloLayer('drainage')} isSolo={soloKey === 'drainage'} icon="💧" title="Drenaje Profundo" sub="TEO · TEC · Interceptores" color="#06b6d4" />
                </div>
                )}
              </div>
            </>
          )}

          {tab === 'red' && (
            <>
              <div>
                <div className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Route size={12} /> Ruta 3D del Metro (A → B)
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <select
                    value={routeFrom}
                    onChange={(e) => setRouteFrom(e.target.value)}
                    style={{ padding: '7px 8px', borderRadius: 8, background: 'rgba(30,41,59,0.9)', color: '#f8fafc', border: '1px solid var(--line)', fontSize: 12 }}
                  >
                    <option value="">Origen (elige estación)…</option>
                    {stationList.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
                  </select>
                  <select
                    value={routeTo}
                    onChange={(e) => setRouteTo(e.target.value)}
                    style={{ padding: '7px 8px', borderRadius: 8, background: 'rgba(30,41,59,0.9)', color: '#f8fafc', border: '1px solid var(--line)', fontSize: 12 }}
                  >
                    <option value="">Destino (elige estación)…</option>
                    {stationList.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
                  </select>
                  {activeRoute.length > 1 && (
                    <div className="note" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span><b>{activeRoute.length - 1} tramos</b> · ~{Math.round((activeRoute.length - 1) * 2.4)} min</span>
                      <button onClick={() => { setRouteFrom(''); setRouteTo(''); }} style={{ background: 'none', border: 'none', color: '#f43f5e', cursor: 'pointer', fontSize: 11, fontWeight: 700 }}>Limpiar</button>
                    </div>
                  )}
                </div>
              </div>
              <div>
                <div className="section-title">Sistemas de Transporte (Independientes)</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <Toggle on={show.metro} onClick={() => toggle('metro')} onSolo={() => soloLayer('metro')} isSolo={soloKey === 'metro'} icon={<SystemLogo system="metro" size={22} fallbackText="M" color="#f04e98" />} title="Metro CDMX" sub="12 líneas · 195 estaciones" color="#f04e98" />
                  <Toggle on={show.terminals} onClick={() => toggle('terminals')} onSolo={() => soloLayer('terminals')} isSolo={soloKey === 'terminals'} icon="✈️" title="Aeropuertos, Centrales y Trenes" sub="AICM, AIFA, TAPO, Norte, El Insurgente" color="#38bdf8" />
                  {Object.entries(TRANSIT_SYSTEMS).map(([k, s]) => (
                    <Toggle
                      key={k}
                      on={!!visibleSystems[k]}
                      onClick={() => { setSoloKey(null); setVisibleSystems((prev) => ({ ...prev, [k]: !prev[k] })); }}
                      onSolo={() => soloLayer(k)}
                      isSolo={soloKey === k}
                      icon={<SystemLogo system={k} size={22} fallbackText={s.short} color={s.color} />}
                      title={s.name}
                      sub={`${TRANSIT_LINES.filter((t) => t.system === k).length} rutas`}
                      color={s.color}
                    />
                  ))}
                </div>
              </div>
              <div>
                <div className="section-title">
                  Líneas del Metro (12)
                  <span>
                    <button onClick={() => setVisibleLines(Object.fromEntries(METRO_LINES.map((l) => [l.id, true])))}>TODAS</button>
                    {' · '}
                    <button onClick={() => setVisibleLines(Object.fromEntries(METRO_LINES.map((l) => [l.id, false])))}>NINGUNA</button>
                  </span>
                </div>
                <div className="lines-grid">
                  {METRO_LINES.map((l) => (
                    <button key={l.id} title={`${l.name}: ${l.route}`} className={`line-chip ${visibleLines[l.id] ? '' : 'off'}`} style={{ '--c': l.color }} onClick={() => setVisibleLines((v) => ({ ...v, [l.id]: !v[l.id] }))}>
                      {l.id}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === 'vivo' && (
            <>
              <div className="note">
                <b>Clima y Aire en Vivo (CDMX):</b>
                {liveWeather ? (
                  <div style={{ marginTop: 6, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                    <span>🌡️ <b>{liveWeather.temp}°C</b></span>
                    <span>💨 <b>{liveWeather.wind} km/h</b></span>
                    <span>🌫️ PM2.5: <b>{liveWeather.pm25}</b></span>
                    <span><Wind size={11} /> AQI: <b>{liveWeather.aqi}</b></span>
                  </div>
                ) : (
                  <span> Conectando con Open-Meteo…</span>
                )}
              </div>

              <div>
                <div className="section-title">Ecobici en Tiempo Real (GBFS)</div>
                <button
                  onClick={ecobiciStatus === 'ready' ? () => toggle('ecobici') : loadEcobici}
                  className={`toggle ${show.ecobici ? 'on' : ''}`}
                  style={{ '--c': '#10b981' }}
                >
                  <span className="ic" style={{ background: '#10b98122', color: '#10b981' }}>🚲</span>
                  <span className="txt">
                    <b>{ecobiciStatus === 'loading' ? 'Cargando GBFS…' : ecobiciStatus === 'ready' ? `Ecobici (${ecobiciStations.length} est.)` : 'Conectar Ecobici en vivo'}</b>
                    <small>{ecobiciStatus === 'error' ? 'Error de red/CORS' : 'Bicis y anclajes en tiempo real'}</small>
                  </span>
                  <span className="switch" />
                </button>
              </div>

              <div>
                <div className="section-title">Simulación de Trenes Metro</div>
                <Toggle on={show.trains} onClick={() => toggle('trains')} icon="🚇" title="Trenes en circulación" sub={`${sim.trains} trenes (horario teórico)`} color="#4ade80" />
                <div className="seg" style={{ marginTop: 8 }}>
                  {[1, 10, 30, 60].map((v) => (
                    <button key={v} className={timeScale === v ? 'on' : ''} onClick={() => setTimeScale(v)}>×{v}</button>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === 'vista' && (
            <>
              <Slider label="Opacidad de la ciudad (Rayos X)" value={cityOpacity} onChange={setCityOpacity} />
              <Slider label="Exageración vertical topografía" min={1} max={4} value={topoExaggeration} suffix="×" onChange={setTopoExaggeration} />
              <Slider label="Brillo / neón" value={glow} onChange={setGlow} />
              <div>
                <div className="section-title">Tours Guiados 3D</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {GUIDED_TOURS.map((t) => (
                    <button
                      key={t.id}
                      className={`toggle ${activeTour === t.id ? 'on' : ''}`}
                      style={{ '--c': '#38bdf8' }}
                      onClick={() => setActiveTour((cur) => (cur === t.id ? null : t.id))}
                    >
                      <span className="ic" style={{ background: '#38bdf822', color: '#38bdf8' }}>🎬</span>
                      <span className="txt">
                        <b>{t.name}</b>
                        <small>{activeTour === t.id ? 'En curso… (clic para detener)' : `${t.stops.length} paradas`}</small>
                      </span>
                      <span className="switch" />
                    </button>
                  ))}
                </div>
              </div>
              <div className="note">
                <b>Controles:</b> Doble clic para volar a cualquier punto · <b>WASD / Flechas</b> para moverte · <b>Q/E</b> rotar · <b>+ / −</b> zoom.
              </div>
            </>
          )}
        </div>
      </aside>
      )}

      {/* ---------------- SYNTH CDMX FLOATING PANEL (OPTIONAL) ---------------- */}
      {synthOn && (
        <div
          className="glass"
          style={{
            position: 'absolute',
            bottom: 14,
            left: 14,
            width: 288,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            borderColor: 'rgba(240, 78, 152, 0.45)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#f472b6', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Music size={14} /> Synth CDMX · Extasis
            </span>
            <button onClick={toggleSynth} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
              <X size={14} />
            </button>
          </div>
          <div className="seg">
            {Object.entries(SYNTH_SCALES).map(([k, s]) => (
              <button
                key={k}
                className={synthScale === k ? 'on' : ''}
                onClick={() => {
                  setSynthScale(k);
                  metroSynth.setScale(k);
                }}
              >
                {s.name.split(' ')[0]}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              className={`tbtn ${synthAuto ? 'on' : ''}`}
              style={{ flex: 1, justifyContent: 'center', border: '1px solid var(--line)' }}
              onClick={() => {
                const n = !synthAuto;
                setSynthAuto(n);
                metroSynth.setAutoGen(n);
              }}
            >
              Autogenerativo {synthAuto ? 'ON' : 'OFF'}
            </button>
            <button
              className={`tbtn ${synthDrone ? 'on' : ''}`}
              style={{ flex: 1, justifyContent: 'center', border: '1px solid var(--line)' }}
              onClick={() => {
                const n = !synthDrone;
                setSynthDrone(n);
                metroSynth.setDrone(n);
              }}
            >
              Drone TEO {synthDrone ? 'ON' : 'OFF'}
            </button>
          </div>
          <Slider label="Volumen" value={synthVol} onChange={(v) => { setSynthVol(v); metroSynth.setVolume(v / 100); }} />
          <Slider label="Espacio / Delay" value={synthSpace} onChange={(v) => { setSynthSpace(v); metroSynth.setSpace(v / 100); }} />
        </div>
      )}

      {/* ---------------- DOCUMENTACIÓN Y FUENTES MODAL ---------------- */}
      {docsOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(5, 8, 16, 0.72)',
            backdropFilter: 'blur(8px)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
          onClick={() => setDocsOpen(false)}
        >
          <div
            className="glass"
            style={{ width: '100%', maxWidth: 680, maxHeight: '84vh', overflowY: 'auto', padding: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <h2 style={{ fontSize: 20 }}>Anexo Documental · Atlas 3D CDMX</h2>
                <p style={{ fontSize: 12, color: '#94a3b8' }}>Mapas históricos, iconografía oficial (LGACDMX) y fuentes abiertas</p>
              </div>
              <button className="card-close" style={{ position: 'static' }} onClick={() => setDocsOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {DOCS_SECTIONS.map((sec) => (
                <div key={sec.title}>
                  <div className="section-title">{sec.title}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {sec.items.map((it) => (
                      <a
                        key={it.name}
                        href={it.url}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          display: 'block',
                          padding: '10px 12px',
                          borderRadius: 10,
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid var(--line)',
                          color: '#f8fafc',
                          textDecoration: 'none',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600, fontSize: 13 }}>
                          <span>{it.name}</span>
                          <ExternalLink size={13} color="#38bdf8" />
                        </div>
                        <p style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 3 }}>{it.desc}</p>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ---------------- INFO CARD ---------------- */}
      {selected && <InfoCard m={selected} onClose={() => setSelected(null)} onStepStation={stepStation} />}

      {/* ---------------- HISTORICAL TIMELINE ("CEBOLLA EN EL TIEMPO") ---------------- */}
      {!hudHidden && show.history && (
        <div className="glass timeline-bar">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#fbbf24' }}>
              {currentEra.title}{' '}
              <span style={{ color: '#f472b6', fontWeight: 600, marginLeft: 6 }}>
                · 👥 {ERA_POPULATION[currentEra.year]?.total || ''}
              </span>
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {currentEra.year < 2026 && (
                <button
                  onClick={() => setGhostMetro((g) => !g)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    padding: '3px 8px',
                    borderRadius: 99,
                    border: `1px solid ${ghostMetro ? '#38bdf8' : 'var(--line)'}`,
                    background: ghostMetro ? 'rgba(56,189,248,0.22)' : 'transparent',
                    color: ghostMetro ? '#fff' : '#94a3b8',
                    fontSize: 10.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                  title="Superponer el Metro actual sobre esta época histórica"
                >
                  <Ghost size={11} /> Metro Hoy
                </button>
              )}
              <span className="desktop-only" style={{ fontSize: 11, color: '#94a3b8' }}>{fmtTime(sim.time)} · {sim.trains} trenes</span>
            </div>
          </div>
          <p style={{ fontSize: 11, color: '#cbd5e1', lineHeight: 1.35 }}>{currentEra.summary}</p>
          <div className="seg">
            {HISTORICAL_ERAS.map((e, idx) => (
              <button
                key={e.year}
                className={eraIndex === idx ? 'on' : ''}
                onClick={() => {
                  setEraIndex(idx);
                  if (e.year === 2026) {
                    setShow((s) => ({ ...s, buildings: true, city: true }));
                    if (cityOpacity < 70) setCityOpacity(88);
                  }
                }}
              >
                {e.year === 2026 ? 'Hoy' : e.year}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ---------------- ONE-HANDED ZOOM & 2D/3D TILT CONTROLS ---------------- */}
      {!hudHidden && (
        <div className="zoom-stack">
          <button
            className="glass zoom-btn"
            style={{ fontSize: 11 }}
            onClick={() => {
              const next = !isTopView;
              setIsTopView(next);
              setCameraPreset({ name: next ? 'top' : 'isometric', ts: Date.now() });
            }}
            title="Alternar vista 2D (Cenital) / 3D (Isométrica)"
          >
            {isTopView ? '3D' : '2D'}
          </button>
          <button className="glass zoom-btn" onClick={() => setZoomTrigger({ factor: 1.25, ts: Date.now() })} title="Acercar">
            <Plus size={16} />
          </button>
          <button className="glass zoom-btn" onClick={() => setZoomTrigger({ factor: 0.8, ts: Date.now() })} title="Alejar">
            <Minus size={16} />
          </button>
        </div>
      )}

      {/* ---------------- INTERACTIVE COMPASS (BRÚJULA / NORTE) ---------------- */}
      <button
        onClick={() => setCameraPreset({ name: 'north', ts: Date.now() })}
        title="Centrar vista al Norte"
        className="glass"
        style={{
          position: 'absolute',
          right: 16,
          bottom: 16,
          width: 68,
          height: 68,
          borderRadius: '50%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: '#f8fafc',
        }}
      >
        <div
          style={{
            transform: `rotate(${-compassAngle}deg)`,
            transition: 'transform 0.1s linear',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <span style={{ fontSize: 11, fontWeight: 800, color: '#ef4444', lineHeight: 1 }}>N</span>
          <div style={{ width: 0, height: 0, borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderBottom: '12px solid #ef4444', marginTop: 2 }} />
          <div style={{ width: 0, height: 0, borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderTop: '12px solid #64748b' }} />
        </div>
      </button>

      {/* ---------------- HOVER TOOLTIP ---------------- */}
      {hovered && (() => {
        const ic = getStationIconClass(hovered.marker);
        return (
          <div className="tooltip" style={{ left: hovered.x + 16, top: hovered.y - 14 }}>
            {ic ? (
              <em className={ic} style={{ fontStyle: 'normal', fontSize: 18, color: hovered.marker.lines?.[0]?.color || '#38bdf8' }} />
            ) : (
              <span>{hovered.marker.icon || '📍'}</span>
            )}
            {hovered.marker.markerType === 'train'
              ? `${hovered.marker.lineName} → ${hovered.marker.direction}`
              : hovered.marker.name}
            {hovered.marker.markerType === 'ecobici' && <small>{hovered.marker.bikes} bicis</small>}
          </div>
        );
      })()}
    </div>
  );
}

function InfoCard({ m, onClose, onStepStation }) {
  const color =
    m.markerType === 'station' ? m.lines[0].color
      : m.markerType === 'archaeology' ? '#f59e0b'
        : m.markerType === 'drainage' ? '#22d3ee'
          : m.markerType === 'transit' ? m.systemColor
            : m.markerType === 'monument' ? '#fbbf24'
              : m.markerType === 'bike' ? '#84cc16'
                : m.markerType === 'antenna' ? '#ef4444'
                  : m.markerType === 'power' ? '#facc15'
                    : m.markerType === 'ecobici' ? '#10b981'
                      : m.markerType === 'train' ? m.color : '#38bdf8';

  return (
    <div className="card glass" style={{ '--c': color }}>
      <div className="card-hero">
        <OfficialStationBadge marker={m} size={64} />
        <div style={{ minWidth: 0 }}>
          <div className="kicker">{m.markerType.toUpperCase()}</div>
          <h2>{m.name}</h2>
        </div>
        <button className="card-close" onClick={onClose}><X size={15} /></button>
      </div>

      <div className="card-body">
        {m.markerType === 'station' && (
          <>
            <div className="stats">
              <div className="stat"><small>Tipo</small><b>{LEVEL_LABELS[m.primaryLevel]}</b></div>
              <div className="stat"><small>Inauguración</small><b>{Math.min(...m.lines.map((l) => +l.opened))}</b></div>
            </div>
            {m.meaning && <p className="desc"><b>Pictograma:</b> {m.meaning}</p>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {m.lines.map((l) => (
                <div className="line-tag" key={l.id}>
                  <span className="dot" style={{ background: l.color }}>{l.id}</span>
                  {l.name}
                  <small>{LEVEL_LABELS[l.level]}</small>
                </div>
              ))}
            </div>
            {onStepStation && (
              <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                <button className="tbtn on" style={{ flex: 1, justifyContent: 'center' }} onClick={() => onStepStation(m, -1)}>
                  ← Anterior
                </button>
                <button className="tbtn on" style={{ flex: 1, justifyContent: 'center' }} onClick={() => onStepStation(m, 1)}>
                  Siguiente →
                </button>
              </div>
            )}
          </>
        )}

        {m.markerType === 'ecobici' && (
          <div className="stats">
            <div className="stat"><small>Bicis disponibles</small><b style={{ color: '#10b981' }}>{m.bikes}</b></div>
            <div className="stat"><small>Anclajes libres</small><b>{m.docks}</b></div>
          </div>
        )}

        {m.year && <div className="stat"><small>Año / Época</small><b>{m.year}</b></div>}
        {m.elevation && <div className="stat"><small>Altura / Elevación</small><b>{m.elevation}</b></div>}
        {m.length && <div className="stat"><small>Extensión</small><b>{m.length}</b></div>}
        {m.depthLabel && <div className="stat"><small>Profundidad</small><b>{m.depthLabel}</b></div>}
        {m.description && <p className="desc">{m.description}</p>}
        {m.lat ? <div className="coords">{m.lat.toFixed(4)}° N · {Math.abs(m.lon).toFixed(4)}° O</div> : null}
      </div>
    </div>
  );
}
