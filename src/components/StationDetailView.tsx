import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Compass,
  MapPin,
  NotebookPen,
  PlaneTakeoff,
  Square,
  XCircle,
} from 'lucide-react';
import { FIELD_STATIONS, SECTOR_META } from '../data/australiaGeoData';
import { FieldStation } from '../types/geography';
import { Panorama360Viewer } from './Panorama360Viewer';
import { haversineKm, StationFieldMap } from './StationFieldMap';
import { StationVisualLab } from './StationVisualLab';

interface StationDetailViewProps {
  station: FieldStation;
  previousStationId: number | null;
  completedStations: number[];
  completedTasks: number[];
  inspectedHotspotIds: string[];
  visitedSubIndices: number[];
  selectedQuizAnswer: number | undefined;
  journalEntry: string;
  onSelectStation: (stationId: number) => void;
  onToggleTask: (stationId: number, taskIndex: number) => void;
  onInspectHotspot: (stationId: number, hotspotId: string) => void;
  onVisitSubLocation: (stationId: number, subIndex: number) => void;
  onAnswerQuiz: (stationId: number, optionIndex: number) => void;
  onSaveJournal: (stationId: number, text: string) => void;
  onToggleCompleteStation: (stationId: number) => void;
  onAskAiAboutStation: (station: FieldStation) => void;
  onBackToMap: () => void;
}

