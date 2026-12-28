import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Layers,
  MapPin,
  Maximize2,
  Minus,
  Plus,
} from 'lucide-react';
import {
  AUSTRALIA_STATES,
  FIELD_STATIONS,
  MAP_ZONE_OVERLAYS,
  SECTOR_META,
} from '../data/australiaGeoData';
import { EconomicSector, FieldStation } from '../types/geography';
import { SafeImage } from './SafeImage';

interface InteractiveGisMapProps {
  selectedSectorFilter: EconomicSector | 'all';
  onSectorFilterChange: (sector: EconomicSector | 'all') => void;
  activeStationId: number;
  onActiveStationChange: (stationId: number) => void;
  onEnterStation: (stationId: number) => void;
  completedStations: number[];
}

interface LayerVisibility {
  adminStates: boolean;
  agricultureZones: boolean;
  industryZones: boolean;
  servicesZones: boolean;
  routePaths: boolean;
}

const AUSTRALIA_CENTER: [number, number] = [-26.2, 134.5];

/** Equirectangular projection for Australia offline vector map fallback */
function projectToSvg(lat: number, lng: number): { x: number; y: number } {
  // lng: 110 -> 158 (width 800), lat: -9 -> -45 (height 600)
  const x = ((lng - 110) / (158 - 110)) * 760 + 20;
  const y = ((-9 - lat) / (-9 - -45)) * 560 + 20;
  return { x, y };
}

