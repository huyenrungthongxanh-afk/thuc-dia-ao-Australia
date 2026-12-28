import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Eye,
  Maximize2,
  Minimize2,
  Minus,
  NotebookPen,
  Pause,
  Play,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { PanoramaHotspot } from '../types/geography';

interface Panorama360ViewerProps {
  imageUrl: string;
  imageCaption: string;
  stationTitle: string;
  sectorColor: string;
  hotspots: PanoramaHotspot[];
  inspectedHotspotIds: string[];
  targetAzimuth?: number | null;
  onInspectHotspot: (hotspotId: string) => void;
  onQuickAddJournal: (note: string) => void;
}

function normalizeAngle(deg: number): number {
  const mod = deg % 360;
  return mod < 0 ? mod + 360 : mod;
}

function shortestAngleDiff(a: number, b: number): number {
  let diff = ((a - b + 540) % 360) - 180;
  if (diff < -180) diff += 360;
  return diff;
}

function getCardinalLabel(yaw: number): string {
  const dirs = ['Bắc', 'Đông Bắc', 'Đông', 'Đông Nam', 'Nam', 'Tây Nam', 'Tây', 'Tây Bắc'];
  const idx = Math.round(normalizeAngle(yaw) / 45) % 8;
  return dirs[idx];
}

