import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { METRO_LINES, LEVEL_DEPTHS, geoToWorld, buildStationIndex } from '../data/metroData.js';
import {
  DRAINAGE_TUNNELS,
  DRAINAGE_SHAFTS,
  ARCHAEOLOGY_FINDINGS,
  LAKE_TEXCOCO_POLYGON,
  PIPED_RIVERS,
} from '../data/subsoilData.js';
import { FORESTS, PARKS, LAKES, SURFACE_RIVERS } from '../data/natureData.js';
import { TRANSIT_LINES, TRANSIT_SYSTEMS, LINE_HEADWAYS_MIN, AVG_SPEED_KMH, DWELL_SEC } from '../data/transitData.js';
import {
  HISTORICAL_ERAS,
  HISTORICAL_TOWNS,
  PREHISPANIC_CALZADAS,
  MONUMENTS_DATA,
  BIKE_LANES,
  ANTENNAS_DATA,
  SEISMIC_ZONES,
  POWER_GRID,
} from '../data/historyLayersData.js';
import {
  BASE_ELEVATION_M,
  TOPOGRAPHIC_PEAKS,
  getElevationMeters,
  XITLE_LAVA_FLOW,
  SUBSIDENCE_ZONES,
  CULTURE_MARKETS,
} from '../data/topographyData.js';
import { MAP_CENTER, MAP_SCALE } from '../data/metroData.js';
import { CDMX_PERIMETER, ALCALDIAS_DATA, SENORIOS_BOUNDARIES } from '../data/boundariesData.js';
import {
  MAJOR_AVENUES,
  FIBER_OPTIC_NETWORK,
  EXTRA_RIVERS,
  CHURCHES_CATHEDRALS,
  CEMETERIES_DATA,
  COLONIAS_DATA,
} from '../data/urbanLayersData.js';
import { AIRPORTS_DATA, BUS_TERMINALS_DATA, RAIL_LINES_DATA } from '../data/terminalsData.js';
import {
  XOCHIMILCO_CANALS,
  XOCHIMILCO_ERA_SCALES,
  XOCHIMILCO_EMBARCADEROS,
  CDMX_WATER_BODIES,
} from '../data/waterwaysData.js';
import {
  FUTURE_METRO_EXTENSIONS,
  FUTURE_REGIONAL_RAIL,
  SPONGE_PARKS_2050,
  BIOCLIMATIC_TOWERS_2100,
  AMPHIBIOUS_CORRIDORS_2200,
  ARCOLOGIES_2500,
} from '../data/futureData.js';
import { ERA_POPULATION, POPULATION_NODES } from '../data/populationData.js';

const KM_PER_UNIT = 111.2 / 360;
const SLAB = 136;

function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeLabelSprite(text, color = '#e2e8f0', bg = 'rgba(8,12,24,0.78)') {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const fontSize = 44;
  ctx.font = `700 ${fontSize}px "Space Grotesk", sans-serif`;
  const w = Math.ceil(ctx.measureText(text).width) + 44;
  canvas.width = w;
  canvas.height = 72;
  ctx.font = `700 ${fontSize}px "Space Grotesk", sans-serif`;
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(0, 0, w, 72, 18);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 22, 38);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  const scale = 0.032;
  sprite.scale.set(w * scale, 72 * scale, 1);
  sprite.renderOrder = 999;
  return sprite;
}

const toV = (lat, lon, y) => {
  const { x, z } = geoToWorld(lat, lon);
  return new THREE.Vector3(x, y, z);
};

