import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, Navigation } from 'lucide-react';
import { AUSTRALIA_STATES } from '../data/australiaGeoData';
import { StationPoint } from '../types/geography';

interface StationFieldMapProps {
  stationCode: string;
  stationTitle: string;
  sectorColor: string;
  subLocations: StationPoint[];
  activeSubIndex: number;
  visitedSubIndices: number[];
  onSelectSubLocation: (index: number) => void;
}

function projectSvg(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng - 110) / (158 - 110)) * 340 + 10;
  const y = ((-9 - lat) / (-9 - -45)) * 240 + 10;
  return { x, y };
}

export function haversineKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

export function StationFieldMap({
  stationCode,
  stationTitle,
  sectorColor,
  subLocations,
  activeSubIndex,
  visitedSubIndices,
  onSelectSubLocation,
}: StationFieldMapProps) {
  const mapElRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const tileErrRef = useRef<number>(0);

  const [mode, setMode] = useState<'leaflet' | 'vector'>('leaflet');

  const activePoint = subLocations[activeSubIndex] ?? subLocations[0];

  useEffect(() => {
    if (mode !== 'leaflet' || !mapElRef.current) return;

    if (!mapRef.current) {
      const map = L.map(mapElRef.current, {
        center: [activePoint.lat, activePoint.lng],
        zoom: 5,
        minZoom: 3,
        maxZoom: 12,
        zoomControl: true,
      });

      const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap',
      });
      tileErrRef.current = 0;
      osm.on('tileerror', () => {
        tileErrRef.current += 1;
        if (tileErrRef.current >= 4) {
          setMode('vector');
        }
      });
      osm.addTo(map);

      layerRef.current = L.layerGroup().addTo(map);
      mapRef.current = map;
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        layerRef.current = null;
      }
    };
  }, [mode]);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerRef.current;
    if (mode !== 'leaflet' || !map || !group) return;

    group.clearLayers();

    // State boundaries
    AUSTRALIA_STATES.forEach((st) => {
      L.polygon(st.polygon, {
        color: '#64748B',
        weight: 1,
        dashArray: '3 3',
        fillColor: '#F1F5F9',
        fillOpacity: 0.14,
      }).addTo(group);
    });

    // Sub-location transit path
    if (subLocations.length > 1) {
      L.polyline(
        subLocations.map((p) => [p.lat, p.lng] as [number, number]),
        {
          color: sectorColor,
          weight: 2.5,
          dashArray: '6 5',
          opacity: 0.85,
        }
      ).addTo(group);
    }

    // Sub-location markers
    subLocations.forEach((loc, idx) => {
      const isSelected = idx === activeSubIndex;
      const isVisited = visitedSubIndices.includes(idx);

      const icon = L.divIcon({
        className: '',
        html: `<div style="
          width:${isSelected ? 32 : 24}px;
          height:${isSelected ? 32 : 24}px;
          border-radius:9999px;
          background:${isSelected ? sectorColor : isVisited ? '#059669' : '#334155'};
          border:2.5px solid #FFFFFF;
          box-shadow:0 3px 10px rgba(15,23,42,0.3);
          color:#FFFFFF;
          font-size:11px;
          font-weight:700;
          display:flex;
          align-items:center;
          justify-content:center;
        ">${idx + 1}</div>`,
        iconSize: [isSelected ? 32 : 24, isSelected ? 32 : 24],
        iconAnchor: [isSelected ? 16 : 12, isSelected ? 16 : 12],
      });

      const marker = L.marker([loc.lat, loc.lng], { icon });
      marker.bindTooltip(`${loc.name} (${loc.state})`, { direction: 'top', offset: [0, -10] });
      marker.on('click', () => onSelectSubLocation(idx));
      marker.addTo(group);
    });

    if (activePoint) {
      map.flyTo([activePoint.lat, activePoint.lng], 5, { duration: 0.7 });
    }
  }, [
    mode,
    subLocations,
    activeSubIndex,
    visitedSubIndices,
    sectorColor,
    activePoint,
    onSelectSubLocation,
  ]);

  const prevPoint = activeSubIndex > 0 ? subLocations[activeSubIndex - 1] : null;
  const legDistance = prevPoint && activePoint ? haversineKm(prevPoint, activePoint) : null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
            <Navigation className="w-4 h-4" style={{ color: sectorColor }} aria-hidden="true" />
            Bản đồ di chuyển thực địa · {stationCode}
          </h2>
          <p className="text-xs text-slate-500">
            Chọn từng địa điểm khảo sát để bay tới vị trí và quan sát thực địa
          </p>
        </div>

        <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={() => setMode('leaflet')}
            className={`px-2 py-1 text-[11px] font-medium rounded-md ${
              mode === 'leaflet' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Bản đồ OSM
          </button>
          <button
            type="button"
            onClick={() => setMode('vector')}
            className={`px-2 py-1 text-[11px] font-medium rounded-md ${
              mode === 'vector' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Bản đồ tĩnh
          </button>
        </div>
      </div>

      {/* Interactive Sub-Location Map Viewport */}
      <div className="rounded-xl overflow-hidden border border-slate-200 bg-sky-50 h-56 relative">
        {mode === 'leaflet' ? (
          <div ref={mapElRef} className="w-full h-full z-10" />
        ) : (
          <svg
            viewBox="0 0 360 260"
            role="img"
            aria-label={`Bản đồ định vị ${stationTitle}`}
            className="w-full h-full bg-sky-50"
          >
            {AUSTRALIA_STATES.map((st) => {
              const pts = st.polygon
                .map(([lat, lng]) => {
                  const p = projectSvg(lat, lng);
                  return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                })
                .join(' ');
              return (
                <polygon
                  key={st.code}
                  points={pts}
                  fill="#FFFFFF"
                  stroke="#94A3B8"
                  strokeWidth="1"
                />
              );
            })}

            {subLocations.length > 1 && (
              <polyline
                points={subLocations
                  .map((loc) => {
                    const p = projectSvg(loc.lat, loc.lng);
                    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                  })
                  .join(' ')}
                fill="none"
                stroke={sectorColor}
                strokeWidth="2"
                strokeDasharray="4 4"
              />
            )}

            {subLocations.map((loc, idx) => {
              const p = projectSvg(loc.lat, loc.lng);
              const isSelected = idx === activeSubIndex;
              return (
                <g
                  key={idx}
                  onClick={() => onSelectSubLocation(idx)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={isSelected ? 11 : 8}
                    fill={isSelected ? sectorColor : '#334155'}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <text
                    x={p.x}
                    y={p.y + 3.5}
                    textAnchor="middle"
                    className="fill-white text-[9px] font-bold select-none"
                  >
                    {idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>

      {/* Sub-location Hopping Buttons & Field Observation Note */}
      <div className="space-y-2">
        {subLocations.map((loc, idx) => {
          const isSelected = idx === activeSubIndex;
          const visited = visitedSubIndices.includes(idx);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectSubLocation(idx)}
              className={`w-full text-left p-3 rounded-xl border transition-colors ${
                isSelected
                  ? 'bg-sky-50 border-sky-300'
                  : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <span
                    className="w-5 h-5 rounded-full text-white text-[11px] font-bold inline-flex items-center justify-center shrink-0 mt-0.5"
                    style={{
                      backgroundColor: isSelected
                        ? sectorColor
                        : visited
                        ? '#059669'
                        : '#64748B',
                    }}
                  >
                    {idx + 1}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-900">{loc.name}</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">{loc.role}</p>
                  </div>
                </div>
                <span className="font-mono-tabular text-[11px] text-slate-500 shrink-0">
                  {loc.state}
                </span>
              </div>

              {isSelected && (
                <div className="mt-2.5 pt-2 border-t border-sky-200/70 text-xs text-slate-700 space-y-1">
                  <p className="leading-relaxed">{loc.fieldNote}</p>
                  <p className="font-mono-tabular text-[11px] text-sky-900 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    Tọa độ: {Math.abs(loc.lat).toFixed(2)}°N, {loc.lng.toFixed(2)}°Đ
                    {legDistance !== null && ` · Cách điểm trước ~${legDistance.toLocaleString('vi-VN')} km`}
                  </p>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