export function StationDetailView({
  station,
  previousStationId,
  completedStations,
  completedTasks,
  inspectedHotspotIds,
  visitedSubIndices,
  selectedQuizAnswer,
  journalEntry,
  onSelectStation,
  onToggleTask,
  onInspectHotspot,
  onVisitSubLocation,
  onAnswerQuiz,
  onSaveJournal,
  onToggleCompleteStation,
  onAskAiAboutStation,
  onBackToMap,
}: StationDetailViewProps) {
  const [journalDraft, setJournalDraft] = useState(journalEntry);
  const [journalSavedToast, setJournalSavedToast] = useState(false);
  const [journalPanelOpen, setJournalPanelOpen] = useState(Boolean(journalEntry));
  const [activeSubIndex, setActiveSubIndex] = useState(0);
  const [targetAzimuth, setTargetAzimuth] = useState<number | null>(null);
  const [activeGeoTab, setActiveGeoTab] = useState<'content' | 'natural' | 'socio'>('content');

  useEffect(() => {
    setJournalDraft(journalEntry);
    setJournalSavedToast(false);
    setJournalPanelOpen(Boolean(journalEntry));
  }, [station.id, journalEntry]);

  useEffect(() => {
    setActiveSubIndex(0);
    setTargetAzimuth(station.subLocations[0]?.focusAzimuth ?? null);
    setActiveGeoTab('content');
    onVisitSubLocation(station.id, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [station.id]);

  const meta = SECTOR_META[station.sector];
  const isCompleted = completedStations.includes(station.id);
  const maxChartVal = Math.max(...station.chartData.bars.map((b) => b.value), 1);

  const prevStationObj =
    previousStationId && previousStationId !== station.id
      ? FIELD_STATIONS.find((s) => s.id === previousStationId) ?? null
      : null;
  const transitKm = prevStationObj
    ? haversineKm(prevStationObj.coordinates, station.coordinates)
    : null;

  const prevStation = station.id > 1 ? station.id - 1 : null;
  const nextStation = station.id < FIELD_STATIONS.length ? station.id + 1 : null;

  const handleSaveJournal = () => {
    onSaveJournal(station.id, journalDraft.trim());
    setJournalSavedToast(true);
    window.setTimeout(() => setJournalSavedToast(false), 2500);
  };

  const handleQuickAddJournal = (snippet: string) => {
    const nextText = journalDraft.trim() ? `${journalDraft.trim()}\n${snippet}` : snippet;
    setJournalDraft(nextText);
    setJournalPanelOpen(true);
    onSaveJournal(station.id, nextText);
    setJournalSavedToast(true);
    window.setTimeout(() => setJournalSavedToast(false), 2500);
  };

  const handleSelectSubLocation = (idx: number) => {
    setActiveSubIndex(idx);
    const loc = station.subLocations[idx];
    if (loc) {
      setTargetAzimuth(loc.focusAzimuth);
    }
    onVisitSubLocation(station.id, idx);
  };

  return (
    <section aria-label={`Thực địa ảo ${station.code}`} className="space-y-7 pb-16">
      {/* Top 9-Station Stepper + Transit Telemetry */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToMap}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-sky-800 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Quay lại Bản đồ GIS</span>
        </button>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="navigation"
          aria-label="Chọn nhanh 9 trạm"
        >
          {FIELD_STATIONS.map((s) => {
            const active = s.id === station.id;
            const done = completedStations.includes(s.id);
            const secColor = SECTOR_META[s.sector].colorHex;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelectStation(s.id)}
                title={`${s.code}: ${s.title}`}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono-tabular font-semibold transition-colors inline-flex items-center gap-1 whitespace-nowrap ${
                  active
                    ? 'text-white shadow-xs'
                    : done
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
                style={active ? { backgroundColor: secColor } : undefined}
              >
                <span>Trạm {s.id}</span>
                {done && !active && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Expedition Transit Strip */}
      {prevStationObj && transitKm !== null && (
        <div className="bg-sky-50 border border-sky-200 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-sky-950">
          <span className="inline-flex items-center gap-2 font-medium">
            <PlaneTakeoff className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
            <span>
              Vừa di chuyển từ <strong>{prevStationObj.code}</strong> ({prevStationObj.locationSummary}) đến{' '}
              <strong>{station.code}</strong> ({station.locationSummary})
            </span>
          </span>
          <span className="font-mono-tabular font-semibold text-sky-800">
            Cự li di chuyển: ~{transitKm.toLocaleString('vi-VN')} km
          </span>
        </div>
      )}

      {/* Station Title & Action Command Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-mono-tabular font-bold" style={{ color: meta.colorHex }}>
              {station.code}
            </span>
            <span aria-hidden="true">·</span>
            <span>{station.sectorLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              {Math.abs(station.coordinates.lat).toFixed(2)}°N,{' '}
              {station.coordinates.lng.toFixed(2)}°Đ
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight text-balance">
            {station.title}
          </h1>

          <p className="text-sm text-slate-600 flex items-center gap-2">
            <MapPin className="w-4 h-4 shrink-0" style={{ color: meta.colorHex }} />
            <span>{station.locationSummary} — {station.subtitle}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onToggleCompleteStation(station.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors min-h-[42px] whitespace-nowrap ${
              isCompleted
                ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>{isCompleted ? 'Đã hoàn thành trạm' : 'Hoàn thành trạm'}</span>
          </button>

          <button
            type="button"
            onClick={() => setJournalPanelOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 hover:bg-slate-50 min-h-[42px] whitespace-nowrap"
          >
            <NotebookPen className="w-4 h-4 text-amber-700" aria-hidden="true" />
            <span>Ghi nhật kí khảo sát</span>
          </button>

          <button
            type="button"
            onClick={() => onAskAiAboutStation(station)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-sky-200 bg-sky-50 text-sm font-semibold text-sky-900 hover:bg-sky-100 min-h-[42px] whitespace-nowrap"
          >
            <Compass className="w-4 h-4 text-sky-700" aria-hidden="true" />
            <span>Hỏi Geo AI</span>
          </button>
        </div>
      </div>

      {/* HERO STAGE: Interactive 360° Field Panorama Viewer */}
      <Panorama360Viewer
        imageUrl={station.imageUrl}
        imageCaption={station.imageCaption}
        stationTitle={station.title}
        sectorColor={meta.colorHex}
        hotspots={station.panoramaHotspots}
        inspectedHotspotIds={inspectedHotspotIds}
        targetAzimuth={targetAzimuth}
        onInspectHotspot={(hsId) => onInspectHotspot(station.id, hsId)}
        onQuickAddJournal={handleQuickAddJournal}
      />

      {/* Two-Zone Interactive Field Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Visual Simulation Lab + Compact Tabbed Geography Insights + Tasks + Quiz */}
        <div className="lg:col-span-7 space-y-6">
          {/* Interactive Visual Simulation & Documentary Process */}
          <StationVisualLab station={station} sectorColor={meta.colorHex} />

          {/* Concise Tabbed Geographic Analysis (No wall-of-text!) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <h2 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-sky-700" aria-hidden="true" />
                Thông tin địa lí cốt lõi
              </h2>

              <div
                role="tablist"
                aria-label="Phân tích địa lí tại trạm"
                className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeGeoTab === 'content'}
                  onClick={() => setActiveGeoTab('content')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    activeGeoTab === 'content'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Đặc điểm & phân bố
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeGeoTab === 'natural'}
                  onClick={() => setActiveGeoTab('natural')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    activeGeoTab === 'natural'
                      ? 'bg-white text-emerald-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Nhân tố tự nhiên
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeGeoTab === 'socio'}
                  onClick={() => setActiveGeoTab('socio')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    activeGeoTab === 'socio'
                      ? 'bg-white text-sky-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Nhân tố KT-XH
                </button>
              </div>
            </div>

            {activeGeoTab === 'content' && (
              <div className="space-y-4">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {station.overview}
                </p>
                <div className="grid grid-cols-1 gap-4">
                  {station.contentSections.map((sec, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                    >
                      <h3 className="text-sm font-bold text-slate-900">{sec.heading}</h3>
                      <ul className="space-y-1.5 text-sm text-slate-600 leading-relaxed">
                        {sec.points.map((pt, j) => (
                          <li key={j} className="flex items-start gap-2">
                            <span
                              className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                              style={{ backgroundColor: meta.colorHex }}
                              aria-hidden="true"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeGeoTab === 'natural' && (
              <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-2.5">
                <h3 className="text-sm font-bold text-emerald-950">
                  Điều kiện và nhân tố tự nhiên ảnh hưởng
                </h3>
                <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                  {station.factors.natural.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono-tabular font-bold text-emerald-700">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeGeoTab === 'socio' && (
              <div className="p-4 rounded-xl bg-sky-50/50 border border-sky-200 space-y-2.5">
                <h3 className="text-sm font-bold text-sky-950">
                  Điều kiện và nhân tố kinh tế - xã hội ảnh hưởng
                </h3>
                <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
                  {station.factors.socioEconomic.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono-tabular font-bold text-sky-700">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Discovery Tasks Checklist */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Nhiệm vụ khám phá thực địa
              </h2>
              <span className="font-mono-tabular text-xs font-semibold text-slate-600">
                {completedTasks.length}/{station.tasks.length} nhiệm vụ
              </span>
            </div>

            <div className="space-y-2.5">
              {station.tasks.map((task, idx) => {
                const checked = completedTasks.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onToggleTask(station.id, idx)}
                    className={`w-full flex items-start gap-3 p-3.5 rounded-xl border text-left transition-colors ${
                      checked
                        ? 'bg-emerald-50/70 border-emerald-200 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <span className="text-sm leading-relaxed">
                      <span className="font-mono-tabular font-semibold mr-1.5">
                        Nhiệm vụ {idx + 1}:
                      </span>
                      {task}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Field Check Quiz */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Kiểm tra nhanh tại trạm
            </h2>
            <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
              {station.quiz.question}
            </p>

            <div className="space-y-2.5">
              {station.quiz.options.map((opt, idx) => {
                const isSelected = selectedQuizAnswer === idx;
                const isCorrect = idx === station.quiz.correctIndex;
                const hasAnswered = selectedQuizAnswer !== undefined;

                let btnStyle =
                  'bg-white border-slate-200 text-slate-800 hover:border-sky-300 hover:bg-sky-50/40';
                if (hasAnswered) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'bg-red-50 border-red-400 text-red-950';
                  } else {
                    btnStyle = 'bg-slate-50 border-slate-200 text-slate-500';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onAnswerQuiz(station.id, idx)}
                    className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-xl border text-left text-sm transition-colors ${btnStyle}`}
                  >
                    <span>
                      <span className="font-mono-tabular font-semibold mr-2">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {opt}
                    </span>
                    {hasAnswered && isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                        Đúng
                      </span>
                    )}
                    {hasAnswered && isSelected && !isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                        <XCircle className="w-4 h-4" />
                        Chưa đúng
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {selectedQuizAnswer !== undefined && (
              <div
                className={`p-4 rounded-xl border text-sm leading-relaxed ${
                  selectedQuizAnswer === station.quiz.correctIndex
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                <p className="font-semibold mb-1">
                  {selectedQuizAnswer === station.quiz.correctIndex
                    ? 'Nhận định chính xác'
                    : 'Gợi ý điều chỉnh kiến thức'}
                </p>
                <p>{station.quiz.explanation}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Zone: Live Sub-Location Map + Sourced Stats & Charts + Field Journal */}
        <div className="lg:col-span-5 space-y-6">
          <StationFieldMap
            stationCode={station.code}
            stationTitle={station.title}
            sectorColor={meta.colorHex}
            subLocations={station.subLocations}
            activeSubIndex={activeSubIndex}
            visitedSubIndices={visitedSubIndices}
            onSelectSubLocation={handleSelectSubLocation}
          />

          {/* Sourced Statistics & Interactive Bar Chart */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-5">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Số liệu thống kê tham chiếu
            </h2>

            <div className="space-y-3">
              {station.stats.map((st, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-xs font-medium text-slate-600">{st.label}</span>
                    <span className="font-mono-tabular text-base font-bold text-slate-900 shrink-0">
                      {st.value}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                    <span>Đơn vị: {st.unit}</span>
                    <span>
                      Nguồn: {st.source} ({st.year})
                    </span>
                  </div>
                  {st.note && <p className="text-[11px] text-slate-600 pt-1">{st.note}</p>}
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">{station.chartData.title}</h3>
                <p className="text-[11px] text-slate-500">
                  {station.chartData.unit} · Nguồn: {station.chartData.source} ({station.chartData.year})
                </p>
              </div>

              <div className="space-y-2.5">
                {station.chartData.bars.map((bar, idx) => {
                  const pct = Math.max(4, Math.round((bar.value / maxChartVal) * 100));
                  return (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-700 font-medium">{bar.label}</span>
                        <span className="font-mono-tabular font-semibold text-slate-900">
                          {bar.value}%
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: bar.highlight ? meta.colorHex : '#64748B',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Field Journal Editor */}
          {journalPanelOpen && (
            <div className="bg-white rounded-2xl border border-amber-200 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                  <NotebookPen className="w-5 h-5 text-amber-700" aria-hidden="true" />
                  Nhật kí khảo sát – {station.code}
                </h2>
                {journalSavedToast && (
                  <span className="text-xs font-semibold text-emerald-700">Đã lưu nhật kí</span>
                )}
              </div>

              <label htmlFor={`journal-${station.id}`} className="block text-xs text-slate-600">
                Tổng hợp lại điều bạn quan sát được từ toàn cảnh 360°, bản đồ và mô phỏng:
              </label>

              <textarea
                id={`journal-${station.id}`}
                rows={4}
                value={journalDraft}
                onChange={(e) => setJournalDraft(e.target.value)}
                placeholder="Ghi chép thực địa của bạn..."
                className="w-full rounded-xl border border-slate-300 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
              />

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handleSaveJournal}
                  className="px-4 py-2 rounded-lg bg-amber-700 hover:bg-amber-800 text-white text-xs font-semibold transition-colors min-h-[38px]"
                >
                  Lưu vào Nhật kí thực địa
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Prev / Next Expedition Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200">
        {prevStation ? (
          <button
            type="button"
            onClick={() => onSelectStation(prevStation)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50 min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Di chuyển về Trạm {prevStation}</span>
          </button>
        ) : (
          <div />
        )}

        {nextStation ? (
          <button
            type="button"
            onClick={() => onSelectStation(nextStation)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold min-h-[44px]"
          >
            <span>Di chuyển tới Trạm {nextStation}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onToggleCompleteStation(station.id)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold min-h-[44px]"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>{isCompleted ? 'Đã hoàn thành chặng cuối' : 'Hoàn thành trạm cuối'}</span>
          </button>
        )}
      </div>
    </section>
  );
}
