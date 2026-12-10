import React, { useState } from 'react';
import metroIconMap from '../data/metroIconMap.json';

export const SYSTEM_LOGO_URLS = {
  metro: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mexico_City_metro.svg',
  metrobus: 'https://commons.wikimedia.org/wiki/Special:FilePath/Logo_del_Metrob%C3%BAs.svg',
  cablebus: 'https://commons.wikimedia.org/wiki/Special:FilePath/Logo_del_Cableb%C3%BAs.svg',
  trolebus: 'https://commons.wikimedia.org/wiki/Special:FilePath/Logo_de_los_Servicio_de_Transportes_El%C3%A9ctricos_de_la_Ciudad_de_M%C3%A9xico.svg',
  tren_ligero: 'https://commons.wikimedia.org/wiki/Special:FilePath/Logo_de_los_Servicio_de_Transportes_El%C3%A9ctricos_de_la_Ciudad_de_M%C3%A9xico.svg',
  suburbano: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tren_Suburbano_del_Valle_de_M%C3%A9xico_logo.svg',
};

function normalizeKey(str) {
  return (str || '')
    .split('/')[0]
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

export function getStationIconClass(marker) {
  if (!marker?.name) return null;
  const key = normalizeKey(marker.name);
  if (marker.markerType === 'transit' && (marker.system || '').toLowerCase().includes('suburbano')) {
    return metroIconMap[`suburbano${key}`] || null;
  }
  if (marker.markerType === 'station') {
    if (metroIconMap[key]) return metroIconMap[key];
    // Partial match fallback (e.g. "Zócalo / Tenochtitlan" -> "zocalo", "Etiopía / Plaza..." -> "etiopia")
    const found = Object.keys(metroIconMap).find((k) => k === key || key.startsWith(k) || k.startsWith(key));
    return found ? metroIconMap[found] : null;
  }
  return null;
}

export function SystemLogo({ system, size = 24, fallbackText, color = '#38bdf8' }) {
  const [failed, setFailed] = useState(false);
  const src = SYSTEM_LOGO_URLS[system];

  if (!src || failed) {
    return (
      <span className="sys" style={{ background: color, width: size, height: size, fontSize: size * 0.42 }}>
        {fallbackText || 'M'}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={system}
      onError={() => setFailed(true)}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        background: '#ffffff',
        borderRadius: 6,
        padding: 2,
        flexShrink: 0,
      }}
    />
  );
}

export function OfficialStationBadge({ marker, size = 64 }) {
  const c = marker.lines?.[0]?.color || marker.systemColor || '#38bdf8';
  const iconClass = getStationIconClass(marker);

  return (
    <div
      className="picto"
      style={{
        width: size,
        height: size,
        '--c': c,
        background: iconClass ? c : '#ffffff',
        color: '#ffffff',
      }}
    >
      {!iconClass && <div className="picto-inner" />}
      {iconClass ? (
        <em
          className={iconClass}
          style={{
            fontStyle: 'normal',
            fontSize: size * 0.68,
            lineHeight: 1,
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        />
      ) : (
        <span className="em" style={{ fontSize: size * 0.46 }}>
          {marker.icon || '🚇'}
        </span>
      )}
      {marker.lines && (
        <span className="num">{marker.lines.map((l) => l.id).join('·')}</span>
      )}
    </div>
  );
}