export function InteractiveGisMap({
  selectedSectorFilter,
  onSectorFilterChange,
  activeStationId,
  onActiveStationChange,
  onEnterStation,
  completedStations,
}: InteractiveGisMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const overlayGroupRef = useRef<L.LayerGroup | null>(null);
  const tileErrorCountRef = useRef(0);

  const [renderMode, setRenderMode] = useState<'leaflet' | 'vector'>('leaflet');
  const [osmUnavailableNotice, setOsmUnavailableNotice] = useState(false);
  const [svgZoom, setSvgZoom] = useState(1);

  const [layers, setLayers] = useState<LayerVisibility>({
    adminStates: true,
    agricultureZones: true,
    industryZones: true,
    servicesZones: true,
    routePaths: true,
  });

  const filteredStations = useMemo(() => {
    if (selectedSectorFilter === 'all') {
      return FIELD_STATIONS;
    }
    return FIELD_STATIONS.filter((s) => s.sector === selectedSectorFilter);
  }, [selectedSectorFilter]);

  const activeStation: FieldStation = useMemo(() => {
    return (
      FIELD_STATIONS.find((s) => s.id === activeStationId) ??
      filteredStations[0] ??
      FIELD_STATIONS[0]
    );
  }, [activeStationId, filteredStations]);

  const currentStationIndex = filteredStations.findIndex((s) => s.id === activeStation.id);

  const handlePrevStation = () => {
    if (filteredStations.length === 0) return;
    const prevIdx =
      currentStationIndex <= 0 ? filteredStations.length - 1 : currentStationIndex - 1;
    onActiveStationChange(filteredStations[prevIdx].id);
  };

  const handleNextStation = () => {
    if (filteredStations.length === 0) return;
    const nextIdx =
      currentStationIndex >= filteredStations.length - 1 ? 0 : currentStationIndex + 1;
    onActiveStationChange(filteredStations[nextIdx].id);
  };

  // Initialize Leaflet Map when in 'leaflet' mode
  useEffect(() => {
    if (renderMode !== 'leaflet' || !mapContainerRef.current) {
      return;
    }

    if (!leafletMapRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: AUSTRALIA_CENTER,
        zoom: 4,
        minZoom: 3,
        maxZoom: 12,
        zoomControl: false,
      });

      const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 18,
      });

      tileErrorCountRef.current = 0;
      osmLayer.on('tileerror', () => {
        tileErrorCountRef.current += 1;
        if (tileErrorCountRef.current >= 4) {
          setOsmUnavailableNotice(true);
        }
      });

      osmLayer.addTo(map);

      const overlayGroup = L.layerGroup().addTo(map);
      leafletMapRef.current = map;
      overlayGroupRef.current = overlayGroup;
    }

    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
        overlayGroupRef.current = null;
      }
    };
  }, [renderMode]);

  // Update Leaflet layers whenever filters, layers, active station, or progress changes
  useEffect(() => {
    const map = leafletMapRef.current;
    const group = overlayGroupRef.current;
    if (renderMode !== 'leaflet' || !map || !group) return;

    group.clearLayers();

    // 1. State boundaries & capitals
    if (layers.adminStates) {
      AUSTRALIA_STATES.forEach((st) => {
        const poly = L.polygon(st.polygon, {
          color: '#475569',
          weight: 1.5,
          dashArray: '4 4',
          fillColor: '#E2E8F0',
          fillOpacity: 0.16,
        });
        poly.bindTooltip(`${st.nameVi} (${st.code}) – Thủ phủ: ${st.capital}`, {
          sticky: true,
        });
        poly.addTo(group);

        const cityMarker = L.circleMarker([st.capitalCoords.lat, st.capitalCoords.lng], {
          radius: 4,
          color: '#0F172A',
          weight: 1.5,
          fillColor: '#FFFFFF',
          fillOpacity: 1,
        });
        cityMarker.bindTooltip(`${st.capital} (${st.code})`, {
          direction: 'right',
          offset: [6, 0],
        });
        cityMarker.addTo(group);
      });
    }

    // 2. Economic zone overlays
    MAP_ZONE_OVERLAYS.forEach((zone) => {
      const shouldShow =
        (zone.sector === EconomicSector.AGRICULTURE && layers.agricultureZones) ||
        (zone.sector === EconomicSector.INDUSTRY && layers.industryZones) ||
        (zone.sector === EconomicSector.SERVICES && layers.servicesZones);

      if (!shouldShow) return;
      if (selectedSectorFilter !== 'all' && zone.sector !== selectedSectorFilter) return;

      const color = SECTOR_META[zone.sector].colorHex;
      const circle = L.circle([zone.center.lat, zone.center.lng], {
        radius: zone.radiusKm * 1000,
        color,
        weight: 1.5,
        fillColor: color,
        fillOpacity: 0.14,
      });
      circle.bindPopup(
        `<div style="max-width:240px;">
          <p style="font-size:11px;font-weight:600;color:${color};margin:0 0 2px 0;">${SECTOR_META[zone.sector].name}</p>
          <p style="font-size:13px;font-weight:700;color:#0F172A;margin:0 0 4px 0;">${zone.label}</p>
          <p style="font-size:12px;color:#475569;margin:0;">${zone.description}</p>
        </div>`
      );
      circle.addTo(group);
    });

    // 3. Route polylines
    if (layers.routePaths) {
      const sectorsToDraw =
        selectedSectorFilter === 'all'
          ? [EconomicSector.AGRICULTURE, EconomicSector.INDUSTRY, EconomicSector.SERVICES]
          : [selectedSectorFilter];

      sectorsToDraw.forEach((sec) => {
        const pts = FIELD_STATIONS.filter((s) => s.sector === sec).map(
          (s) => [s.coordinates.lat, s.coordinates.lng] as [number, number]
        );
        if (pts.length > 1) {
          L.polyline(pts, {
            color: SECTOR_META[sec].colorHex,
            weight: 3,
            opacity: 0.75,
            dashArray: '6 6',
          }).addTo(group);
        }
      });
    }

    // 4. Station markers
    filteredStations.forEach((station) => {
      const meta = SECTOR_META[station.sector];
      const isActive = station.id === activeStation.id;
      const isDone = completedStations.includes(station.id);

      const iconHtml = `
        <div style="
          width:${isActive ? 36 : 30}px;
          height:${isActive ? 36 : 30}px;
          border-radius:9999px;
          background:${meta.colorHex};
          border:3px solid ${isActive ? '#0F172A' : '#FFFFFF'};
          box-shadow:0 4px 12px rgba(15,23,42,0.28);
          color:#FFFFFF;
          font-weight:700;
          font-size:12px;
          display:flex;
          align-items:center;
          justify-content:center;
          position:relative;
        ">
          ${station.id}
          ${
            isDone
              ? '<span style="position:absolute;top:-4px;right:-4px;width:13px;height:13px;border-radius:9999px;background:#10B981;border:2px solid #fff;display:block;"></span>'
              : ''
          }
        </div>
      `;

      const icon = L.divIcon({
        className: '',
        html: iconHtml,
        iconSize: [isActive ? 36 : 30, isActive ? 36 : 30],
        iconAnchor: [isActive ? 18 : 15, isActive ? 18 : 15],
      });

      const marker = L.marker([station.coordinates.lat, station.coordinates.lng], { icon });
      marker.bindTooltip(`${station.code}: ${station.title}`, {
        direction: 'top',
        offset: [0, -14],
      });
      marker.on('click', () => {
        onActiveStationChange(station.id);
      });
      marker.addTo(group);
    });
  }, [
    renderMode,
    layers,
    selectedSectorFilter,
    filteredStations,
    activeStation.id,
    completedStations,
    onActiveStationChange,
  ]);

  // Smooth pan to active station on selection
  useEffect(() => {
    if (renderMode === 'leaflet' && leafletMapRef.current) {
      leafletMapRef.current.panTo(
        [activeStation.coordinates.lat, activeStation.coordinates.lng],
        { animate: true }
      );
    }
  }, [activeStation.id, activeStation.coordinates.lat, activeStation.coordinates.lng, renderMode]);

  const handleZoomIn = () => {
    if (renderMode === 'leaflet' && leafletMapRef.current) {
      leafletMapRef.current.zoomIn();
    } else {
      setSvgZoom((z) => Math.min(2.2, Number((z + 0.25).toFixed(2))));
    }
  };

  const handleZoomOut = () => {
    if (renderMode === 'leaflet' && leafletMapRef.current) {
      leafletMapRef.current.zoomOut();
    } else {
      setSvgZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
    }
  };

  const handleResetView = () => {
    if (renderMode === 'leaflet' && leafletMapRef.current) {
      leafletMapRef.current.setView(AUSTRALIA_CENTER, 4, { animate: true });
    } else {
      setSvgZoom(1);
    }
  };

  const activeMeta = SECTOR_META[activeStation.sector];

  return (
    <section aria-label="Bản đồ thực địa ảo Australia" className="space-y-6 pb-12">
      {/* Header + Route Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Bản đồ Thực địa Ảo Australia (GIS)
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Quan sát 6 bang, 2 vùng lãnh thổ, các lớp kinh tế và chọn trực tiếp 9 trạm khảo sát.
          </p>
        </div>

        {/* Route Filter Segmented Control */}
        <div
          role="group"
          aria-label="Bộ lọc tuyến khảo sát"
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200"
        >
          <button
            type="button"
            onClick={() => onSectorFilterChange('all')}
            className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              selectedSectorFilter === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Toàn bộ 9 trạm
          </button>
          <button
            type="button"
            onClick={() => {
              onSectorFilterChange(EconomicSector.AGRICULTURE);
              onActiveStationChange(1);
            }}
            className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              selectedSectorFilter === EconomicSector.AGRICULTURE
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'text-slate-600 hover:text-emerald-800'
            }`}
          >
            Nông - lâm - thủy sản
          </button>
          <button
            type="button"
            onClick={() => {
              onSectorFilterChange(EconomicSector.INDUSTRY);
              onActiveStationChange(4);
            }}
            className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              selectedSectorFilter === EconomicSector.INDUSTRY
                ? 'bg-amber-700 text-white shadow-xs'
                : 'text-slate-600 hover:text-amber-800'
            }`}
          >
            Công nghiệp - xây dựng
          </button>
          <button
            type="button"
            onClick={() => {
              onSectorFilterChange(EconomicSector.SERVICES);
              onActiveStationChange(7);
            }}
            className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              selectedSectorFilter === EconomicSector.SERVICES
                ? 'bg-sky-700 text-white shadow-xs'
                : 'text-slate-600 hover:text-sky-800'
            }`}
          >
            Dịch vụ
          </button>
        </div>
      </div>

      {/* Offline OSM Alert if tiles failed */}
      {osmUnavailableNotice && renderMode === 'leaflet' && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm">
          <p>
            Không thể tải lớp ảnh nền OpenStreetMap do hạn chế kết nối mạng. Bạn vẫn có thể xem các lớp ranh giới bang và trạm khảo sát, hoặc chuyển sang chế độ Bản đồ vector ngoại tuyến.
          </p>
          <button
            type="button"
            onClick={() => setRenderMode('vector')}
            className="px-3.5 py-1.5 rounded-lg bg-amber-700 text-white text-xs font-semibold hover:bg-amber-800 whitespace-nowrap shrink-0"
          >
            Bật bản đồ vector ngoại tuyến
          </button>
        </div>
      )}

      {/* Main Two-Zone GIS Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Main Zone: Map Canvas + Layer Toolbar + Legend */}
        <div className="lg:col-span-8 space-y-4">
          {/* Map Toolbar */}
          <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                <Layers className="w-4 h-4 text-sky-700" aria-hidden="true" />
                Lớp thông tin GIS:
              </span>

              <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-700">
                <input
                  type="checkbox"
                  checked={layers.adminStates}
                  onChange={(e) =>
                    setLayers((prev) => ({ ...prev, adminStates: e.target.checked }))
                  }
                  className="rounded border-slate-300 text-sky-700 focus:ring-sky-600"
                />
                <span>6 Bang & 2 Vùng lãnh thổ</span>
              </label>

              <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-700">
                <input
                  type="checkbox"
                  checked={layers.agricultureZones}
                  onChange={(e) =>
                    setLayers((prev) => ({ ...prev, agricultureZones: e.target.checked }))
                  }
                  className="rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                />
                <span>Vùng nông nghiệp</span>
              </label>

              <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-700">
                <input
                  type="checkbox"
                  checked={layers.industryZones}
                  onChange={(e) =>
                    setLayers((prev) => ({ ...prev, industryZones: e.target.checked }))
                  }
                  className="rounded border-slate-300 text-amber-700 focus:ring-amber-600"
                />
                <span>Khoáng sản & công nghiệp</span>
              </label>

              <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-700">
                <input
                  type="checkbox"
                  checked={layers.servicesZones}
                  onChange={(e) =>
                    setLayers((prev) => ({ ...prev, servicesZones: e.target.checked }))
                  }
                  className="rounded border-slate-300 text-sky-700 focus:ring-sky-600"
                />
                <span>Trung tâm dịch vụ</span>
              </label>

              <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-700">
                <input
                  type="checkbox"
                  checked={layers.routePaths}
                  onChange={(e) =>
                    setLayers((prev) => ({ ...prev, routePaths: e.target.checked }))
                  }
                  className="rounded border-slate-300 text-slate-700 focus:ring-slate-600"
                />
                <span>Đường nối hành trình</span>
              </label>
            </div>

            {/* Map Engine Switcher (Online OSM vs Static Vector Fallback) */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => setRenderMode('leaflet')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  renderMode === 'leaflet'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bản đồ OSM
              </button>
              <button
                type="button"
                onClick={() => setRenderMode('vector')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  renderMode === 'vector'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bản đồ tĩnh dự phòng
              </button>
            </div>
          </div>

          {/* Map Viewport Container */}
          <div className="relative rounded-2xl border border-slate-200 overflow-hidden bg-sky-50 h-[460px] sm:h-[540px]">
            {renderMode === 'leaflet' ? (
              <div ref={mapContainerRef} className="w-full h-full z-10" />
            ) : (
              /* Static Vector SVG Fallback Map of Australia */
              <div className="w-full h-full overflow-auto bg-gradient-to-b from-sky-100 to-sky-50 flex items-center justify-center p-2">
                <svg
                  viewBox="0 0 800 600"
                  role="img"
                  aria-label="Bản đồ vector Australia với 6 bang, 2 vùng lãnh thổ và 9 trạm khảo sát"
                  className="w-full h-full max-w-full max-h-full transition-transform duration-200"
                  style={{ transform: `scale(${svgZoom})`, transformOrigin: 'center center' }}
                >
                  {/* Subtle lat/lng grid */}
                  <g stroke="#BAE6FD" strokeWidth="1" strokeDasharray="3 3">
                    {[120, 240, 360, 480].map((y) => (
                      <line key={`h-${y}`} x1="0" y1={y} x2="800" y2={y} />
                    ))}
                    {[160, 320, 480, 640].map((x) => (
                      <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="600" />
                    ))}
                  </g>

                  {/* State polygons */}
                  {AUSTRALIA_STATES.map((st) => {
                    const pointsAttr = st.polygon
                      .map(([lat, lng]) => {
                        const pt = projectToSvg(lat, lng);
                        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
                      })
                      .join(' ');
                    const capPt = projectToSvg(st.capitalCoords.lat, st.capitalCoords.lng);
                    const centroid = st.polygon.reduce(
                      (acc, [lat, lng]) => [acc[0] + lat, acc[1] + lng],
                      [0, 0]
                    );
                    const centerPt = projectToSvg(
                      centroid[0] / st.polygon.length,
                      centroid[1] / st.polygon.length
                    );

                    return (
                      <g key={st.code}>
                        <polygon
                          points={pointsAttr}
                          fill={layers.adminStates ? '#F8FAFC' : '#F1F5F9'}
                          stroke={layers.adminStates ? '#64748B' : '#CBD5E1'}
                          strokeWidth="1.5"
                        />
                        {layers.adminStates && (
                          <>
                            <text
                              x={centerPt.x}
                              y={centerPt.y}
                              textAnchor="middle"
                              className="fill-slate-500 text-[11px] font-semibold select-none"
                            >
                              {st.code}
                            </text>
                            <circle
                              cx={capPt.x}
                              cy={capPt.y}
                              r="4"
                              fill="#FFFFFF"
                              stroke="#0F172A"
                              strokeWidth="1.5"
                            />
                            <text
                              x={capPt.x + 7}
                              y={capPt.y + 4}
                              className="fill-slate-700 text-[10px] font-medium select-none"
                            >
                              {st.capital}
                            </text>
                          </>
                        )}
                      </g>
                    );
                  })}

                  {/* Economic zone circles */}
                  {MAP_ZONE_OVERLAYS.map((zone) => {
                    const shouldShow =
                      (zone.sector === EconomicSector.AGRICULTURE && layers.agricultureZones) ||
                      (zone.sector === EconomicSector.INDUSTRY && layers.industryZones) ||
                      (zone.sector === EconomicSector.SERVICES && layers.servicesZones);
                    if (!shouldShow) return null;
                    if (selectedSectorFilter !== 'all' && zone.sector !== selectedSectorFilter) {
                      return null;
                    }
                    const pt = projectToSvg(zone.center.lat, zone.center.lng);
                    const color = SECTOR_META[zone.sector].colorHex;
                    const r = Math.max(22, Math.min(70, zone.radiusKm / 5.5));
                    return (
                      <circle
                        key={zone.id}
                        cx={pt.x}
                        cy={pt.y}
                        r={r}
                        fill={color}
                        fillOpacity="0.16"
                        stroke={color}
                        strokeWidth="1.5"
                      />
                    );
                  })}

                  {/* Route polylines */}
                  {layers.routePaths &&
                    (selectedSectorFilter === 'all'
                      ? [
                          EconomicSector.AGRICULTURE,
                          EconomicSector.INDUSTRY,
                          EconomicSector.SERVICES,
                        ]
                      : [selectedSectorFilter]
                    ).map((sec) => {
                      const pts = FIELD_STATIONS.filter((s) => s.sector === sec)
                        .map((s) => {
                          const p = projectToSvg(s.coordinates.lat, s.coordinates.lng);
                          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                        })
                        .join(' ');
                      return (
                        <polyline
                          key={sec}
                          points={pts}
                          fill="none"
                          stroke={SECTOR_META[sec].colorHex}
                          strokeWidth="2.5"
                          strokeDasharray="6 5"
                          opacity="0.8"
                        />
                      );
                    })}

                  {/* Station pins */}
                  {filteredStations.map((station) => {
                    const pt = projectToSvg(station.coordinates.lat, station.coordinates.lng);
                    const color = SECTOR_META[station.sector].colorHex;
                    const isActive = station.id === activeStation.id;
                    const isDone = completedStations.includes(station.id);
                    return (
                      <g
                        key={station.id}
                        onClick={() => onActiveStationChange(station.id)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isActive ? 16 : 13}
                          fill={color}
                          stroke={isActive ? '#0F172A' : '#FFFFFF'}
                          strokeWidth={isActive ? 3 : 2}
                        />
                        <text
                          x={pt.x}
                          y={pt.y + 4}
                          textAnchor="middle"
                          className="fill-white text-[11px] font-bold select-none"
                        >
                          {station.id}
                        </text>
                        {isDone && (
                          <circle
                            cx={pt.x + 11}
                            cy={pt.y - 11}
                            r="5"
                            fill="#10B981"
                            stroke="#FFFFFF"
                            strokeWidth="1.5"
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>
            )}

            {/* Custom Zoom Controls Overlay */}
            <div className="absolute top-3 right-3 z-20 flex flex-col gap-1.5 bg-white/95 backdrop-blur-xs p-1 rounded-xl border border-slate-200 shadow-sm">
              <button
                type="button"
                aria-label="Phóng to bản đồ"
                onClick={handleZoomIn}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Thu nhỏ bản đồ"
                onClick={handleZoomOut}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Khôi phục toàn cảnh Australia"
                onClick={handleResetView}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Geographic Legend (Chú giải kí hiệu địa lí) */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-700">
            <span className="font-semibold text-slate-900">Chú giải kí hiệu địa lí:</span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-700 inline-block" aria-hidden="true" />
              Tuyến 1: Nông - lâm - thủy sản (Trạm 1–3)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-amber-700 inline-block" aria-hidden="true" />
              Tuyến 2: Công nghiệp - xây dựng (Trạm 4–6)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-sky-700 inline-block" aria-hidden="true" />
              Tuyến 3: Dịch vụ (Trạm 7–9)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-white border-2 border-slate-900 inline-block" aria-hidden="true" />
              Thủ phủ bang / Thành phố lớn
            </span>
          </div>
        </div>

        {/* Right Zone: Active Station Preview Card + Station Switcher List */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="relative h-48 bg-slate-900">
              <SafeImage
                src={activeStation.imageUrl}
                alt={activeStation.title}
                fallbackTitle={activeStation.title}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent"
              />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <p className="text-xs font-medium text-sky-200">
                  {activeStation.code} · {activeStation.sectorLabel}
                </p>
                <h2 className="font-display text-lg font-bold leading-snug">
                  {activeStation.title}
                </h2>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between gap-2 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                  <MapPin className="w-4 h-4 shrink-0" style={{ color: activeMeta.colorHex }} />
                  {activeStation.locationSummary}
                </span>
                <span className="font-mono-tabular shrink-0 text-slate-500">
                  {Math.abs(activeStation.coordinates.lat).toFixed(2)}°N,{' '}
                  {activeStation.coordinates.lng.toFixed(2)}°Đ
                </span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{activeStation.overview}</p>

              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-slate-900">Nhiệm vụ trọng tâm:</p>
                <ul className="space-y-1 text-xs text-slate-600">
                  {activeStation.tasks.slice(0, 2).map((task, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono-tabular text-slate-400">{idx + 1}.</span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={() => onEnterStation(activeStation.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold transition-colors min-h-[44px]"
                >
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>Đến trạm khảo sát</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handlePrevStation}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 min-h-[40px]"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Trạm trước</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNextStation}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 min-h-[40px]"
                  >
                    <span>Trạm tiếp theo</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Compact List of Filtered Stations */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
            <h3 className="text-xs font-semibold text-slate-500 px-1">
              Danh sách trạm đang hiển thị ({filteredStations.length})
            </h3>
            <div className="space-y-1 max-h-[260px] overflow-y-auto pr-1">
              {filteredStations.map((st) => {
                const isSelected = st.id === activeStation.id;
                const isDone = completedStations.includes(st.id);
                const secColor = SECTOR_META[st.sector].colorHex;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => onActiveStationChange(st.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-xs transition-colors ${
                      isSelected
                        ? 'bg-sky-50 text-sky-950 font-semibold border border-sky-200'
                        : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-5 h-5 rounded-full text-white text-[11px] font-bold inline-flex items-center justify-center shrink-0"
                        style={{ backgroundColor: secColor }}
                      >
                        {st.id}
                      </span>
                      <span className="truncate">{st.title}</span>
                    </span>
                    {isDone && (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-700 shrink-0"
                        aria-label="Đã hoàn thành"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
