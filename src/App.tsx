import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ComparisonJournalView } from './components/ComparisonJournalView';
import { DigitalLibraryView } from './components/DigitalLibraryView';
import { GeoAiDrawer } from './components/GeoAiDrawer';
import { HomeSection } from './components/HomeSection';
import { InteractiveGisMap } from './components/InteractiveGisMap';
import { StationDetailView } from './components/StationDetailView';
import { TopBar } from './components/TopBar';
import { FIELD_STATIONS } from './data/australiaGeoData';
import {
  AppView,
  EconomicSector,
  FieldStation,
  StudentProgressState,
} from './types/geography';

const STORAGE_KEY = 'aus_field_trip_progress_v1';

const INITIAL_PROGRESS: StudentProgressState = {
  completedStations: [],
  completedTasks: {},
  quizAnswers: {},
  journalEntries: {},
  inspectedHotspots: {},
  visitedSubLocations: {},
};

function loadSavedProgress(): StudentProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgressState>;
    return {
      completedStations: Array.isArray(parsed.completedStations) ? parsed.completedStations : [],
      completedTasks: parsed.completedTasks ?? {},
      quizAnswers: parsed.quizAnswers ?? {},
      journalEntries: parsed.journalEntries ?? {},
      inspectedHotspots: parsed.inspectedHotspots ?? {},
      visitedSubLocations: parsed.visitedSubLocations ?? {},
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>(AppView.HOME);
  const [activeStationId, setActiveStationId] = useState<number>(1);
  const [previousStationId, setPreviousStationId] = useState<number | null>(null);
  const [selectedSectorFilter, setSelectedSectorFilter] = useState<EconomicSector | 'all'>('all');
  const [progress, setProgress] = useState<StudentProgressState>(() => loadSavedProgress());
  const [geoAiOpen, setGeoAiOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const activeStation = useMemo(() => {
    return FIELD_STATIONS.find((s) => s.id === activeStationId) ?? FIELD_STATIONS[0];
  }, [activeStationId]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateView = (view: AppView) => {
    setActiveView(view);
    scrollToTop();
  };

  const handleSelectStationAndOpen = (stationId: number) => {
    if (stationId !== activeStationId) {
      setPreviousStationId(activeStationId);
    }
    setActiveStationId(stationId);
    setActiveView(AppView.STATIONS);
    scrollToTop();
  };

  const handleOpenMapWithSector = (sector: EconomicSector) => {
    setSelectedSectorFilter(sector);
    const firstInSector = FIELD_STATIONS.find((s) => s.sector === sector);
    if (firstInSector) {
      setActiveStationId(firstInSector.id);
    }
    setActiveView(AppView.MAP);
    scrollToTop();
  };

  const handleToggleTask = (stationId: number, taskIndex: number) => {
    setProgress((prev) => {
      const current = prev.completedTasks[stationId] ?? [];
      const exists = current.includes(taskIndex);
      const nextList = exists
        ? current.filter((i) => i !== taskIndex)
        : [...current, taskIndex];
      return {
        ...prev,
        completedTasks: {
          ...prev.completedTasks,
          [stationId]: nextList,
        },
      };
    });
  };

  const handleInspectHotspot = (stationId: number, hotspotId: string) => {
    setProgress((prev) => {
      const map = prev.inspectedHotspots ?? {};
      const current = map[stationId] ?? [];
      if (current.includes(hotspotId)) return prev;
      return {
        ...prev,
        inspectedHotspots: {
          ...map,
          [stationId]: [...current, hotspotId],
        },
      };
    });
  };

  const handleVisitSubLocation = (stationId: number, subIndex: number) => {
    setProgress((prev) => {
      const map = prev.visitedSubLocations ?? {};
      const current = map[stationId] ?? [];
      if (current.includes(subIndex)) return prev;
      return {
        ...prev,
        visitedSubLocations: {
          ...map,
          [stationId]: [...current, subIndex],
        },
      };
    });
  };

  const handleAnswerQuiz = (stationId: number, optionIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [stationId]: optionIndex,
      },
    }));
  };

  const handleSaveJournal = (stationId: number, text: string) => {
    setProgress((prev) => ({
      ...prev,
      journalEntries: {
        ...prev.journalEntries,
        [stationId]: text,
      },
    }));
  };

  const handleToggleCompleteStation = (stationId: number) => {
    setProgress((prev) => {
      const exists = prev.completedStations.includes(stationId);
      const nextCompleted = exists
        ? prev.completedStations.filter((id) => id !== stationId)
        : [...prev.completedStations, stationId].sort((a, b) => a - b);
      return {
        ...prev,
        completedStations: nextCompleted,
      };
    });
  };

  const handleResetProgress = () => {
    setProgress(INITIAL_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleAskAiAboutStation = (station: FieldStation) => {
    setActiveStationId(station.id);
    setQueuedPrompt(
      `Hãy tóm tắt ngắn gọn mối liên hệ giữa điều kiện tự nhiên và phát triển kinh tế tại ${station.code} (${station.title}) kèm gợi ý triển khai nhật kí khảo sát.`
    );
    setGeoAiOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeView={activeView}
        onNavigate={handleNavigateView}
        onOpenAi={() => setGeoAiOpen(true)}
      />

      {activeView !== AppView.HOME && (
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-800">Tiến trình thực địa:</span>
              <span className="font-mono-tabular font-semibold text-sky-800">
                {progress.completedStations.length}/{FIELD_STATIONS.length} trạm hoàn thành
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {FIELD_STATIONS.map((s) => {
                const done = progress.completedStations.includes(s.id);
                const isCurrent = activeView === AppView.STATIONS && activeStationId === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelectStationAndOpen(s.id)}
                    title={`${s.code}: ${s.title}`}
                    className={`w-6 h-6 rounded text-[11px] font-mono-tabular font-semibold transition-colors ${
                      isCurrent
                        ? 'bg-sky-700 text-white'
                        : done
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {s.id}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeView}-${activeView === AppView.STATIONS ? activeStationId : 'view'}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeView === AppView.HOME && (
              <HomeSection
                completedStations={progress.completedStations}
                onStartJourney={() => handleNavigateView(AppView.MAP)}
                onSelectStation={handleSelectStationAndOpen}
                onOpenMapWithSector={handleOpenMapWithSector}
              />
            )}

            {activeView === AppView.MAP && (
              <InteractiveGisMap
                selectedSectorFilter={selectedSectorFilter}
                onSectorFilterChange={setSelectedSectorFilter}
                activeStationId={activeStationId}
                onActiveStationChange={setActiveStationId}
                onEnterStation={handleSelectStationAndOpen}
                completedStations={progress.completedStations}
              />
            )}

            {activeView === AppView.STATIONS && (
              <StationDetailView
                station={activeStation}
                previousStationId={previousStationId}
                completedStations={progress.completedStations}
                completedTasks={progress.completedTasks[activeStation.id] ?? []}
                inspectedHotspotIds={progress.inspectedHotspots?.[activeStation.id] ?? []}
                visitedSubIndices={progress.visitedSubLocations?.[activeStation.id] ?? [0]}
                selectedQuizAnswer={progress.quizAnswers[activeStation.id]}
                journalEntry={progress.journalEntries[activeStation.id] ?? ''}
                onSelectStation={handleSelectStationAndOpen}
                onToggleTask={handleToggleTask}
                onInspectHotspot={handleInspectHotspot}
                onVisitSubLocation={handleVisitSubLocation}
                onAnswerQuiz={handleAnswerQuiz}
                onSaveJournal={handleSaveJournal}
                onToggleCompleteStation={handleToggleCompleteStation}
                onAskAiAboutStation={handleAskAiAboutStation}
                onBackToMap={() => handleNavigateView(AppView.MAP)}
              />
            )}

            {activeView === AppView.LIBRARY && <DigitalLibraryView />}

            {activeView === AppView.COMPARISON && (
              <ComparisonJournalView
                progress={progress}
                onSelectStation={handleSelectStationAndOpen}
                onSaveJournal={handleSaveJournal}
                onResetProgress={handleResetProgress}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="space-y-1">
            <p className="font-semibold text-slate-800">
              Australia Economic Virtual Field Trip – Hành trình Khám phá Kinh tế Ô-xtrây-li-a
            </p>
            <p>
              Học liệu Địa lí lớp 11 THPT · Nguồn tham chiếu: ABS, Geoscience Australia, DAFF, World Bank, FAO, UN Tourism.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigateView(AppView.MAP)}
              className="hover:text-slate-900 font-medium"
            >
              Bản đồ GIS
            </button>
            <button
              type="button"
              onClick={() => handleNavigateView(AppView.LIBRARY)}
              className="hover:text-slate-900 font-medium"
            >
              Phòng tư liệu
            </button>
            <button
              type="button"
              onClick={() => handleNavigateView(AppView.COMPARISON)}
              className="hover:text-slate-900 font-medium"
            >
              Nhật kí thực địa
            </button>
          </div>
        </div>
      </footer>

      <GeoAiDrawer
        isOpen={geoAiOpen}
        onClose={() => setGeoAiOpen(false)}
        activeView={activeView}
        activeStation={activeStation}
        queuedPrompt={queuedPrompt}
        onConsumeQueuedPrompt={() => setQueuedPrompt(null)}
      />
    </div>
  );
}