export function Panorama360Viewer({
  imageUrl,
  imageCaption,
  stationTitle,
  sectorColor,
  hotspots,
  inspectedHotspotIds,
  targetAzimuth,
  onInspectHotspot,
  onQuickAddJournal,
}: Panorama360ViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stitchedCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const yawRef = useRef<number>(hotspots[0]?.azimuth ?? 45);
  const targetYawRef = useRef<number | null>(null);
  const pitchRef = useRef<number>(0);
  const zoomRef = useRef<number>(1.15);
  const isDraggingRef = useRef<boolean>(false);
  const lastPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const autoRotateRef = useRef<boolean>(false);

  const [displayYaw, setDisplayYaw] = useState<number>(yawRef.current);
  const [displayPitch, setDisplayPitch] = useState<number>(0);
  const [zoomLevel, setZoomLevel] = useState<number>(1.15);
  const [autoRotate, setAutoRotate] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [textureReady, setTextureReady] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);
  const [selectedHotspot, setSelectedHotspot] = useState<PanoramaHotspot | null>(
    hotspots[0] ?? null
  );
  const [quickSavedId, setQuickSavedId] = useState<string | null>(null);

  // Reset on station change
  useEffect(() => {
    const initialAz = hotspots[0]?.azimuth ?? 45;
    yawRef.current = initialAz;
    targetYawRef.current = null;
    pitchRef.current = 0;
    zoomRef.current = 1.15;
    setDisplayYaw(initialAz);
    setDisplayPitch(0);
    setZoomLevel(1.15);
    setSelectedHotspot(hotspots[0] ?? null);
    setQuickSavedId(null);
  }, [imageUrl, hotspots]);

  // Smoothly pan camera when sub-location requests a target azimuth
  useEffect(() => {
    if (typeof targetAzimuth === 'number') {
      targetYawRef.current = normalizeAngle(targetAzimuth);
      autoRotateRef.current = false;
      setAutoRotate(false);
    }
  }, [targetAzimuth]);

  // Load image and build seamless 360-degree mirror-stitched offscreen panorama canvas
  useEffect(() => {
    setTextureReady(false);
    setImageError(false);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    img.onload = () => {
      const offscreen = document.createElement('canvas');
      const w = img.naturalWidth || 1600;
      const h = img.naturalHeight || 900;
      offscreen.width = w * 2;
      offscreen.height = h;
      const ctx = offscreen.getContext('2d');
      if (ctx) {
        // Left half: original panorama
        ctx.drawImage(img, 0, 0, w, h);
        // Right half: horizontally mirrored for seamless 360-degree wrap-around
        ctx.save();
        ctx.translate(w * 2, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(img, 0, 0, w, h);
        ctx.restore();
        stitchedCanvasRef.current = offscreen;
        setTextureReady(true);
      }
    };
    img.onerror = () => {
      setImageError(true);
    };
    img.src = imageUrl;
  }, [imageUrl]);

  // Render loop for 360 cylindrical-spherical slice projection
  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    const tex = stitchedCanvasRef.current;
    if (!canvas || !tex) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const tw = tex.width;
    const th = tex.height;

    const zoom = zoomRef.current;
    // Horizontal field of view in degrees
    const fovDeg = 105 / zoom;
    const yaw = normalizeAngle(yawRef.current);
    const pitch = pitchRef.current;

    ctx.clearRect(0, 0, cw, ch);

    // Draw vertical column strips for subtle cylindrical-spherical horizon perspective
    const slices = Math.min(180, Math.max(90, Math.floor(cw / 6)));
    const sliceDstW = cw / slices;
    const srcWindowH = th / (1.08 * zoom);
    const maxOffsetY = th - srcWindowH;
    const pitchNorm = (18 - pitch) / 36; // 0 (top) to 1 (bottom)
    const baseSrcY = Math.max(0, Math.min(maxOffsetY, pitchNorm * maxOffsetY));

    for (let i = 0; i < slices; i++) {
      const uNorm = (i + 0.5) / slices - 0.5; // -0.5 to +0.5
      const colDeg = normalizeAngle(yaw + uNorm * fovDeg);
      const srcX = (colDeg / 360) * tw;
      const srcW = Math.max(2, (fovDeg / 360 / slices) * tw + 1);

      // Gentle barrel curvature at screen edges to enhance 360 spherical immersion
      const edgeCurve = 1 - 0.045 * Math.cos(uNorm * Math.PI);
      const dstH = ch * (1 + edgeCurve * 0.06);
      const dstY = (ch - dstH) / 2;

      if (srcX + srcW <= tw) {
        ctx.drawImage(
          tex,
          srcX,
          baseSrcY,
          srcW,
          srcWindowH,
          i * sliceDstW,
          dstY,
          sliceDstW + 1,
          dstH
        );
      } else {
        const firstPart = tw - srcX;
        ctx.drawImage(
          tex,
          srcX,
          baseSrcY,
          firstPart,
          srcWindowH,
          i * sliceDstW,
          dstY,
          sliceDstW + 1,
          dstH
        );
      }
    }
  }, []);

  // Animation loop & canvas sizing
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(320, Math.floor(rect.width * dpr));
      canvas.height = Math.max(240, Math.floor(rect.height * dpr));
      drawFrame();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      let changed = false;

      if (targetYawRef.current !== null && !isDraggingRef.current) {
        const diff = shortestAngleDiff(targetYawRef.current, yawRef.current);
        if (Math.abs(diff) < 0.35) {
          yawRef.current = targetYawRef.current;
          targetYawRef.current = null;
        } else {
          yawRef.current = normalizeAngle(yawRef.current + diff * Math.min(1, dt * 6));
        }
        changed = true;
      } else if (autoRotateRef.current && !isDraggingRef.current) {
        yawRef.current = normalizeAngle(yawRef.current + dt * 10);
        changed = true;
      }

      if (changed) {
        setDisplayYaw(Math.round(yawRef.current));
      }

      if (textureReady) {
        drawFrame();
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [drawFrame, textureReady]);

  // Pointer drag handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    isDraggingRef.current = true;
    targetYawRef.current = null;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };

    const sensitivity = 0.24 / zoomRef.current;
    yawRef.current = normalizeAngle(yawRef.current - dx * sensitivity);
    pitchRef.current = Math.max(-16, Math.min(16, pitchRef.current + dy * 0.14));

    setDisplayYaw(Math.round(yawRef.current));
    setDisplayPitch(Math.round(pitchRef.current));
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const adjustZoom = (delta: number) => {
    const next = Math.max(1.0, Math.min(2.2, Number((zoomRef.current + delta).toFixed(2))));
    zoomRef.current = next;
    setZoomLevel(next);
  };

  const toggleAutoRotate = () => {
    const next = !autoRotate;
    autoRotateRef.current = next;
    setAutoRotate(next);
    if (next) targetYawRef.current = null;
  };

  const handleResetView = () => {
    targetYawRef.current = hotspots[0]?.azimuth ?? 45;
    pitchRef.current = 0;
    zoomRef.current = 1.15;
    setDisplayPitch(0);
    setZoomLevel(1.15);
  };

  const handleSelectHotspot = (hs: PanoramaHotspot) => {
    setSelectedHotspot(hs);
    targetYawRef.current = hs.azimuth;
    pitchRef.current = Math.max(-14, Math.min(14, hs.elevation));
    setDisplayPitch(Math.round(pitchRef.current));
    onInspectHotspot(hs.id);
  };

  // Compute projected screen position for each hotspot
  const projectedHotspots = useMemo(() => {
    const fovDeg = 105 / zoomLevel;
    return hotspots.map((hs) => {
      const diffYaw = shortestAngleDiff(hs.azimuth, displayYaw);
      const visible = Math.abs(diffYaw) <= fovDeg * 0.48;
      const xPct = 50 + (diffYaw / fovDeg) * 100;
      const yPct = 50 - ((hs.elevation - displayPitch) / 36) * 55;
      return {
        hs,
        visible,
        xPct: Math.max(6, Math.min(94, xPct)),
        yPct: Math.max(18, Math.min(78, yPct)),
      };
    });
  }, [hotspots, displayYaw, displayPitch, zoomLevel]);

  const inspectedHereCount = hotspots.filter((h) =>
    inspectedHotspotIds.includes(h.id)
  ).length;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      {/* Top Field Stage Control Bar */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900"
          >
            <Compass className="w-4 h-4" style={{ color: sectorColor }} aria-hidden="true" />
            Thực địa toàn cảnh 360°
          </span>
          <span className="text-xs text-slate-500">
            Hướng nhìn:{' '}
            <strong className="font-mono-tabular text-slate-900">
              {displayYaw}° {getCardinalLabel(displayYaw)}
            </strong>
          </span>
          <span className="text-xs text-slate-500">
            Điểm quan sát:{' '}
            <strong className="font-mono-tabular text-emerald-800">
              {inspectedHereCount}/{hotspots.length} đã khám phá
            </strong>
          </span>
        </div>

        {/* Hotspot Quick-Jump Pills/Buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          {hotspots.map((hs, idx) => {
            const inspected = inspectedHotspotIds.includes(hs.id);
            const isActive = selectedHotspot?.id === hs.id;
            return (
              <button
                key={hs.id}
                type="button"
                onClick={() => handleSelectHotspot(hs)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : inspected
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {inspected ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                ) : (
                  <Eye className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                )}
                <span>Điểm {idx + 1}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 360° Interactive Canvas Viewport */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') {
            yawRef.current = normalizeAngle(yawRef.current - 12);
            setDisplayYaw(Math.round(yawRef.current));
          } else if (e.key === 'ArrowRight') {
            yawRef.current = normalizeAngle(yawRef.current + 12);
            setDisplayYaw(Math.round(yawRef.current));
          }
        }}
        tabIndex={0}
        role="application"
        aria-label={`Khung quan sát 360 độ tại ${stationTitle}. Kéo chuột hoặc dùng phím mũi tên trái phải để xoay 360 độ.`}
        className={`relative w-full select-none cursor-grab active:cursor-grabbing bg-slate-900 overflow-hidden focus-visible:outline-2 focus-visible:outline-sky-600 ${
          isExpanded ? 'h-[480px] sm:h-[580px]' : 'h-[360px] sm:h-[440px]'
        }`}
      >
        <canvas ref={canvasRef} className="w-full h-full block" />

        {!textureReady && !imageError && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900 text-slate-200 text-sm">
            Đang dựng toàn cảnh 360° thực địa...
          </div>
        )}

        {imageError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-sky-900 via-slate-900 to-emerald-900 text-white p-6 text-center">
            <Compass className="w-10 h-10 text-sky-300 mb-2" />
            <p className="font-semibold text-base">{stationTitle}</p>
            <p className="text-xs text-slate-300 mt-1">Không tải được khung ảnh toàn cảnh.</p>
          </div>
        )}

        {/* Top Compass Ruler */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-slate-950/75 border border-white/15 text-white text-[11px] font-mono-tabular flex items-center gap-3"
        >
          <span>Kéo xoay 360°</span>
          <span className="text-slate-400">|</span>
          <span>
            {displayYaw}° {getCardinalLabel(displayYaw)}
          </span>
          <span className="text-slate-400">|</span>
          <span>Zoom {zoomLevel.toFixed(1)}x</span>
        </div>

        {/* Spatial Field Observation Hotspots inside 360° scene */}
        {textureReady &&
          projectedHotspots.map(({ hs, visible, xPct, yPct }, idx) => {
            if (!visible) return null;
            const inspected = inspectedHotspotIds.includes(hs.id);
            const active = selectedHotspot?.id === hs.id;
            return (
              <button
                key={hs.id}
                type="button"
                onClick={() => handleSelectHotspot(hs)}
                style={{ left: `${xPct}%`, top: `${yPct}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg transition-transform hover:scale-105 ${
                  active
                    ? 'bg-amber-500 text-slate-950 border-2 border-white'
                    : inspected
                    ? 'bg-emerald-700/95 text-white border border-white/70'
                    : 'bg-slate-950/85 text-white border border-sky-300/80'
                }`}
              >
                <span className="w-4 h-4 rounded-full bg-white/20 inline-flex items-center justify-center font-mono-tabular text-[10px]">
                  {idx + 1}
                </span>
                <span className="max-w-[160px] truncate">{hs.title}</span>
              </button>
            );
          })}

        {/* Right Camera Controls */}
        <div className="absolute top-3 right-3 z-20 flex flex-col gap-1.5 bg-slate-950/80 border border-white/15 p-1 rounded-xl text-white">
          <button
            type="button"
            title="Phóng to góc nhìn"
            aria-label="Phóng to góc nhìn 360"
            onClick={() => adjustZoom(0.25)}
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-white/15"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Thu nhỏ góc nhìn"
            aria-label="Thu nhỏ góc nhìn 360"
            onClick={() => adjustZoom(-0.25)}
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-white/15"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            type="button"
            title={autoRotate ? 'Tạm dừng tự xoay' : 'Tự động xoay 360°'}
            aria-label="Tự động xoay toàn cảnh 360"
            onClick={toggleAutoRotate}
            className={`w-8 h-8 inline-flex items-center justify-center rounded-lg ${
              autoRotate ? 'bg-sky-600 text-white' : 'hover:bg-white/15'
            }`}
          >
            {autoRotate ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            type="button"
            title="Đặt lại góc nhìn"
            aria-label="Đặt lại góc nhìn 360"
            onClick={handleResetView}
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-white/15"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            title={isExpanded ? 'Thu gọn khung nhìn' : 'Mở rộng khung nhìn'}
            aria-label="Mở rộng khung nhìn 360"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-white/15"
          >
            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Bottom Caption Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/85 to-transparent"
        />
        <p className="pointer-events-none absolute bottom-3 left-4 right-4 text-xs text-slate-200 leading-relaxed">
          {imageCaption}
        </p>
      </div>

      {/* Selected Field Hotspot Observation Panel */}
      {selectedHotspot && (
        <div className="p-4 sm:p-5 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-sky-800">
                Quan sát thực địa · {selectedHotspot.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">Góc phương vị {selectedHotspot.azimuth}°</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-slate-700">{selectedHotspot.keyData}</span>
            </div>
            <h3 className="font-display text-base font-bold text-slate-900">
              {selectedHotspot.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {selectedHotspot.observation}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onQuickAddJournal(
                `[Quan sát 360° - ${selectedHotspot.title}]: ${selectedHotspot.observation} (${selectedHotspot.keyData})`
              );
              setQuickSavedId(selectedHotspot.id);
              window.setTimeout(() => setQuickSavedId(null), 2500);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-semibold whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <NotebookPen className="w-4 h-4 text-amber-700" aria-hidden="true" />
            <span>
              {quickSavedId === selectedHotspot.id
                ? 'Đã chép vào Nhật kí'
                : 'Ghi nhanh vào Nhật kí'}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