export default function MetroScene3D(props) {
  const mountRef = useRef(null);
  const stateRef = useRef(props);
  stateRef.current = props;
  const apiRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;
    const aspect = width / height;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#070b14');
    scene.fog = new THREE.FogExp2('#070b14', 0.003);

    const isMobile = window.innerWidth < 768;
    const renderer = new THREE.WebGLRenderer({ antialias: !isMobile, powerPreference: 'high-performance', preserveDrawingBuffer: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const frustum = 92;
    const ortho = new THREE.OrthographicCamera((-frustum * aspect) / 2, (frustum * aspect) / 2, frustum / 2, -frustum / 2, -300, 600);
    ortho.position.set(0, 72, 74);
    const persp = new THREE.PerspectiveCamera(34, aspect, 0.5, 700);
    persp.position.set(0, 76, 82);
    let cam = stateRef.current.cameraMode === 'persp' ? persp : ortho;

    const controls = new OrbitControls(cam, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.zoomToCursor = true;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.minDistance = 10;
    controls.maxDistance = 240;
    controls.minZoom = 0.4;
    controls.maxZoom = 6;
    controls.screenSpacePanning = true;
    let flyGoal = null;
    let presetAnim = null;

    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, cam);
    composer.addPass(renderPass);
    const bloom = new UnrealBloomPass(new THREE.Vector2(width, height), 0.5, 0.5, 0.82);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());

    // Lights
    scene.add(new THREE.HemisphereLight('#cbd5ff', '#1a1410', 0.8));
    const sun = new THREE.DirectionalLight('#fff3e0', 1.6);
    sun.position.set(60, 100, 40);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { near: 10, far: 300, left: -85, right: 85, top: 85, bottom: -85 });
    sun.shadow.bias = -0.0006;
    scene.add(sun);
    const under = new THREE.PointLight('#38bdf8', 2.0, 180, 1.4);
    under.position.set(0, -8, 0);
    scene.add(under);

    const interactables = [];
    const natureHits = [];

    // 3D North Indicator on Diorama Edge
    const northBadge = makeLabelSprite('N · NORTE', '#38bdf8', 'rgba(8, 16, 32, 0.9)');
    northBadge.position.set(0, 1.6, -SLAB / 2 - 4);
    scene.add(northBadge);

    // ======================================================== CITY SURFACE
    const cityGroup = new THREE.Group();
    scene.add(cityGroup);
    const cityBase = new THREE.Group();
    const buildingsGroup = new THREE.Group();
    const monumentsGroup = new THREE.Group();
    const natureGroup = new THREE.Group();
    cityGroup.add(cityBase, buildingsGroup, monumentsGroup, natureGroup);

    const cityMats = [];
    const fadeMat = (m) => {
      m.transparent = true;
      cityMats.push({ m, base: m.opacity });
      return m;
    };

    const groundMat = fadeMat(new THREE.MeshStandardMaterial({ color: '#1b2232', roughness: 0.95, opacity: 0.96 }));
    const groundSide = fadeMat(new THREE.MeshStandardMaterial({ color: '#3b3128', roughness: 1, opacity: 0.96 }));
    const ground = new THREE.Mesh(new THREE.BoxGeometry(SLAB, 0.45, SLAB), [groundSide, groundSide, groundMat, groundSide, groundSide, groundSide]);
    ground.position.y = -0.225;
    ground.receiveShadow = true;
    cityBase.add(ground);

    const grid = new THREE.GridHelper(SLAB - 2, 68, '#2a3550', '#202a40');
    grid.position.y = 0.01;
    grid.material.transparent = true;
    grid.material.opacity = 0.5;
    cityBase.add(grid);

    // ---------------- MONUMENTS (Separated from generic buildings & chronologically filtered!)
    const monumentEntries = [];
    MONUMENTS_DATA.forEach((lm) => {
      const { x, z } = geoToWorld(lm.lat, lm.lon);
      let mesh = null;
      if (lm.type === 'pyramid') {
        const m = new THREE.MeshStandardMaterial({ color: lm.color || '#f59e0b', roughness: 0.5, metalness: 0.15, emissive: lm.color || '#d97706', emissiveIntensity: 0.25 });
        mesh = new THREE.Mesh(new THREE.ConeGeometry(1.4, lm.height || 2.4, 4), m);
        mesh.rotation.y = Math.PI / 4;
        mesh.position.set(x, (lm.height || 2.4) / 2, z);
        mesh.castShadow = true;
      } else if (lm.type === 'tower') {
        const m = new THREE.MeshStandardMaterial({ color: lm.color, roughness: 0.15, metalness: 0.7, emissive: lm.color, emissiveIntensity: 0.2 });
        mesh = new THREE.Mesh(new THREE.BoxGeometry(1.15, lm.height, 1.15), m);
        mesh.position.set(x, lm.height / 2, z);
        mesh.castShadow = true;
        const light = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), new THREE.MeshBasicMaterial({ color: '#ff4d4d' }));
        light.position.set(0, lm.height / 2 + 0.2, 0);
        mesh.add(light);
      } else if (lm.type === 'monument') {
        const m = new THREE.MeshStandardMaterial({ color: lm.color, roughness: 0.3, metalness: 0.6, emissive: lm.color, emissiveIntensity: 0.15 });
        mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.42, lm.height, 10), m);
        mesh.position.set(x, lm.height / 2, z);
        mesh.castShadow = true;
      } else if (lm.type === 'plaza') {
        mesh = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 2.6), new THREE.MeshStandardMaterial({ color: '#94a3b8' }));
        mesh.position.set(x, 0.06, z);
        const flag = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.5, 6), new THREE.MeshStandardMaterial({ color: '#f8fafc' }));
        flag.position.set(0, 1.25, 0);
        mesh.add(flag);
      } else if (lm.type === 'stadium') {
        mesh = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.48, 8, 24), new THREE.MeshStandardMaterial({ color: '#cbd5e1' }));
        mesh.rotation.x = Math.PI / 2;
        mesh.position.set(x, 0.5, z);
      }
      if (mesh) {
        mesh.userData.marker = {
          markerType: 'monument',
          name: lm.name,
          year: `${lm.era} · ${lm.year}`,
          description: lm.desc,
          icon: lm.icon,
          lat: lm.lat,
          lon: lm.lon,
          x,
          z,
          depthY: 0.5,
        };
        monumentsGroup.add(mesh);
        monumentEntries.push({ mesh, yearBuilt: lm.yearBuilt ?? 1900 });
        interactables.push(mesh);
      }
    });

    // ---------------- BUILDINGS (Instanced)
    const rand = mulberry32(421985);
    const bCount = 1350;
    const bMat = fadeMat(new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.65, metalness: 0.1, opacity: 0.94 }));
    const buildings = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), bMat, bCount);
    buildings.castShadow = true;
    buildings.receiveShadow = true;
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    const pal = ['#3a4560', '#46536f', '#2f3a52', '#55627e', '#606c86', '#3d4a66'];
    const hubs = [
      { x: 0, z: -7, s: 9, h: 3.0, w: 3 },
      { x: -12, z: -4, s: 6, h: 4.8, w: 2 },
      { x: -18, z: -6, s: 6, h: 3.5, w: 2 },
      { x: -9, z: 3, s: 9, h: 2.4, w: 3 },
      { x: -11, z: 14, s: 10, h: 2.2, w: 3 },
      { x: 9, z: -2, s: 14, h: 1.5, w: 3 },
      { x: -3, z: -22, s: 14, h: 1.6, w: 3 },
      { x: 18, z: -20, s: 14, h: 1.2, w: 2 },
      { x: 10, z: 22, s: 14, h: 1.2, w: 2 },
      { x: -28, z: -18, s: 10, h: 1.4, w: 1 },
    ];
    const hubWeight = hubs.reduce((a, h) => a + h.w, 0);
    const forestCenters = FORESTS.map((f) => ({ ...geoToWorld(f.lat, f.lon), r: Math.max(f.rx, f.rz) + 0.4 }));
    let placed = 0;
    for (let i = 0; i < bCount * 1.6 && placed < bCount; i++) {
      let pick = rand() * hubWeight;
      let hub = hubs[0];
      for (const h of hubs) {
        pick -= h.w;
        if (pick <= 0) { hub = h; break; }
      }
      const bx = Math.round((hub.x + (rand() + rand() - 1) * hub.s * 1.6) / 1.3) * 1.3;
      const bz = Math.round((hub.z + (rand() + rand() - 1) * hub.s * 1.6) / 1.3) * 1.3;
      if (Math.abs(bx) > SLAB / 2 - 3 || Math.abs(bz) > SLAB / 2 - 3) continue;
      if (forestCenters.some((f) => Math.hypot(f.x - bx, f.z - bz) < f.r)) continue;
      const w = 0.6 + rand() * 0.6;
      const d = 0.6 + rand() * 0.6;
      const h = 0.25 + Math.pow(rand(), 2.4) * hub.h;
      dummy.position.set(bx, h / 2, bz);
      dummy.scale.set(w, h, d);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      buildings.setMatrixAt(placed, dummy.matrix);
      col.set(pal[Math.floor(rand() * pal.length)]);
      buildings.setColorAt(placed, col);
      placed++;
    }
    buildings.count = placed;
    buildingsGroup.add(buildings);

    // ---------------- NATURE (Forests, Parks, Lakes, Open Rivers)
    const treeGeo = new THREE.ConeGeometry(0.32, 1, 6);
    treeGeo.translate(0, 0.5, 0);
    const treeMat = fadeMat(new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.85, opacity: 1 }));
    const trees = new THREE.InstancedMesh(treeGeo, treeMat, 3000);
    trees.castShadow = true;
    let tCount = 0;
    const treePal = ['#166534', '#15803d', '#1f7a3a', '#0f5132', '#2d6a3e'];
    const addTree = (x, z, baseY, s = 1) => {
      if (tCount >= 3000) return;
      const h = (0.7 + rand() * 0.8) * s;
      dummy.position.set(x, baseY, z);
      dummy.scale.set(s * (0.8 + rand() * 0.5), h, s * (0.8 + rand() * 0.5));
      dummy.rotation.set(0, rand() * 6, 0);
      dummy.updateMatrix();
      trees.setMatrixAt(tCount, dummy.matrix);
      col.set(treePal[Math.floor(rand() * treePal.length)]);
      trees.setColorAt(tCount, col);
      tCount++;
    };

    const forestGroundMat = fadeMat(new THREE.MeshStandardMaterial({ color: '#14532d', roughness: 1, opacity: 1 }));
    FORESTS.forEach((f) => {
      const { x, z } = geoToWorld(f.lat, f.lon);
      const hill = f.hill || 0.12;
      const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), forestGroundMat);
      m.scale.set(f.rx, hill, f.rz);
      m.rotation.y = f.rot;
      m.position.set(x, 0, z);
      m.receiveShadow = true;
      m.userData.marker = { markerType: 'nature', kind: 'forest', name: f.name, subtitle: f.type, area: f.area, description: f.desc, lat: f.lat, lon: f.lon, x, z, depthY: 0, icon: f.hill ? '⛰️' : '🌲' };
      natureGroup.add(m);
      natureHits.push(m);
      const n = Math.floor(f.rx * f.rz * 8);
      for (let i = 0; i < n; i++) {
        const a = rand() * Math.PI * 2;
        const r = Math.sqrt(rand()) * 0.92;
        const lx = Math.cos(a) * r * f.rx;
        const lz = Math.sin(a) * r * f.rz;
        const cr = Math.cos(f.rot), sr = Math.sin(f.rot);
        addTree(x + lx * cr + lz * sr, z - lx * sr + lz * cr, hill * Math.sqrt(Math.max(0, 1 - r * r)), 0.9);
      }
    });

    const parkMat = fadeMat(new THREE.MeshStandardMaterial({ color: '#1d6b35', roughness: 1, opacity: 1 }));
    PARKS.forEach((p) => {
      const { x, z } = geoToWorld(p.lat, p.lon);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(p.r, p.r, 0.08, 22), parkMat);
      m.position.set(x, 0.04, z);
      m.userData.marker = { markerType: 'nature', kind: 'park', name: p.name, subtitle: 'Parque urbano', description: p.desc, lat: p.lat, lon: p.lon, x, z, depthY: 0, icon: '🌳' };
      natureGroup.add(m);
      natureHits.push(m);
      const n = Math.floor(p.r * p.r * 9);
      for (let i = 0; i < n; i++) {
        const a = rand() * Math.PI * 2;
        const r = Math.sqrt(rand()) * p.r * 0.85;
        addTree(x + Math.cos(a) * r, z + Math.sin(a) * r, 0.08, 0.6);
      }
    });
    trees.count = tCount;
    natureGroup.add(trees);

    const waterMat = new THREE.MeshStandardMaterial({ color: '#1e6fd9', emissive: '#0b3b8a', emissiveIntensity: 0.45, roughness: 0.08, metalness: 0.6, transparent: true, opacity: 0.92 });
    LAKES.forEach((lk) => {
      const shape = new THREE.Shape();
      lk.poly.forEach(([la, lo], i) => {
        const { x, z } = geoToWorld(la, lo);
        if (i === 0) shape.moveTo(x, -z);
        else shape.lineTo(x, -z);
      });
      const m = new THREE.Mesh(new THREE.ShapeGeometry(shape), waterMat);
      m.rotation.x = -Math.PI / 2;
      m.position.y = 0.06;
      const c = lk.poly[0];
      const { x, z } = geoToWorld(c[0], c[1]);
      m.userData.marker = { markerType: 'nature', kind: 'lake', name: lk.name, subtitle: 'Cuerpo de agua', description: lk.desc, lat: c[0], lon: c[1], x, z, depthY: 0, icon: '🌊' };
      natureGroup.add(m);
      natureHits.push(m);
    });

    const riverMat = new THREE.MeshStandardMaterial({ color: '#3b9cff', emissive: '#1e5fbf', emissiveIntensity: 0.6, roughness: 0.1, metalness: 0.4 });
    SURFACE_RIVERS.forEach((rv) => {
      const pts = rv.points.map(([la, lo]) => toV(la, lo, 0.08));
      const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.16, 6, false), riverMat);
      tube.scale.y = 0.35;
      tube.userData.marker = { markerType: 'nature', kind: 'river', name: rv.name, subtitle: 'Río / Canal', description: rv.desc, lat: rv.points[0][0], lon: rv.points[0][1], x: pts[0].x, z: pts[0].z, depthY: 0, icon: '🏞️' };
      natureGroup.add(tube);
      natureHits.push(tube);
    });

    // ======================================================== HISTORICAL ONION LAYER (1325 - 2026)
    const historyGroup = new THREE.Group();
    scene.add(historyGroup);

    const lakeShape = new THREE.Shape();
    LAKE_TEXCOCO_POLYGON.forEach((p, i) => {
      const { x, z } = geoToWorld(p.lat, p.lon);
      if (i === 0) lakeShape.moveTo(x, -z);
      else lakeShape.lineTo(x, -z);
    });
    const histLakeMat = new THREE.MeshBasicMaterial({ color: '#1d4ed8', transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false });
    const histLakeMesh = new THREE.Mesh(new THREE.ShapeGeometry(lakeShape), histLakeMat);
    histLakeMesh.rotation.x = -Math.PI / 2;
    histLakeMesh.position.y = 0.12;
    historyGroup.add(histLakeMesh);

    const calzadasGroup = new THREE.Group();
    historyGroup.add(calzadasGroup);
    const calzMat = new THREE.MeshStandardMaterial({ color: '#fbbf24', emissive: '#d97706', emissiveIntensity: 0.7 });
    PREHISPANIC_CALZADAS.forEach((c) => {
      const pts = c.points.map(([la, lo]) => toV(la, lo, 0.22));
      const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.22, 6, false), calzMat);
      calzadasGroup.add(tube);
    });

    // Era-Specific 3D City Fabrics & Historical Towns (replaces modern buildings when era < 2026!)
    const eraCityGroups = {};
    const buildEraBlocks = (year, centerList, count, colors, maxH, chinampas = false) => {
      const grp = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.8 });
      const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, count);
      const r = mulberry32(year * 17);
      const d = new THREE.Object3D();
      const c = new THREE.Color();
      let idx = 0;
      for (let i = 0; i < count; i++) {
        const hub = centerList[i % centerList.length];
        const bx = hub.x + (r() + r() - 1) * hub.spread;
        const bz = hub.z + (r() + r() - 1) * hub.spread;
        const w = 0.5 + r() * 0.7;
        const dep = 0.5 + r() * 0.7;
        const h = 0.22 + r() * maxH;
        d.position.set(bx, h / 2 + 0.14, bz);
        d.scale.set(w, h, dep);
        d.updateMatrix();
        inst.setMatrixAt(idx, d.matrix);
        c.set(colors[Math.floor(r() * colors.length)]);
        inst.setColorAt(idx, c);
        idx++;
      }
      inst.count = idx;
      grp.add(inst);

      if (chinampas) {
        const chMat = new THREE.MeshStandardMaterial({ color: '#16a34a', roughness: 0.9 });
        const chInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.1, 0.12, 0.45), chMat, 60);
        const zoc = geoToWorld(19.4326, -99.1332);
        for (let i = 0; i < 60; i++) {
          const ang = (i / 60) * Math.PI * 2;
          const rad = 3.2 + (i % 3) * 1.1;
          d.position.set(zoc.x + Math.cos(ang) * rad, 0.18, zoc.z + Math.sin(ang) * rad);
          d.scale.set(1, 1, 1);
          d.rotation.set(0, ang, 0);
          d.updateMatrix();
          chInst.setMatrixAt(i, d.matrix);
        }
        grp.add(chInst);
      }

      // Add Señoríos / Pueblos Originarios labels for eras before 1950
      if (year <= 1855) {
        HISTORICAL_TOWNS.filter((t) => year >= t.since).forEach((t) => {
          const { x, z } = geoToWorld(t.lat, t.lon);
          const lbl = makeLabelSprite(t.name, '#fde68a', 'rgba(15, 23, 42, 0.78)');
          lbl.scale.multiplyScalar(0.62);
          lbl.position.set(x, 1.5, z);
          grp.add(lbl);
        });
      }

      historyGroup.add(grp);
      eraCityGroups[year] = grp;
    };

    const zocW = geoToWorld(19.4326, -99.1332);
    const townHubs = HISTORICAL_TOWNS.map((t) => ({ ...geoToWorld(t.lat, t.lon), spread: t.size }));

    // 1325: Small Tenochtitlan island + ribereño señoríos
    buildEraBlocks(1325, [{ ...zocW, spread: 2.2 }, ...townHubs], 180, ['#e7e5e4', '#d6d3d1', '#fcd34d'], 0.45, true);
    // 1519: Peak Tenochtitlan + chinampas + señoríos
    buildEraBlocks(1519, [{ ...zocW, spread: 4.5 }, { ...zocW, spread: 3.2 }, ...townHubs], 340, ['#f5f5f4', '#e7e5e4', '#fbbf24', '#d97706'], 0.75, true);
    // 1628: Colonial terracotta checkerboard + pueblos de indios
    buildEraBlocks(1628, [{ ...zocW, spread: 6.2 }, { ...zocW, spread: 4.0 }, ...townHubs], 420, ['#b45309', '#c2410c', '#d97706', '#e7e5e4'], 0.95, false);
    // 1855: Independent Mexico expanding toward Reforma & Tacubaya
    buildEraBlocks(1855, [{ ...zocW, spread: 10.5 }, { x: -8, z: -6, spread: 7 }, ...townHubs], 580, ['#c2410c', '#a16207', '#d6d3d1', '#94a3b8'], 1.2, false);
    // 1950: Modernist mid-rise metropolis
    buildEraBlocks(1950, [{ ...zocW, spread: 14 }, { x: -10, z: 2, spread: 13 }, { x: -12, z: -6, spread: 10 }, { x: -10, z: 14, spread: 11 }], 850, ['#94a3b8', '#64748b', '#cbd5e1', '#78716c'], 2.1, false);

    // ======================================================== CICLOVÍAS
    const bikeGroup = new THREE.Group();
    scene.add(bikeGroup);
    const bikeMat = new THREE.MeshStandardMaterial({ color: '#84cc16', emissive: '#65a30d', emissiveIntensity: 0.9 });
    BIKE_LANES.forEach((b) => {
      const pts = b.points.map(([la, lo]) => toV(la, lo, 0.16));
      const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.13, 6, false), bikeMat);
      tube.userData.marker = {
        markerType: 'bike',
        name: b.name,
        length: b.length,
        description: 'Infraestructura ciclista confinada de la CDMX.',
        icon: '🚲',
        lat: b.points[0][0],
        lon: b.points[0][1],
        x: pts[0].x,
        z: pts[0].z,
        depthY: 0.2,
      };
      bikeGroup.add(tube);
      interactables.push(tube);
    });

    // ======================================================== ANTENAS / TELECOM
    const antennaGroup = new THREE.Group();
    scene.add(antennaGroup);
    const beacons = [];
    ANTENNAS_DATA.forEach((ant) => {
      const { x, z } = geoToWorld(ant.lat, ant.lon);
      const tower = new THREE.Mesh(
        new THREE.ConeGeometry(0.45, ant.height, 4),
        new THREE.MeshStandardMaterial({ color: '#ef4444', wireframe: true, emissive: '#ef4444', emissiveIntensity: 0.4 })
      );
      tower.position.set(x, ant.height / 2, z);
      tower.userData.marker = {
        markerType: 'antenna',
        name: ant.name,
        elevation: ant.elevation,
        description: ant.desc,
        icon: '📡',
        lat: ant.lat,
        lon: ant.lon,
        x,
        z,
        depthY: ant.height,
      };
      antennaGroup.add(tower);
      interactables.push(tower);

      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), new THREE.MeshBasicMaterial({ color: '#ff2a2a' }));
      beacon.position.set(x, ant.height + 0.15, z);
      antennaGroup.add(beacon);
      beacons.push({ mesh: beacon, phase: x });
    });

    // ======================================================== ZONIFICACIÓN SÍSMICA
    const seismicGroup = new THREE.Group();
    scene.add(seismicGroup);
    SEISMIC_ZONES.forEach((sz, idx) => {
      const sh = new THREE.Shape();
      sz.poly.forEach(([la, lo], i) => {
        const { x, z } = geoToWorld(la, lo);
        if (i === 0) sh.moveTo(x, -z);
        else sh.lineTo(x, -z);
      });
      const m = new THREE.Mesh(
        new THREE.ShapeGeometry(sh),
        new THREE.MeshBasicMaterial({ color: sz.color, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
      );
      m.rotation.x = -Math.PI / 2;
      m.position.y = -0.55 - idx * 0.05;
      seismicGroup.add(m);
    });

    // ======================================================== RED ELÉCTRICA (400/230 kV)
    const powerGroup = new THREE.Group();
    scene.add(powerGroup);
    const pPts = POWER_GRID.ring.map(([la, lo]) => toV(la, lo, 2.2));
    powerGroup.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pPts), 80, 0.12, 6, false),
        new THREE.MeshStandardMaterial({ color: '#facc15', emissive: '#eab308', emissiveIntensity: 1.1 })
      )
    );
    POWER_GRID.substations.forEach((sub) => {
      const v = toV(sub.lat, sub.lon, 2.2);
      const box = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.65, 0),
        new THREE.MeshStandardMaterial({ color: '#fde047', emissive: '#eab308', emissiveIntensity: 0.9 })
      );
      box.position.copy(v);
      box.userData.marker = {
        markerType: 'power',
        name: sub.name,
        description: 'Nodo del anillo de transmisión de alta tensión (230/400 kV) que suministra energía eléctrica al Valle de México.',
        icon: '⚡',
        lat: sub.lat,
        lon: sub.lon,
        x: v.x,
        z: v.z,
        depthY: 2.2,
      };
      powerGroup.add(box);
      interactables.push(box);
    });

    // ======================================================== LIVE ECOBICI GROUP (Single InstancedMesh!)
    const ecobiciGroup = new THREE.Group();
    scene.add(ecobiciGroup);
    let ecobiciInst = null;
    let ecobiciInfo = [];

    // ======================================================== TERRITORIAL BOUNDARIES (CDMX, Alcaldías, Señoríos)
    const cdmxBorderGroup = new THREE.Group();
    scene.add(cdmxBorderGroup);
    const borderPts = CDMX_PERIMETER.map(([la, lo]) => toV(la, lo, 0.35));
    const borderLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(borderPts),
      new THREE.LineBasicMaterial({ color: '#f43f5e', linewidth: 2 })
    );
    cdmxBorderGroup.add(borderLine);

    const alcaldiasGroup = new THREE.Group();
    scene.add(alcaldiasGroup);
    ALCALDIAS_DATA.forEach((alc) => {
      const { x, z } = geoToWorld(alc.lat, alc.lon);
      const pts = [];
      for (let i = 0; i <= 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        pts.push(new THREE.Vector3(x + Math.cos(ang) * alc.r, 0.3, z + Math.sin(ang) * alc.r));
      }
      alcaldiasGroup.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(pts),
          new THREE.LineBasicMaterial({ color: alc.color, transparent: true, opacity: 0.9 })
        )
      );
      const alcFill = new THREE.Mesh(
        new THREE.CircleGeometry(alc.r, 6),
        new THREE.MeshBasicMaterial({ color: alc.color, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false })
      );
      alcFill.rotation.x = -Math.PI / 2;
      alcFill.position.set(x, 0.28, z);
      alcaldiasGroup.add(alcFill);
      const lbl = makeLabelSprite(alc.name, alc.color, 'rgba(10, 15, 28, 0.82)');
      lbl.scale.multiplyScalar(0.55);
      lbl.position.set(x, 1.8, z);
      alcaldiasGroup.add(lbl);
    });

    const senoriosGroup = new THREE.Group();
    scene.add(senoriosGroup);
    SENORIOS_BOUNDARIES.forEach((sen) => {
      const { x, z } = geoToWorld(sen.lat, sen.lon);
      const pts = [];
      for (let i = 0; i <= 32; i++) {
        const ang = (i / 32) * Math.PI * 2;
        pts.push(new THREE.Vector3(x + Math.cos(ang) * sen.rx, 0.38, z + Math.sin(ang) * sen.rz));
      }
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineDashedMaterial({ color: sen.color, dashSize: 0.9, gapSize: 0.45 })
      );
      line.computeLineDistances();
      senoriosGroup.add(line);
      const senFill = new THREE.Mesh(
        new THREE.CircleGeometry(1, 24),
        new THREE.MeshBasicMaterial({ color: sen.color, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false })
      );
      senFill.rotation.x = -Math.PI / 2;
      senFill.scale.set(sen.rx, sen.rz, 1);
      senFill.position.set(x, 0.34, z);
      senoriosGroup.add(senFill);
      const lbl = makeLabelSprite(sen.name, sen.color, 'rgba(20, 14, 8, 0.85)');
      lbl.scale.multiplyScalar(0.58);
      lbl.position.set(x, 2.2, z);
      senoriosGroup.add(lbl);
    });

    // ======================================================== DETAILED 3D TOPOGRAPHY (CONTINUOUS DEM MESH + VOLCANOES)
    const topoGroup = new THREE.Group();
    scene.add(topoGroup);

    const tSegs = 88;
    const tGeo = new THREE.PlaneGeometry(SLAB, SLAB, tSegs, tSegs);
    tGeo.rotateX(-Math.PI / 2);
    const posAttr = tGeo.attributes.position;
    const colorsAttr = new Float32Array(posAttr.count * 3);
    const cosLat = Math.cos((MAP_CENTER.lat * Math.PI) / 180);
    const tmpCol = new THREE.Color();

    for (let i = 0; i < posAttr.count; i++) {
      const wx = posAttr.getX(i);
      const wz = posAttr.getZ(i);
      const lon = MAP_CENTER.lon + wx / (cosLat * MAP_SCALE);
      const lat = MAP_CENTER.lat - wz / MAP_SCALE;
      const elevM = getElevationMeters(lat, lon);
      const relM = Math.max(0, elevM - BASE_ELEVATION_M);
      const wy = (relM / 1700) * 6.5; // Base 1x height
      posAttr.setY(i, wy + 0.05);

      // Hypsometric color gradient: valley slate-blue -> emerald -> amber -> snow peak
      const t = Math.min(1, relM / 1500);
      if (t < 0.12) tmpCol.set('#0f2942').lerp(new THREE.Color('#134e4a'), t / 0.12);
      else if (t < 0.45) tmpCol.set('#134e4a').lerp(new THREE.Color('#15803d'), (t - 0.12) / 0.33);
      else if (t < 0.78) tmpCol.set('#15803d').lerp(new THREE.Color('#d97706'), (t - 0.45) / 0.33);
      else tmpCol.set('#d97706').lerp(new THREE.Color('#f8fafc'), (t - 0.78) / 0.22);

      colorsAttr[i * 3] = tmpCol.r;
      colorsAttr[i * 3 + 1] = tmpCol.g;
      colorsAttr[i * 3 + 2] = tmpCol.b;
    }
    tGeo.setAttribute('color', new THREE.BufferAttribute(colorsAttr, 3));
    tGeo.computeVertexNormals();

    const topoMesh = new THREE.Mesh(
      tGeo,
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.85,
        metalness: 0.05,
        transparent: true,
        opacity: 0.58,
        side: THREE.DoubleSide,
      })
    );
    topoGroup.add(topoMesh);

    const topoWire = new THREE.Mesh(
      tGeo,
      new THREE.MeshBasicMaterial({ color: '#38bdf8', wireframe: true, transparent: true, opacity: 0.16 })
    );
    topoWire.position.y = 0.03;
    topoGroup.add(topoWire);

    // Peak labels
    TOPOGRAPHIC_PEAKS.slice(0, 6).forEach((pk) => {
      const { x, z } = geoToWorld(pk.lat, pk.lon);
      const y = ((pk.elevM - BASE_ELEVATION_M) / 1700) * 6.5 + 1.2;
      const lbl = makeLabelSprite(`${pk.name.split('(')[0].trim()} · ${pk.peak}`, '#fde68a', 'rgba(10,16,30,0.82)');
      lbl.scale.multiplyScalar(0.54);
      lbl.position.set(x, y, z);
      topoGroup.add(lbl);
    });

    // Distant Horizon Volcanoes: Popocatépetl (5,426 m) & Iztaccíhuatl (5,230 m) to the SE
    const popoMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.7, transparent: true, opacity: 0.45 });
    const popo = new THREE.Mesh(new THREE.ConeGeometry(12, 16, 8), popoMat);
    popo.position.set(SLAB * 0.58, 8, SLAB * 0.52);
    topoGroup.add(popo);
    const izta = new THREE.Mesh(new THREE.ConeGeometry(10, 13.5, 7), popoMat);
    izta.scale.set(1.5, 1, 0.8);
    izta.position.set(SLAB * 0.62, 6.75, SLAB * 0.34);
    topoGroup.add(izta);
    const popoLbl = makeLabelSprite('Popocatépetl (5,426 m) · Iztaccíhuatl', '#e2e8f0', 'rgba(10,16,30,0.72)');
    popoLbl.scale.multiplyScalar(0.65);
    popoLbl.position.set(SLAB * 0.58, 17.5, SLAB * 0.44);
    topoGroup.add(popoLbl);

    // ======================================================== XITLE LAVA FLOW (~250 AD)
    const xitleGroup = new THREE.Group();
    scene.add(xitleGroup);
    const xShape = new THREE.Shape();
    XITLE_LAVA_FLOW.poly.forEach(([la, lo], i) => {
      const { x, z } = geoToWorld(la, lo);
      if (i === 0) xShape.moveTo(x, -z);
      else xShape.lineTo(x, -z);
    });
    const xMesh = new THREE.Mesh(
      new THREE.ShapeGeometry(xShape),
      new THREE.MeshStandardMaterial({ color: '#ea580c', emissive: '#9a3412', emissiveIntensity: 0.55, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    xMesh.rotation.x = -Math.PI / 2;
    xMesh.position.y = 0.16;
    const x0 = geoToWorld(19.30, -99.19);
    xMesh.userData.marker = { markerType: 'nature', kind: 'volcano', name: XITLE_LAVA_FLOW.name, subtitle: 'Geología · Pedregal de San Ángel', description: XITLE_LAVA_FLOW.desc, lat: 19.30, lon: -99.19, x: x0.x, z: x0.z, depthY: 0.2, icon: '🌋' };
    xitleGroup.add(xMesh);
    natureHits.push(xMesh);

    // ======================================================== SUBSIDENCE (HUNDIMIENTOS)
    const subsidenceGroup = new THREE.Group();
    scene.add(subsidenceGroup);
    SUBSIDENCE_ZONES.forEach((sz) => {
      const { x, z } = geoToWorld(sz.lat, sz.lon);
      const cyl = new THREE.Mesh(
        new THREE.CylinderGeometry(sz.rx, sz.rx, 0.14, 28),
        new THREE.MeshBasicMaterial({ color: sz.color, transparent: true, opacity: 0.28 })
      );
      cyl.scale.set(1, 1, sz.rz / sz.rx);
      cyl.position.set(x, 0.2, z);
      cyl.userData.marker = { markerType: 'subsidence', name: sz.name, rate: sz.rate, description: sz.desc, lat: sz.lat, lon: sz.lon, x, z, depthY: 0.2, icon: '⬇️' };
      subsidenceGroup.add(cyl);
      natureHits.push(cyl);
    });

    // ======================================================== CULTURE & MARKETS
    const cultureGroup = new THREE.Group();
    scene.add(cultureGroup);
    CULTURE_MARKETS.forEach((cm) => {
      const { x, z } = geoToWorld(cm.lat, cm.lon);
      const m = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.62, 0),
        new THREE.MeshStandardMaterial({ color: '#ec4899', emissive: '#db2777', emissiveIntensity: 0.75, roughness: 0.25 })
      );
      m.position.set(x, 1.35, z);
      m.userData.marker = { markerType: 'culture', name: cm.name, subtitle: cm.kind, description: cm.desc, icon: cm.icon, lat: cm.lat, lon: cm.lon, x, z, depthY: 1.35 };
      cultureGroup.add(m);
      interactables.push(m);
    });

    // ======================================================== AIRPORTS, BUS TERMINALS & INTERURBAN RAIL
    const terminalsGroup = new THREE.Group();
    scene.add(terminalsGroup);

    AIRPORTS_DATA.forEach((ap) => {
      const { x, z } = geoToWorld(ap.lat, ap.lon);
      const m = new THREE.Mesh(
        new THREE.CylinderGeometry(1.1, 1.3, 0.55, 8),
        new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 0.85 })
      );
      m.position.set(x, 0.45, z);
      m.userData.marker = { markerType: 'terminal', name: ap.name, description: ap.desc, icon: ap.icon, lat: ap.lat, lon: ap.lon, x, z, depthY: 0.5 };
      terminalsGroup.add(m);
      interactables.push(m);
    });

    BUS_TERMINALS_DATA.forEach((bt) => {
      const { x, z } = geoToWorld(bt.lat, bt.lon);
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, 0.65, 1.2),
        new THREE.MeshStandardMaterial({ color: '#f97316', emissive: '#ea580c', emissiveIntensity: 0.75 })
      );
      m.position.set(x, 0.4, z);
      m.userData.marker = { markerType: 'terminal', name: bt.name, description: bt.desc, icon: bt.icon, lat: bt.lat, lon: bt.lon, x, z, depthY: 0.4 };
      terminalsGroup.add(m);
      interactables.push(m);
    });

    RAIL_LINES_DATA.forEach((rl) => {
      const pts = rl.stations.map(([, la, lo]) => toV(la, lo, 1.6));
      const curve = new THREE.CatmullRomCurve3(pts);
      terminalsGroup.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(curve, 48, 0.2, 8, false),
          new THREE.MeshStandardMaterial({ color: rl.color, emissive: rl.color, emissiveIntensity: 0.9 })
        )
      );
      rl.stations.forEach(([name, la, lo]) => {
        const v = toV(la, lo, 1.6);
        const st = new THREE.Mesh(
          new THREE.BoxGeometry(0.75, 0.45, 0.75),
          new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: rl.color, emissiveIntensity: 0.75 })
        );
        st.position.copy(v);
        st.userData.marker = { markerType: 'terminal', name, description: `${rl.name} (${rl.route}). ${rl.desc}`, icon: '🚄', lat: la, lon: lo, x: v.x, z: v.z, depthY: 1.6 };
        terminalsGroup.add(st);
        interactables.push(st);
      });
    });

    // ======================================================== 3D PRECISION CURSOR RETICLE
    const cursorReticle = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.62, 24),
      new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false })
    );
    cursorReticle.rotation.x = -Math.PI / 2;
    cursorReticle.visible = false;
    scene.add(cursorReticle);

    // ======================================================== 3D PULSING SELECTION RING
    const selectionRing = new THREE.Mesh(
      new THREE.RingGeometry(1.1, 1.45, 32),
      new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.9, side: THREE.DoubleSide })
    );
    selectionRing.rotation.x = -Math.PI / 2;
    selectionRing.visible = false;
    scene.add(selectionRing);

    // ======================================================== 3D METRO ROUTE HIGHLIGHTER
    const routeGroup = new THREE.Group();
    scene.add(routeGroup);

    // ======================================================== OTHER TRANSIT
    const transitGroup = new THREE.Group();
    scene.add(transitGroup);
    const transitSystemGroups = {};
    const cabins = [];
    TRANSIT_LINES.forEach((tl) => {
      const sys = TRANSIT_SYSTEMS[tl.system];
      if (!transitSystemGroups[tl.system]) {
        transitSystemGroups[tl.system] = new THREE.Group();
        transitGroup.add(transitSystemGroups[tl.system]);
      }
      const g = new THREE.Group();
      transitSystemGroups[tl.system].add(g);
      const pts = tl.stations.map(([, la, lo]) => toV(la, lo, tl.height));
      const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.1);
      const isCable = tl.system === 'cablebus';
      g.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(curve, pts.length * 10, isCable ? 0.05 : 0.14, 6, false),
          new THREE.MeshStandardMaterial({ color: sys.color, emissive: sys.color, emissiveIntensity: 0.7, roughness: 0.3 })
        )
      );
      if (tl.height > 1) {
        const pyl = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.5, metalness: 0.6 });
        const n = Math.floor(curve.getLength() / (isCable ? 1.8 : 1.2));
        for (let i = 0; i <= n; i++) {
          const p = curve.getPointAt(i / n);
          const py = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.1, p.y, 6), pyl);
          py.position.set(p.x, p.y / 2, p.z);
          g.add(py);
        }
      }
      tl.stations.forEach(([name, la, lo]) => {
        const v = toV(la, lo, tl.height);
        const st = new THREE.Mesh(
          new THREE.BoxGeometry(0.5, 0.28, 0.5),
          new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: sys.color, emissiveIntensity: 0.5 })
        );
        st.position.copy(v);
        st.userData.marker = {
          markerType: 'transit',
          name,
          system: sys.name,
          systemShort: sys.short,
          systemColor: sys.color,
          lineName: tl.name,
          route: tl.route,
          description: sys.desc,
          lat: la,
          lon: lo,
          x: v.x,
          z: v.z,
          depthY: tl.height,
          icon: isCable ? '🚡' : tl.system === 'metrobus' ? '🚌' : tl.system === 'trolebus' ? '🚎' : '🚆',
        };
        g.add(st);
        interactables.push(st);
      });
      const vehGeo = isCable ? new THREE.BoxGeometry(0.3, 0.32, 0.3) : new THREE.BoxGeometry(0.3, 0.26, 0.9);
      const vehMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: sys.color, emissiveIntensity: 1.2 });
      const count = isCable ? 10 : 4;
      for (let i = 0; i < count; i++) {
        const v = new THREE.Mesh(vehGeo, vehMat);
        g.add(v);
        cabins.push({ mesh: v, curve, t: i / count, dir: 1, speed: isCable ? 0.025 : 0.035, cable: isCable, system: tl.system });
      }
    });

    // ======================================================== XOCHIMILCO CANALS & CDMX WATER BODIES
    const xochimilcoGroup = new THREE.Group();
    scene.add(xochimilcoGroup);

    // Dynamic Southern Lake (Xochimilco–Chalco) that shrinks across historical eras (1325 -> 2026)
    const xochCenter = geoToWorld(19.268, -99.075);
    const xochLakeMat = new THREE.MeshBasicMaterial({
      color: '#0ea5e9',
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const xochLakeMesh = new THREE.Mesh(new THREE.CircleGeometry(4.8, 32), xochLakeMat);
    xochLakeMesh.rotation.x = -Math.PI / 2;
    xochLakeMesh.position.set(xochCenter.x, 0.14, xochCenter.z);
    xochimilcoGroup.add(xochLakeMesh);

    const canalMat = new THREE.MeshStandardMaterial({ color: '#22d3ee', emissive: '#0891b2', emissiveIntensity: 0.9, roughness: 0.15 });
    XOCHIMILCO_CANALS.forEach((cn) => {
      const pts = cn.points.map(([la, lo]) => toV(la, lo, 0.18));
      const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 44, 0.15, 6, false), canalMat);
      tube.userData.marker = {
        markerType: 'nature',
        kind: 'canal',
        name: cn.name,
        subtitle: 'Canal de Xochimilco',
        description: cn.desc,
        icon: '🛶',
        lat: cn.points[0][0],
        lon: cn.points[0][1],
        x: pts[0].x,
        z: pts[0].z,
        depthY: 0.2,
      };
      xochimilcoGroup.add(tube);
      interactables.push(tube);
    });

    XOCHIMILCO_EMBARCADEROS.forEach((em) => {
      const { x, z } = geoToWorld(em.lat, em.lon);
      const pin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.55, 0.4, 12),
        new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 0.85 })
      );
      pin.position.set(x, 0.35, z);
      pin.userData.marker = { markerType: 'nature', kind: 'canal', name: em.name, subtitle: 'Xochimilco', description: em.desc, icon: em.icon, lat: em.lat, lon: em.lon, x, z, depthY: 0.35 };
      xochimilcoGroup.add(pin);
      interactables.push(pin);
    });

    CDMX_WATER_BODIES.forEach((wb) => {
      const { x, z } = geoToWorld(wb.lat, wb.lon);
      const disk = new THREE.Mesh(
        new THREE.CylinderGeometry(wb.r, wb.r, 0.14, 22),
        new THREE.MeshStandardMaterial({ color: '#3b82f6', emissive: '#1d4ed8', emissiveIntensity: 0.75, transparent: true, opacity: 0.85 })
      );
      disk.position.set(x, 0.15, z);
      disk.userData.marker = { markerType: 'nature', kind: 'lake', name: wb.name, subtitle: wb.kind, description: wb.desc, icon: wb.icon, lat: wb.lat, lon: wb.lon, x, z, depthY: 0.2 };
      xochimilcoGroup.add(disk);
      interactables.push(disk);
    });

    // ======================================================== 3D POPULATION DENSITY HEATMAP (1325 - 2500)
    const popGroup = new THREE.Group();
    scene.add(popGroup);
    const popPillars = POPULATION_NODES.map((nd) => {
      const { x, z } = geoToWorld(nd.lat, nd.lon);
      const mat = new THREE.MeshStandardMaterial({
        color: '#f43f5e',
        emissive: '#e11d48',
        emissiveIntensity: 0.7,
        transparent: true,
        opacity: 0.62,
      });
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.2, 1, 16), mat);
      cyl.position.set(x, 0.5, z);
      cyl.userData.marker = {
        markerType: 'population',
        name: `Densidad · ${nd.name}`,
        description: `Zona demográfica (${nd.region}). La altura y el color (azul → amarillo → naranja → rojo intenso) reflejan la concentración poblacional de esta zona en la época seleccionada.`,
        icon: '👥',
        lat: nd.lat,
        lon: nd.lon,
        x,
        z,
        depthY: 2.0,
      };
      popGroup.add(cyl);
      interactables.push(cyl);

      const lbl = makeLabelSprite(nd.name.split('/')[0].trim(), '#fda4af', 'rgba(15, 23, 42, 0.8)');
      lbl.scale.multiplyScalar(0.45);
      lbl.position.set(x, 3.2, z);
      popGroup.add(lbl);
      return { mesh: cyl, mat, lbl, region: nd.region };
    });

    // ======================================================== FUTURE PROJECTIONS (2050, 2100, 2200, 2500)
    const future2050Group = new THREE.Group();
    const future2100Group = new THREE.Group();
    const future2200Group = new THREE.Group();
    const future2500Group = new THREE.Group();
    scene.add(future2050Group, future2100Group, future2200Group, future2500Group);

    // 2050: Plan Maestro Metro Extensions + Mexico-Queretaro / AIFA Rail + Sponge Parks
    FUTURE_METRO_EXTENSIONS.forEach((ext) => {
      const pts = ext.points.map(([la, lo]) => toV(la, lo, -1.6));
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, 0.28, 8, false),
        new THREE.MeshStandardMaterial({ color: ext.color, emissive: ext.color, emissiveIntensity: 1.15 })
      );
      tube.userData.marker = { markerType: 'future', name: ext.name, year: '2050 · Plan Maestro', description: 'Ampliación proyectada del Plan Maestro del Metro CDMX.', icon: '🚇', lat: ext.points[0][0], lon: ext.points[0][1], x: pts[0].x, z: pts[0].z, depthY: -1.6 };
      future2050Group.add(tube);
      interactables.push(tube);
    });
    FUTURE_REGIONAL_RAIL.forEach((rr) => {
      const pts = rr.points.map(([la, lo]) => toV(la, lo, 1.8));
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 36, 0.22, 8, false),
        new THREE.MeshStandardMaterial({ color: rr.color, emissive: rr.color, emissiveIntensity: 1.2 })
      );
      tube.userData.marker = { markerType: 'future', name: rr.name, year: '2050', description: rr.desc, icon: '🚄', lat: rr.points[0][0], lon: rr.points[0][1], x: pts[0].x, z: pts[0].z, depthY: 1.8 };
      future2050Group.add(tube);
      interactables.push(tube);
    });
    SPONGE_PARKS_2050.forEach((sp) => {
      const { x, z } = geoToWorld(sp.lat, sp.lon);
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(sp.rx, sp.rx, 0.16, 28),
        new THREE.MeshStandardMaterial({ color: '#10b981', emissive: '#059669', emissiveIntensity: 0.65, transparent: true, opacity: 0.65 })
      );
      pad.scale.set(1, 1, sp.rz / sp.rx);
      pad.position.set(x, 0.18, z);
      pad.userData.marker = { markerType: 'future', name: sp.name, year: '2050 · Ciudad Esponja', description: sp.desc, icon: '🌿', lat: sp.lat, lon: sp.lon, x, z, depthY: 0.2 };
      future2050Group.add(pad);
      interactables.push(pad);
    });

    // 2100: Bioclimatic Vertical Forests on Stable Rock
    BIOCLIMATIC_TOWERS_2100.forEach((tw) => {
      const { x, z } = geoToWorld(tw.lat, tw.lon);
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.9, 1.3, tw.height, 8),
        new THREE.MeshStandardMaterial({ color: '#34d399', emissive: '#059669', emissiveIntensity: 0.75, metalness: 0.4, roughness: 0.2 })
      );
      mesh.position.set(x, tw.height / 2, z);
      mesh.userData.marker = { markerType: 'future', name: tw.name, year: '2100 · Adaptación', description: tw.desc, icon: '🏙️', lat: tw.lat, lon: tw.lon, x, z, depthY: tw.height / 2 };
      future2100Group.add(mesh);
      interactables.push(mesh);
    });

    // 2200: Amphibious Aerial Corridors over the Returned Lake
    AMPHIBIOUS_CORRIDORS_2200.forEach((ac) => {
      const pts = ac.points.map(([la, lo]) => toV(la, lo, 4.8));
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.2, 8, false),
        new THREE.MeshStandardMaterial({ color: ac.color, emissive: ac.color, emissiveIntensity: 1.4 })
      );
      tube.userData.marker = { markerType: 'future', name: ac.name, year: '2200 · Ciudad Anfibia', description: ac.desc, icon: '🛸', lat: ac.points[0][0], lon: ac.points[0][1], x: pts[0].x, z: pts[0].z, depthY: 4.8 };
      future2200Group.add(tube);
      interactables.push(tube);
    });

    // 2500: Bio-Arcologies & Floating Biotechnology Tenochtitlan Island
    ARCOLOGIES_2500.forEach((arc) => {
      const { x, z } = geoToWorld(arc.lat, arc.lon);
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(2.6, arc.height, 6),
        new THREE.MeshStandardMaterial({ color: '#2dd4bf', emissive: '#0d9488', emissiveIntensity: 0.9, transparent: true, opacity: 0.88 })
      );
      cone.position.set(x, arc.height / 2, z);
      cone.userData.marker = { markerType: 'future', name: arc.name, year: '2500 · Cuenca Renacida', description: arc.desc, icon: '✨', lat: arc.lat, lon: arc.lon, x, z, depthY: arc.height / 2 };
      future2500Group.add(cone);
      interactables.push(cone);
    });

    // ======================================================== MAJOR AVENUES
    const avenuesGroup = new THREE.Group();
    scene.add(avenuesGroup);
    MAJOR_AVENUES.forEach((av) => {
      const pts = av.points.map(([la, lo]) => toV(la, lo, 0.14));
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.16, 6, false),
        new THREE.MeshStandardMaterial({ color: av.color, emissive: av.color, emissiveIntensity: 0.55 })
      );
      tube.userData.marker = {
        markerType: 'avenue',
        name: av.name,
        length: av.length,
        description: av.desc,
        icon: '🛣️',
        lat: av.points[0][0],
        lon: av.points[0][1],
        x: pts[0].x,
        z: pts[0].z,
        depthY: 0.2,
      };
      avenuesGroup.add(tube);
      interactables.push(tube);
    });

    // ======================================================== FIBER OPTIC NETWORK (METROPOLITAN RINGS + PULSES)
    const fiberGroup = new THREE.Group();
    scene.add(fiberGroup);
    const fiberPulses = [];
    FIBER_OPTIC_NETWORK.rings.forEach((ring) => {
      const pts = ring.map(([la, lo]) => toV(la, lo, -0.45));
      const curve = new THREE.CatmullRomCurve3(pts);
      fiberGroup.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(curve, 90, 0.1, 6, false),
          new THREE.MeshStandardMaterial({ color: '#d946ef', emissive: '#c026d3', emissiveIntensity: 1.2 })
        )
      );
      for (let i = 0; i < 6; i++) {
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), new THREE.MeshBasicMaterial({ color: '#fdf4ff' }));
        fiberGroup.add(p);
        fiberPulses.push({ m: p, curve, t: i / 6 });
      }
    });
    FIBER_OPTIC_NETWORK.nodes.forEach((nd) => {
      const v = toV(nd.lat, nd.lon, -0.45);
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 0.75, 0.75),
        new THREE.MeshStandardMaterial({ color: '#e879f9', emissive: '#a21caf', emissiveIntensity: 0.9 })
      );
      box.position.copy(v);
      box.userData.marker = { markerType: 'fiber', name: nd.name, description: nd.desc, icon: '🌐', lat: nd.lat, lon: nd.lon, x: v.x, z: v.z, depthY: -0.4 };
      fiberGroup.add(box);
      interactables.push(box);
    });

    // ======================================================== CHURCHES & CATHEDRALS
    const churchesGroup = new THREE.Group();
    scene.add(churchesGroup);
    const churchEntries = [];
    CHURCHES_CATHEDRALS.forEach((ch) => {
      const { x, z } = geoToWorld(ch.lat, ch.lon);
      const spire = new THREE.Mesh(
        new THREE.ConeGeometry(0.45, 2.2, 6),
        new THREE.MeshStandardMaterial({ color: '#fef08a', emissive: '#ca8a04', emissiveIntensity: 0.65 })
      );
      spire.position.set(x, 1.1, z);
      const yr = parseInt(ch.year, 10) || 1600;
      spire.userData.marker = { markerType: 'church', name: ch.name, year: ch.year, description: ch.desc, icon: '⛪', lat: ch.lat, lon: ch.lon, x, z, depthY: 1.1 };
      churchesGroup.add(spire);
      churchEntries.push({ mesh: spire, yearBuilt: yr });
      interactables.push(spire);
    });

    // ======================================================== CEMETERIES (PANTEONES)
    const cemeteriesGroup = new THREE.Group();
    scene.add(cemeteriesGroup);
    const cemeteryEntries = [];
    CEMETERIES_DATA.forEach((cem) => {
      const { x, z } = geoToWorld(cem.lat, cem.lon);
      const stone = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 1.35, 0.32),
        new THREE.MeshStandardMaterial({ color: '#c4b5fd', emissive: '#7c3aed', emissiveIntensity: 0.55 })
      );
      stone.position.set(x, 0.68, z);
      const yr = parseInt(cem.year, 10) || 1850;
      stone.userData.marker = { markerType: 'cemetery', name: cem.name, year: cem.year, description: cem.desc, icon: '🪦', lat: cem.lat, lon: cem.lon, x, z, depthY: 0.7 };
      cemeteriesGroup.add(stone);
      cemeteryEntries.push({ mesh: stone, yearBuilt: yr });
      interactables.push(stone);
    });

    // ======================================================== COLONIAS / DEMARCACIONES
    const coloniasGroup = new THREE.Group();
    scene.add(coloniasGroup);
    COLONIAS_DATA.forEach((colItem) => {
      const { x, z } = geoToWorld(colItem.lat, colItem.lon);
      const lbl = makeLabelSprite(colItem.name, '#e2e8f0', 'rgba(15, 23, 42, 0.78)');
      lbl.scale.multiplyScalar(0.5);
      lbl.position.set(x, 2.4, z);
      coloniasGroup.add(lbl);
    });

    // ======================================================== PIPED RIVERS
    const pipedGroup = new THREE.Group();
    scene.add(pipedGroup);
    const pipedMat = new THREE.MeshStandardMaterial({ color: '#60a5fa', emissive: '#2563eb', emissiveIntensity: 0.8, transparent: true, opacity: 0.85 });
    [...PIPED_RIVERS, ...EXTRA_RIVERS].forEach((r) => {
      const pts = r.points.map((p) => (Array.isArray(p) ? toV(p[0], p[1], -1.0) : toV(p.lat, p.lon, -1.0)));
      const lat0 = Array.isArray(r.points[0]) ? r.points[0][0] : r.points[0].lat;
      const lon0 = Array.isArray(r.points[0]) ? r.points[0][1] : r.points[0].lon;
      const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.2, 8, false), pipedMat);
      m.userData.marker = {
        markerType: 'nature',
        kind: 'piped',
        name: r.name,
        subtitle: 'Río entubado',
        description: 'Río entubado en el siglo XX que corre hoy bajo la avenida.',
        lat: lat0,
        lon: lon0,
        x: pts[0].x,
        z: pts[0].z,
        depthY: -1,
        icon: '〰️',
      };
      pipedGroup.add(m);
      interactables.push(m);
    });

    // ======================================================== METRO (195 STATIONS)
    const metroGroup = new THREE.Group();
    scene.add(metroGroup);
    const lineGroups = new Map();
    const lineSims = [];
    const stations = buildStationIndex();

    METRO_LINES.forEach((line) => {
      const g = new THREE.Group();
      metroGroup.add(g);
      const pts = line.stations.map((s) => toV(s.lat, s.lon, LEVEL_DEPTHS[s.level]));
      const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
      const segs = line.stations.length * 10;
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, segs, 0.34, 10, false), new THREE.MeshStandardMaterial({ color: line.color, transparent: true, opacity: 0.26, depthWrite: false })));
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, segs, 0.14, 8, false), new THREE.MeshStandardMaterial({ color: line.color, emissive: line.color, emissiveIntensity: 1.1 })));

      const n = pts.length;
      const segTimes = [];
      for (let i = 0; i < n - 1; i++) {
        segTimes.push(((pts[i].distanceTo(pts[i + 1]) * KM_PER_UNIT) / AVG_SPEED_KMH) * 3600);
      }
      const oneWay = segTimes.reduce((a, b) => a + b, 0) + DWELL_SEC * (n - 1);
      const cycle = oneWay * 2 + 120;
      const headway = (LINE_HEADWAYS_MIN[line.id] || 4) * 60;
      const trainCount = Math.max(2, Math.round(cycle / headway));
      const inst = new THREE.InstancedMesh(
        new THREE.BoxGeometry(0.34, 0.3, 1.45),
        new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: line.color, emissiveIntensity: 1.5, roughness: 0.2 })
        , trainCount
      );
      g.add(inst);
      interactables.push(inst);
      lineSims.push({ line, curve, n, segTimes, oneWay, cycle, headway, trainCount, inst, info: new Array(trainCount) });
      lineGroups.set(line.id, g);
    });

    const stationMeshes = [];
    const gSingle = new THREE.CylinderGeometry(0.38, 0.38, 0.28, 16);
    const gTransfer = new THREE.CylinderGeometry(0.6, 0.6, 0.38, 22);
    stations.forEach((st) => {
      const tr = st.lines.length > 1;
      const y = LEVEL_DEPTHS[st.primaryLevel];
      const m = new THREE.Mesh(
        tr ? gTransfer : gSingle,
        new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: tr ? '#ffffff' : st.lines[0].color, emissiveIntensity: 0.55 })
      );
      m.position.set(st.x, y, st.z);
      m.userData.marker = { ...st, depthY: y };
      if (tr) {
        st.lines.forEach((l, i) => {
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.7 + i * 0.13, 0.05, 6, 24), new THREE.MeshBasicMaterial({ color: l.color }));
          ring.rotation.x = Math.PI / 2;
          m.add(ring);
        });
      }
      metroGroup.add(m);
      stationMeshes.push(m);
      interactables.push(m);
    });

    // ======================================================== DEEP DRAINAGE
    const deepGroup = new THREE.Group();
    scene.add(deepGroup);
    const pulses = [];
    DRAINAGE_TUNNELS.forEach((t) => {
      const pts = t.points.map((p) => toV(p.lat, p.lon, p.y));
      const curve = new THREE.CatmullRomCurve3(pts);
      deepGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 56, 0.6, 12, false), new THREE.MeshStandardMaterial({ color: t.color, transparent: true, opacity: 0.32, depthWrite: false })));
      deepGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 56, 0.25, 8, false), new THREE.MeshStandardMaterial({ color: t.color, emissive: t.color, emissiveIntensity: 1.0 })));
      for (let i = 0; i < 6; i++) {
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), new THREE.MeshBasicMaterial({ color: '#e0faff' }));
        deepGroup.add(m);
        pulses.push({ m, curve, t: i / 6 });
      }
    });
    DRAINAGE_SHAFTS.forEach((s) => {
      const { x, z } = geoToWorld(s.lat, s.lon);
      const node = new THREE.Mesh(
        new THREE.CylinderGeometry(0.85, 0.85, 0.6, 18),
        new THREE.MeshStandardMaterial({ color: '#0e7490', emissive: '#22d3ee', emissiveIntensity: 0.8 })
      );
      node.position.set(x, s.depthY, z);
      node.userData.marker = { ...s, x, z };
      deepGroup.add(node);
      interactables.push(node);
      const tube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.2, Math.abs(s.depthY), 10),
        new THREE.MeshBasicMaterial({ color: '#22d3ee', transparent: true, opacity: 0.35 })
      );
      tube.position.set(x, s.depthY / 2, z);
      deepGroup.add(tube);
    });

    // ======================================================== ARCHAEOLOGY (INAH)
    const archGroup = new THREE.Group();
    scene.add(archGroup);
    const archMarkers = [];
    ARCHAEOLOGY_FINDINGS.forEach((a) => {
      const { x, z } = geoToWorld(a.lat, a.lon);
      const m = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.75, 0),
        new THREE.MeshStandardMaterial({ color: a.color, emissive: a.color, emissiveIntensity: 1.0, metalness: 0.5, roughness: 0.2 })
      );
      m.position.set(x, a.depthY, z);
      m.userData.marker = { ...a, x, z };
      archGroup.add(m);
      interactables.push(m);
      const halo = new THREE.Mesh(
        new THREE.RingGeometry(0.9, 1.08, 28),
        new THREE.MeshBasicMaterial({ color: a.color, transparent: true, opacity: 0.6, side: THREE.DoubleSide })
      );
      halo.rotation.x = -Math.PI / 2;
      halo.position.set(x, a.depthY - 0.6, z);
      archGroup.add(halo);
      archMarkers.push({ m, halo, y: a.depthY, ph: x * 0.3 + z * 0.2 });
    });

    // ======================================================== RAYCASTING
    const ray = new THREE.Raycaster();
    const ptr = new THREE.Vector2();
    let hovered = null;
    let downAt = { x: 0, y: 0 };
    const isShown = (o) => {
      let n = o;
      while (n) {
        if (!n.visible) return false;
        n = n.parent;
      }
      return true;
    };
    const pick = (e) => {
      const r = renderer.domElement.getBoundingClientRect();
      ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ptr, cam);
      const hits = ray.intersectObjects(interactables.filter(isShown), false);
      if (hits.length) {
        const h = hits[0];
        if (h.object.isInstancedMesh) {
          if (h.object === ecobiciInst) {
            const info = ecobiciInfo[h.instanceId];
            return info ? { obj: null, marker: info } : null;
          }
          const sim = lineSims.find((s) => s.inst === h.object);
          const info = sim?.info[h.instanceId];
          return info ? { obj: null, marker: info } : null;
        }
        return { obj: h.object, marker: h.object.userData.marker };
      }
      const nh = ray.intersectObjects(natureHits.filter(isShown), false);
      if (nh.length) return { obj: null, marker: nh[0].object.userData.marker };
      return null;
    };
    let lastMoveTime = 0;
    let hoveredOrigEmissive = null;
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const groundHit = new THREE.Vector3();
    const onMove = (e) => {
      const now = performance.now();
      if (now - lastMoveTime < 40) return;
      lastMoveTime = now;
      const p = pick(e);
      if (ray.ray.intersectPlane(groundPlane, groundHit) && Math.abs(groundHit.x) < SLAB / 2 && Math.abs(groundHit.z) < SLAB / 2) {
        cursorReticle.visible = true;
        cursorReticle.position.set(groundHit.x, 0.1, groundHit.z);
      } else {
        cursorReticle.visible = false;
      }
      if (hovered && hovered !== p?.obj) {
        if (hovered.material && hoveredOrigEmissive != null && 'emissiveIntensity' in hovered.material) {
          hovered.material.emissiveIntensity = hoveredOrigEmissive;
        }
        hovered = null;
        hoveredOrigEmissive = null;
      }
      if (p) {
        if (p.obj && p.obj !== hovered) {
          hovered = p.obj;
          if (hovered.material && 'emissiveIntensity' in hovered.material) {
            hoveredOrigEmissive = hovered.material.emissiveIntensity;
            hovered.material.emissiveIntensity = Math.min(2.2, hoveredOrigEmissive + 0.65);
          }
        }
        renderer.domElement.style.cursor = 'pointer';
        stateRef.current.onHoverMarker?.({ marker: p.marker, x: e.clientX, y: e.clientY });
      } else {
        renderer.domElement.style.cursor = 'grab';
        stateRef.current.onHoverMarker?.(null);
      }
    };
    const onDown = (e) => (downAt = { x: e.clientX, y: e.clientY });
    const onUp = (e) => {
      if (Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 6) return;
      const p = pick(e);
      if (p) stateRef.current.onSelectMarker?.(p.marker);
    };
    const onDblClick = (e) => {
      const p = pick(e);
      if (p?.marker) {
        apiRef.current?.fly(p.marker);
        stateRef.current.onSelectMarker?.(p.marker);
        return;
      }
      // Fly to clicked point on ground plane
      const r = renderer.domElement.getBoundingClientRect();
      ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ptr, cam);
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      const hitPt = new THREE.Vector3();
      if (ray.ray.intersectPlane(plane, hitPt)) {
        flyGoal = hitPt;
        if (cam.isOrthographicCamera) presetAnim = { zoom: Math.min(4.5, cam.zoom * 1.4) };
      }
    };

    const keysDown = new Set();
    const onKeyDown = (e) => {
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'SELECT') return;
      keysDown.add(e.key.toLowerCase());
      if (e.key === '+' || e.key === '=') apiRef.current?.zoomBy(1.2);
      if (e.key === '-' || e.key === '_') apiRef.current?.zoomBy(0.84);
    };
    const onKeyUp = (e) => keysDown.delete(e.key.toLowerCase());

    renderer.domElement.addEventListener('pointermove', onMove);
    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('dblclick', onDblClick);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    // ======================================================== CAMERA & ECOBICI API
    const presets = {
      north: { pos: [0, 72, 74], tgt: [0, -1, 0], zoom: 1.0 },
      isometric: { pos: [68, 62, 68], tgt: [0, -2, 0], zoom: 1.0 },
      underground: { pos: [56, 8, 60], tgt: [0, -4, 0], zoom: 1.2 },
      centro: { pos: [20, 22, 22], tgt: [-2, -1, -7], zoom: 2.4 },
      top: { pos: [0, 120, 0.01], tgt: [0, 0, 0], zoom: 0.95 },
    };

    apiRef.current = {
      setTime(t) { simTime = t; },
      setMode(mode) {
        const prev = cam;
        cam = mode === 'persp' ? persp : ortho;
        cam.position.copy(prev.position);
        controls.object = cam;
        renderPass.camera = cam;
        controls.update();
      },
      zoomBy(factor) {
        if (cam.isOrthographicCamera) {
          cam.zoom = Math.max(0.4, Math.min(6, cam.zoom * factor));
          cam.updateProjectionMatrix();
        } else {
          const dir = cam.position.clone().sub(controls.target);
          dir.multiplyScalar(1 / factor);
          if (dir.length() >= 10 && dir.length() <= 240) {
            cam.position.copy(controls.target).add(dir);
          }
        }
        controls.update();
      },
      preset(name) {
        const p = presets[name];
        if (!p) return;
        flyGoal = null;
        presetAnim = { pos: new THREE.Vector3(...p.pos), tgt: new THREE.Vector3(...p.tgt), zoom: p.zoom };
      },
      fly(m) {
        flyGoal = new THREE.Vector3(m.x, m.depthY ?? -1.5, m.z);
        if (cam.isOrthographicCamera && cam.zoom < 2.2) presetAnim = { zoom: 2.4 };
      },
      updateRoute(routeStations) {
        while (routeGroup.children.length) routeGroup.remove(routeGroup.children[0]);
        if (!routeStations || routeStations.length < 2) return;
        const pts = routeStations.map((st) => toV(st.lat, st.lon, (LEVEL_DEPTHS[st.primaryLevel] ?? -2.2) + 0.55));
        const curve = new THREE.CatmullRomCurve3(pts);
        const tube = new THREE.Mesh(
          new THREE.TubeGeometry(curve, pts.length * 10, 0.42, 10, false),
          new THREE.MeshBasicMaterial({ color: '#ffffff' })
        );
        routeGroup.add(tube);
      },
      updateEcobici(list) {
        if (ecobiciInst) {
          ecobiciGroup.remove(ecobiciInst);
          const idx = interactables.indexOf(ecobiciInst);
          if (idx !== -1) interactables.splice(idx, 1);
          ecobiciInst.geometry.dispose();
          ecobiciInst.material.dispose();
          ecobiciInst = null;
          ecobiciInfo = [];
        }
        if (!list || !list.length) return;
        const geo = new THREE.CylinderGeometry(0.24, 0.24, 0.45, 8);
        const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#10b981', emissiveIntensity: 0.45 });
        ecobiciInst = new THREE.InstancedMesh(geo, mat, list.length);
        const d = new THREE.Object3D();
        const c = new THREE.Color();
        ecobiciInfo = list.map((st, i) => {
          const { x, z } = geoToWorld(st.lat, st.lon);
          d.position.set(x, 0.28, z);
          d.scale.set(1, 1, 1);
          d.rotation.set(0, 0, 0);
          d.updateMatrix();
          ecobiciInst.setMatrixAt(i, d.matrix);
          c.set(st.bikes > 4 ? '#10b981' : st.bikes > 0 ? '#f59e0b' : '#ef4444');
          ecobiciInst.setColorAt(i, c);
          return {
            markerType: 'ecobici',
            name: st.name,
            bikes: st.bikes,
            docks: st.docks,
            lat: st.lat,
            lon: st.lon,
            x,
            z,
            depthY: 0.3,
            icon: '🚲',
          };
        });
        ecobiciInst.instanceMatrix.needsUpdate = true;
        if (ecobiciInst.instanceColor) ecobiciInst.instanceColor.needsUpdate = true;
        ecobiciGroup.add(ecobiciInst);
        interactables.push(ecobiciInst);
      },
    };

    const onResize = () => {
      const w = container.clientWidth, h = container.clientHeight, a = w / h;
      Object.assign(ortho, { left: (-frustum * a) / 2, right: (frustum * a) / 2, top: frustum / 2, bottom: -frustum / 2 });
      ortho.updateProjectionMatrix();
      persp.aspect = a;
      persp.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // ======================================================== ANIMATION
    const clock = new THREE.Clock();
    let simTime = 8 * 3600;
    let tickAcc = 0;
    let raf = 0;
    let lastCityOp = -1;
    const lineOpened = Object.fromEntries(METRO_LINES.map((l) => [l.id, Number(l.opened) || 1969]));
    const tmpV = new THREE.Vector3();
    const tmpT = new THREE.Vector3();

    const placeTrain = (sim, k, t) => {
      let tt = (t + k * sim.headway) % sim.cycle;
      let dir = 1;
      if (tt > sim.oneWay + 60) { tt -= sim.oneWay + 60; dir = -1; }
      tt = Math.min(tt, sim.oneWay);
      const n = sim.n;
      let acc = 0;
      for (let i = 0; i < n - 1; i++) {
        const seg = dir === 1 ? i : n - 2 - i;
        const st = sim.segTimes[seg];
        if (tt < acc + DWELL_SEC) {
          const at = dir === 1 ? i : n - 1 - i;
          return { u: at / (n - 1), dir, next: at, stopped: true };
        }
        acc += DWELL_SEC;
        if (tt < acc + st) {
          const f = (tt - acc) / st;
          const e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
          const a = dir === 1 ? i : n - 1 - i;
          return { u: (a + dir * e) / (n - 1), dir, next: a + dir, stopped: false };
        }
        acc += st;
      }
      return { u: dir === 1 ? 1 : 0, dir, next: dir === 1 ? n - 1 : 0, stopped: true };
    };

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const el = clock.elapsedTime;
      const S = stateRef.current;

      // Visibility (only update cityMats when opacity changes!)
      const op = S.cityOpacity / 100;
      if (op !== lastCityOp) {
        lastCityOp = op;
        cityMats.forEach(({ m, base }) => {
          m.opacity = base * op;
          m.depthWrite = op > 0.85;
        });
      }
      const era = HISTORICAL_ERAS[S.eraIndex] || HISTORICAL_ERAS[7];
      const isHistoricalMode = !!S.showHistory && era.year < 2026;
      const isFutureMode = !!S.showHistory && era.year > 2026;
      const yr = S.showHistory ? era.year : 2026;

      future2050Group.visible = !!S.showFuture && isFutureMode && yr >= 2050;
      future2100Group.visible = !!S.showFuture && isFutureMode && yr >= 2100;
      future2200Group.visible = !!S.showFuture && isFutureMode && yr >= 2200;
      future2500Group.visible = !!S.showFuture && isFutureMode && yr >= 2500;

      // Dynamic 3D Population Density Heatmap synced to selected era!
      popGroup.visible = !!S.showPopulation;
      if (popGroup.visible) {
        const pop = ERA_POPULATION[yr] || ERA_POPULATION[2026];
        popPillars.forEach(({ mesh, mat, region }) => {
          const w =
            region === 'center' ? pop.centerWeight
              : region === 'east' ? pop.eastWeight
                : region === 'west' ? pop.westWeight
                  : region === 'north' ? pop.northWeight
                    : pop.southWeight;
          const h = Math.max(0.25, w * 3.6);
          mesh.scale.y += (h - mesh.scale.y) * 0.1;
          mesh.position.y = mesh.scale.y / 2 + 0.12;
          const colHex = w > 1.8 ? '#e11d48' : w > 1.0 ? '#f97316' : w > 0.45 ? '#eab308' : '#38bdf8';
          mat.color.set(colHex);
          mat.emissive.set(colHex);
        });
      }

      // Strict chronological filtering: only show elements that existed in `yr`!
      cityBase.visible = S.showCity && op > 0.02;
      buildingsGroup.visible = S.showBuildings && op > 0.02 && !isHistoricalMode;
      monumentsGroup.visible = S.showMonuments;
      monumentEntries.forEach(({ mesh, yearBuilt }) => {
        mesh.visible = !isHistoricalMode || yr >= yearBuilt;
      });
      natureGroup.visible = S.showNature;
      topoGroup.visible = S.showTopography;
      topoGroup.scale.y = S.topoExaggeration || 1.5;
      xitleGroup.visible = !!S.showXitle;
      subsidenceGroup.visible = !!S.showSubsidence && yr >= 1950;
      cultureGroup.visible = !!S.showCulture && yr >= 1950;
      cdmxBorderGroup.visible = !!S.showCdmxBorder;
      alcaldiasGroup.visible = !!S.showAlcaldias;
      senoriosGroup.visible = !!S.showSenorios;
      avenuesGroup.visible = !!S.showAvenues && yr >= 1950;
      fiberGroup.visible = !!S.showFiber && yr >= 2000;
      churchesGroup.visible = !!S.showChurches && yr >= 1522;
      churchEntries.forEach(({ mesh, yearBuilt }) => {
        mesh.visible = !isHistoricalMode || yr >= yearBuilt;
      });
      cemeteriesGroup.visible = !!S.showCemeteries && yr >= 1832;
      cemeteryEntries.forEach(({ mesh, yearBuilt }) => {
        mesh.visible = !isHistoricalMode || yr >= yearBuilt;
      });
      coloniasGroup.visible = !!S.showColonias && yr >= 1950;
      terminalsGroup.visible = !!S.showTerminals && yr >= 1950;
      xochimilcoGroup.visible = !!S.showXochimilco;
      const xScale = XOCHIMILCO_ERA_SCALES[era.year] || XOCHIMILCO_ERA_SCALES[2026];
      xochLakeMesh.scale.set(xScale.scale * 1.35, xScale.scale, 1);
      xochLakeMat.opacity = xScale.opacity;

      // Pulsing 3D selection ring
      if (S.selectedMarker && S.selectedMarker.x != null) {
        selectionRing.visible = true;
        selectionRing.position.set(S.selectedMarker.x, (S.selectedMarker.depthY ?? 0.3) + 0.15, S.selectedMarker.z);
        const pulse = 1 + Math.sin(el * 5) * 0.22;
        selectionRing.scale.set(pulse, pulse, 1);
      } else {
        selectionRing.visible = false;
      }

      // WASD / Arrow keys pan & Q/E rotate
      const panSpd = 42 * dt;
      if (keysDown.has('w') || keysDown.has('arrowup')) { controls.target.z -= panSpd; cam.position.z -= panSpd; }
      if (keysDown.has('s') || keysDown.has('arrowdown')) { controls.target.z += panSpd; cam.position.z += panSpd; }
      if (keysDown.has('a') || keysDown.has('arrowleft')) { controls.target.x -= panSpd; cam.position.x -= panSpd; }
      if (keysDown.has('d') || keysDown.has('arrowright')) { controls.target.x += panSpd; cam.position.x += panSpd; }
      if (keysDown.has('q') || keysDown.has('e')) {
        const ang = (keysDown.has('q') ? 1 : -1) * 1.4 * dt;
        const off = cam.position.clone().sub(controls.target);
        off.applyAxisAngle(new THREE.Vector3(0, 1, 0), ang);
        cam.position.copy(controls.target).add(off);
      }

      // Day / Night Museum Mode
      const targetBg = S.lightMode ? '#dbe4f0' : '#070b14';
      if (scene.background.getHexString() !== targetBg.slice(1)) {
        scene.background.set(targetBg);
        scene.fog.color.set(targetBg);
      }
      Object.entries(transitSystemGroups).forEach(([sysKey, grp]) => {
        grp.visible = !!S.visibleSystems?.[sysKey] && yr >= 1980;
      });
      pipedGroup.visible = S.showLake && yr >= 1950;
      deepGroup.visible = S.showDrainage && yr >= 1975;
      archGroup.visible = S.showArchaeology && yr >= 1967;
      bikeGroup.visible = S.showBikes && yr >= 2000;
      antennaGroup.visible = S.showAntennas && yr >= 1950;
      seismicGroup.visible = S.showSeismic;
      powerGroup.visible = S.showPower && yr >= 1950;
      ecobiciGroup.visible = S.showEcobici && yr >= 2010;

      // Historical Era Onion & Era City Replacement
      historyGroup.visible = !!S.showHistory;
      histLakeMesh.visible = S.showHistory && era.lakeOpacity > 0.01;
      histLakeMat.opacity = era.lakeOpacity;
      histLakeMesh.scale.set(era.lakeScale, era.lakeScale, 1);
      calzadasGroup.visible = S.showHistory && !!era.showCalzadas;
      Object.entries(eraCityGroups).forEach(([yKey, grp]) => {
        const mappedYr = era.year === 1970 || era.year === 1985 ? 1950 : era.year;
        grp.visible = isHistoricalMode && S.showBuildings && Number(yKey) === mappedYr;
      });

      // Metro lines: chronological by opening year (1969 -> 2012), OR Ghost Metro overlay!
      const showGhost = isHistoricalMode && !!S.ghostMetro;
      metroGroup.visible = !!S.showMetro && (yr >= 1969 || showGhost);
      lineGroups.forEach((g, id) => {
        g.visible = !!S.visibleLines[id] && (showGhost || yr >= lineOpened[id]);
      });
      stationMeshes.forEach((m) => {
        m.visible = m.userData.marker.lines.some((l) => S.visibleLines[l.id] && (showGhost || yr >= Number(l.opened)));
      });

      // Trains
      simTime = (simTime + dt * S.timeScale) % 86400;
      const inService = simTime >= 5 * 3600 || simTime < 60;
      let active = 0;
      lineSims.forEach((sim) => {
        const show = S.showTrains && S.visibleLines[sim.line.id] && inService;
        sim.inst.visible = show;
        if (!show) return;
        for (let k = 0; k < sim.trainCount; k++) {
          const p = placeTrain(sim, k, simTime);
          sim.curve.getPoint(p.u, tmpV);
          sim.curve.getTangent(Math.min(0.999, Math.max(0.001, p.u)), tmpT);
          if (p.dir < 0) tmpT.negate();
          dummy.position.copy(tmpV);
          dummy.scale.set(1, 1, 1);
          dummy.lookAt(tmpV.x + tmpT.x, tmpV.y + tmpT.y, tmpV.z + tmpT.z);
          dummy.updateMatrix();
          sim.inst.setMatrixAt(k, dummy.matrix);
          const sts = sim.line.stations;
          sim.info[k] = {
            markerType: 'train',
            name: `Tren ${sim.line.name} #${k + 1}`,
            lineName: sim.line.name,
            color: sim.line.color,
            direction: p.dir > 0 ? sts[sts.length - 1].name : sts[0].name,
            nextStation: sts[p.next]?.name,
            stopped: p.stopped,
            headway: sim.headway / 60,
            trainCount: sim.trainCount,
            x: tmpV.x,
            z: tmpV.z,
            depthY: tmpV.y,
            lat: 0,
            lon: 0,
          };
          active++;
        }
        sim.inst.instanceMatrix.needsUpdate = true;
      });

      // Other transit
      cabins.forEach((c) => {
        c.mesh.visible = !!S.visibleSystems?.[c.system];
        if (!c.mesh.visible) return;
        if (c.cable) {
          c.t = (c.t + dt * c.speed) % 1;
          c.curve.getPointAt(c.t, tmpV);
          c.mesh.position.set(tmpV.x, tmpV.y - 0.25, tmpV.z);
        } else {
          c.t += dt * c.speed * c.dir;
          if (c.t > 1) { c.t = 1; c.dir = -1; }
          if (c.t < 0) { c.t = 0; c.dir = 1; }
          c.curve.getPointAt(c.t, tmpV);
          c.curve.getTangentAt(c.t, tmpT);
          c.mesh.position.copy(tmpV).add(new THREE.Vector3(0, 0.15, 0));
          c.mesh.lookAt(tmpV.x + tmpT.x, tmpV.y + 0.15 + tmpT.y, tmpV.z + tmpT.z);
        }
      });

      // Blinking antenna beacons
      if (antennaGroup.visible) {
        beacons.forEach((b) => {
          b.mesh.visible = Math.sin(el * 4.5 + b.phase) > 0;
        });
      }

      // Water flow, fiber pulses & archaeology
      if (deepGroup.visible) pulses.forEach((p) => { p.t = (p.t + dt * 0.06) % 1; p.curve.getPointAt(p.t, p.m.position); });
      if (fiberGroup.visible) fiberPulses.forEach((p) => { p.t = (p.t + dt * 0.12) % 1; p.curve.getPointAt(p.t, p.m.position); });
      if (archGroup.visible) archMarkers.forEach((a) => {
        a.m.rotation.y = el * 1.2 + a.ph;
        a.m.position.y = a.y + Math.sin(el * 2 + a.ph) * 0.18;
        const sc = 1 + ((el * 0.8 + a.ph) % 1) * 0.8;
        a.halo.scale.set(sc, sc, sc);
        a.halo.material.opacity = 0.7 * (1 - ((el * 0.8 + a.ph) % 1));
      });

      // Camera animation
      if (presetAnim) {
        let done = true;
        if (presetAnim.pos) {
          cam.position.lerp(presetAnim.pos, 0.08);
          controls.target.lerp(presetAnim.tgt, 0.08);
          if (cam.position.distanceTo(presetAnim.pos) > 0.3) done = false;
        }
        if (cam.isOrthographicCamera && presetAnim.zoom) {
          cam.zoom += (presetAnim.zoom - cam.zoom) * 0.08;
          cam.updateProjectionMatrix();
          if (Math.abs(cam.zoom - presetAnim.zoom) > 0.01) done = false;
        }
        if (done) presetAnim = null;
      }
      if (flyGoal) {
        const delta = flyGoal.clone().sub(controls.target).multiplyScalar(0.08);
        controls.target.add(delta);
        cam.position.add(delta);
        if (delta.length() < 0.01) flyGoal = null;
      }

      // Emit compass azimuth & sim tick
      tickAcc += dt;
      if (tickAcc > 0.12) {
        tickAcc = 0;
        const az = Math.atan2(cam.position.x - controls.target.x, cam.position.z - controls.target.z);
        S.onCompassAngle?.((az * 180) / Math.PI);
        S.onSimTick?.({ time: simTime, trains: active, inService });
      }

      bloom.strength = S.glow / 100;
      controls.update();
      composer.render();
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointermove', onMove);
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointerup', onUp);
      renderer.domElement.removeEventListener('dblclick', onDblClick);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      controls.dispose();
      composer.dispose();
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  useEffect(() => apiRef.current?.setMode(props.cameraMode), [props.cameraMode]);
  useEffect(() => { if (props.simJump) apiRef.current?.setTime(props.simJump.t); }, [props.simJump]);
  useEffect(() => { if (props.cameraPreset?.name) apiRef.current?.preset(props.cameraPreset.name); }, [props.cameraPreset]);
  useEffect(() => { if (props.focusMarker?.marker) apiRef.current?.fly(props.focusMarker.marker); }, [props.focusMarker]);
  useEffect(() => { apiRef.current?.updateEcobici(props.ecobiciStations); }, [props.ecobiciStations]);
  useEffect(() => { apiRef.current?.updateRoute(props.activeRoute); }, [props.activeRoute]);

  useEffect(() => { if (props.zoomTrigger?.factor) apiRef.current?.zoomBy(props.zoomTrigger.factor); }, [props.zoomTrigger]);

  return <div ref={mountRef} style={{ position: 'absolute', inset: 0, touchAction: 'none' }} />;
}
