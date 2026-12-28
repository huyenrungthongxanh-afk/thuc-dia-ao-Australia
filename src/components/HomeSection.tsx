import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  MapPin,
  Target,
  X,
} from 'lucide-react';
import {
  AUSTRALIA_OVERVIEW,
  FIELD_STATIONS,
  HERO_MEDIA,
  LEARNING_OBJECTIVES,
  SECTOR_META,
  USAGE_GUIDE_STEPS,
} from '../data/australiaGeoData';
import { EconomicSector } from '../types/geography';
import { SafeImage } from './SafeImage';

interface HomeSectionProps {
  completedStations: number[];
  onStartJourney: () => void;
  onSelectStation: (stationId: number) => void;
  onOpenMapWithSector: (sector: EconomicSector) => void;
}

export function HomeSection({
  completedStations,
  onStartJourney,
  onSelectStation,
  onOpenMapWithSector,
}: HomeSectionProps) {
  const [activeModal, setActiveModal] = useState<'guide' | 'objectives' | null>(null);

  const completedCount = completedStations.length;
  const totalStations = FIELD_STATIONS.length;
  const progressPercent = Math.round((completedCount / totalStations) * 100);

  const sectorsOrder: EconomicSector[] = [
    EconomicSector.AGRICULTURE,
    EconomicSector.INDUSTRY,
    EconomicSector.SERVICES,
  ];

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Banner – Departure Gate */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 min-h-[460px] flex items-end">
        <SafeImage
          src={HERO_MEDIA.imageUrl}
          alt="Toàn cảnh kinh tế Australia từ vùng đồng bằng lúa mì, mỏ khoáng sản đến đô thị cảng biển"
          fallbackTitle="Australia Economic Virtual Field Trip"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-slate-950/25"
        />

        <div className="relative z-10 w-full p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-5">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-sky-200">
              Australia Economic Virtual Field Trip · Địa lí lớp 11 THPT · 9 trạm khảo sát
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight text-balance">
              {AUSTRALIA_OVERVIEW.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              {AUSTRALIA_OVERVIEW.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartJourney}
                className="inline-flex items-center gap-2 px-6 py-3 bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm rounded-lg transition-colors min-h-[44px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>BẮT ĐẦU HÀNH TRÌNH</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setActiveModal('guide')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/15 hover:bg-white/25 text-white border border-white/30 font-medium text-sm rounded-lg transition-colors min-h-[44px] whitespace-nowrap backdrop-blur-sm"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>HƯỚNG DẪN SỬ DỤNG</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModal('objectives')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/15 hover:bg-white/25 text-white border border-white/30 font-medium text-sm rounded-lg transition-colors min-h-[44px] whitespace-nowrap backdrop-blur-sm"
              >
                <Target className="w-4 h-4" aria-hidden="true" />
                <span>MỤC TIÊU HỌC TẬP</span>
              </button>
            </div>
          </div>

          {/* Field Progress Card */}
          <div className="lg:col-span-4 bg-white/95 backdrop-blur-sm rounded-xl p-5 border border-slate-200 text-slate-900">
            <div className="flex items-baseline justify-between mb-3">
              <h2 className="font-display text-base font-bold text-slate-900">
                Tiến độ thực địa ảo
              </h2>
              <span className="font-mono-tabular text-sm font-semibold text-sky-700">
                {completedCount}/{totalStations} trạm ({progressPercent}%)
              </span>
            </div>

            <div
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Tiến độ hoàn thành 9 trạm khảo sát"
              className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden mb-4"
            >
              <div
                className="h-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-9 gap-1.5 mb-3">
              {FIELD_STATIONS.map((station) => {
                const done = completedStations.includes(station.id);
                return (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => onSelectStation(station.id)}
                    title={`Mở ${station.code}: ${station.title}`}
                    className={`h-8 rounded-md text-xs font-mono-tabular font-semibold transition-colors ${
                      done
                        ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                        : 'bg-slate-100 text-slate-700 hover:bg-sky-100 hover:text-sky-900'
                    }`}
                  >
                    {station.id}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Nhấn vào từng ô số 1–9 để truy cập nhanh trạm khảo sát hoặc chọn Bắt đầu hành trình để mở bản đồ GIS.
            </p>
          </div>
        </div>
      </section>

      {/* Australia Macro Overview Strip */}
      <section aria-labelledby="overview-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <h2 id="overview-heading" className="font-display text-2xl font-bold text-slate-900">
            Khái quát lãnh thổ và nền kinh tế Australia
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Australia là quốc gia lục địa nằm ở bán cầu Nam, nổi bật với quy mô kinh tế phát triển hàng đầu khu vực châu Á – Thái Bình Dương, kết hợp giữa thế mạnh tài nguyên khoáng sản - nông nghiệp với nền dịch vụ tri thức hiện đại.
          </p>
          <p className="text-xs text-slate-500">{HERO_MEDIA.caption}</p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-1">
            <p className="text-xs font-medium text-slate-500">Diện tích & Vị trí</p>
            <p className="font-mono-tabular text-lg font-bold text-slate-900">
              {AUSTRALIA_OVERVIEW.area}
            </p>
            <p className="text-xs text-slate-600">6 bang và 2 vùng lãnh thổ · Geoscience Australia</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-1">
            <p className="text-xs font-medium text-slate-500">Quy mô dân số</p>
            <p className="font-mono-tabular text-lg font-bold text-slate-900">
              {AUSTRALIA_OVERVIEW.population}
            </p>
            <p className="text-xs text-slate-600">Tỉ lệ dân thành thị ~86%, tập trung ven biển đông nam</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-1">
            <p className="text-xs font-medium text-slate-500">Tổng sản phẩm quốc nội (GDP)</p>
            <p className="font-mono-tabular text-lg font-bold text-slate-900">
              {AUSTRALIA_OVERVIEW.gdpNominal}
            </p>
            <p className="text-xs text-slate-600">Thủ đô {AUSTRALIA_OVERVIEW.capital} · Trung tâm tài chính {AUSTRALIA_OVERVIEW.largestCity}</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-1">
            <p className="text-xs font-medium text-slate-500">Quy mô chuyến thực địa</p>
            <p className="font-mono-tabular text-lg font-bold text-sky-800">
              3 tuyến · 9 trạm khảo sát
            </p>
            <p className="text-xs text-slate-600">Bao phủ Nông - lâm - thủy sản, Công nghiệp và Dịch vụ</p>
          </div>
        </div>
      </section>

      {/* Three Field Survey Routes */}
      <section aria-labelledby="routes-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 id="routes-heading" className="font-display text-2xl font-bold text-slate-900">
              Ba tuyến khảo sát kinh tế trọng điểm
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Mỗi tuyến gồm 3 trạm thực địa gắn với vùng sản xuất và trung tâm kinh tế tiêu biểu trên lãnh thổ Australia.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {sectorsOrder.map((sectorKey) => {
            const meta = SECTOR_META[sectorKey];
            const routeStations = FIELD_STATIONS.filter((s) => s.sector === sectorKey);
            const routeDoneCount = routeStations.filter((s) =>
              completedStations.includes(s.id)
            ).length;

            return (
              <div
                key={sectorKey}
                className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                    <span className="font-semibold" style={{ color: meta.colorHex }}>
                      {meta.shortName} · 3 trạm
                    </span>
                    <span className="font-mono-tabular">
                      Hoàn thành {routeDoneCount}/3
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {meta.name}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {meta.summary}
                    </p>
                  </div>

                  <div className="divide-y divide-slate-100 border-t border-b border-slate-100">
                    {routeStations.map((station) => {
                      const isDone = completedStations.includes(station.id);
                      return (
                        <button
                          key={station.id}
                          type="button"
                          onClick={() => onSelectStation(station.id)}
                          className="w-full py-3 flex items-start justify-between gap-3 text-left hover:bg-slate-50 px-2 -mx-2 rounded-lg transition-colors group"
                        >
                          <div className="space-y-0.5">
                            <p className="text-xs font-mono-tabular font-semibold text-slate-500">
                              {station.code} · {station.locationSummary}
                            </p>
                            <p className="text-sm font-semibold text-slate-900 group-hover:text-sky-800">
                              {station.title}
                            </p>
                          </div>
                          {isDone ? (
                            <CheckCircle2
                              className="w-4 h-4 text-emerald-700 shrink-0 mt-1"
                              aria-label="Đã hoàn thành"
                            />
                          ) : (
                            <MapPin
                              className="w-4 h-4 text-slate-400 group-hover:text-sky-700 shrink-0 mt-1"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenMapWithSector(sectorKey)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors min-h-[42px]"
                >
                  <span>Xem tuyến trên bản đồ GIS</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Modals for Guide & Learning Objectives */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="home-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-medium text-sky-700">
                  Australia Economic Virtual Field Trip
                </p>
                <h3 id="home-modal-title" className="font-display text-2xl font-bold text-slate-900 mt-1">
                  {activeModal === 'guide'
                    ? 'Hướng dẫn thực hiện chuyến thực địa ảo'
                    : 'Mục tiêu học tập môn Địa lí lớp 11'}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Đóng hộp thoại"
                onClick={() => setActiveModal(null)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeModal === 'guide' ? (
              <div className="space-y-4">
                {USAGE_GUIDE_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="flex gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50/70"
                  >
                    <span className="font-mono-tabular text-sm font-bold text-sky-700 shrink-0">
                      {item.step}.
                    </span>
                    <div className="space-y-1">
                      <h4 className="font-semibold text-slate-900 text-sm">{item.title}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {LEARNING_OBJECTIVES.map((obj) => (
                  <div
                    key={obj.code}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1"
                  >
                    <p className="text-xs font-semibold text-emerald-700">{obj.code}</p>
                    <h4 className="font-semibold text-slate-900 text-sm">{obj.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{obj.detail}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end gap-3 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Đóng
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveModal(null);
                  onStartJourney();
                }}
                className="px-5 py-2 rounded-lg bg-sky-700 text-white text-sm font-semibold hover:bg-sky-800"
              >
                Vào Bản đồ Thực địa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
