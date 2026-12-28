import { useEffect, useState } from 'react';
import { ExternalLink, Pause, Play, RotateCcw } from 'lucide-react';
import { FieldStation } from '../types/geography';

interface StationVisualLabProps {
  station: FieldStation;
  sectorColor: string;
}

export function StationVisualLab({ station, sectorColor }: StationVisualLabProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  // Interactive parameter sliders specific to geographic simulations
  const [rainfallFactor, setRainfallFactor] = useState(75); // Station 1
  const [energyYearIdx, setEnergyYearIdx] = useState(3); // Station 6 (0:2017..3:2023)
  const [oceanTempDelta, setOceanTempDelta] = useState(0.8); // Station 9 (+0.4°C to +2.0°C)

  useEffect(() => {
    setActiveStep(0);
    setIsPlaying(true);
  }, [station.id]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % station.visualLabSteps.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isPlaying, station.visualLabSteps.length]);

  const currentStep = station.visualLabSteps[activeStep] ?? station.visualLabSteps[0];

  const energyData = [
    { year: '2017', renew: 17, fossil: 83 },
    { year: '2019', renew: 21, fossil: 79 },
    { year: '2021', renew: 29, fossil: 71 },
    { year: '2023', renew: 35, fossil: 65 },
  ];
  const selectedEnergy = energyData[energyYearIdx] ?? energyData[3];

  const renderAnimatedDiagram = () => {
    // Custom animated geographic process SVGs per station group
    if (station.id === 1) {
      const estimatedYield = Math.round(22 + (rainfallFactor / 100) * 20);
      return (
        <div className="space-y-3">
          <svg
            viewBox="0 0 600 170"
            className="w-full h-40 rounded-xl bg-gradient-to-b from-sky-100 via-sky-50 to-amber-50 border border-slate-200"
            role="img"
            aria-label="Mô phỏng chuỗi sản xuất và xuất khẩu lúa mì Australia"
          >
            {/* Rain clouds */}
            <g opacity={0.35 + (rainfallFactor / 100) * 0.65}>
              <ellipse cx="90" cy="36" rx="42" ry="16" fill="#64748B" />
              <ellipse cx="120" cy="32" rx="30" ry="14" fill="#94A3B8" />
              {[70, 92, 114, 134].map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1="52"
                  x2={x - 5}
                  y2="78"
                  stroke="#0284C7"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
              ))}
            </g>

            {/* Wheat Plains */}
            <path d="M0 120 Q160 105 320 122 L320 170 L0 170 Z" fill="#FDE68A" />
            <path d="M320 122 L600 132 L600 170 L320 170 Z" fill="#BAE6FD" />

            {/* Combine harvester node */}
            <rect
              x={activeStep === 0 ? 75 : activeStep === 1 ? 155 : 210}
              y="100"
              width="44"
              height="22"
              rx="4"
              fill="#B45309"
            />
            <text x="105" y="150" textAnchor="middle" className="fill-amber-950 text-[11px] font-semibold">
              1. Vành đai Wheatbelt
            </text>

            {/* Silo & Rail */}
            <rect x="285" y="78" width="22" height="44" rx="3" fill="#475569" />
            <rect x="310" y="84" width="18" height="38" rx="3" fill="#64748B" />
            <line x1="250" y1="122" x2="430" y2="122" stroke="#334155" strokeWidth="3" />
            <text x="315" y="150" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">
              2. Silo & Đường sắt
            </text>

            {/* Export Ship */}
            <polygon
              points={
                activeStep === 2
                  ? '465,128 550,128 538,142 477,142'
                  : '435,128 520,128 508,142 447,142'
              }
              fill="#0369A1"
            />
            <rect
              x={activeStep === 2 ? 485 : 455}
              y="112"
              width="38"
              height="16"
              rx="2"
              fill="#F59E0B"
            />
            <text x="495" y="158" textAnchor="middle" className="fill-sky-950 text-[11px] font-semibold">
              3. Cảng xuất khẩu (~70%)
            </text>
          </svg>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl p-3">
            <label htmlFor="rain-slider" className="text-xs font-semibold text-slate-800">
              Thử nghiệm lượng mưa vụ đông (ENSO):{' '}
              <span className="font-mono-tabular text-sky-700">{rainfallFactor}%</span>
            </label>
            <input
              id="rain-slider"
              type="range"
              min={25}
              max={100}
              value={rainfallFactor}
              onChange={(e) => setRainfallFactor(Number(e.target.value))}
              className="w-full sm:w-44 accent-sky-700"
            />
            <span className="text-xs font-mono-tabular font-semibold text-emerald-800">
              Ước tính sản lượng: ~{estimatedYield} triệu tấn
            </span>
          </div>
        </div>
      );
    }

    if (station.id === 4) {
      const trainX = activeStep === 0 ? 115 : activeStep === 1 ? 275 : 415;
      return (
        <svg
          viewBox="0 0 600 170"
          className="w-full h-44 rounded-xl bg-gradient-to-b from-amber-50 via-orange-50 to-sky-50 border border-slate-200"
          role="img"
          aria-label="Mô phỏng dây chuyền mỏ Pilbara, đường sắt AutoHaul và cảng Port Hedland"
        >
          {/* Red-ochre terraced mine */}
          <polygon points="15,130 55,68 155,68 185,130" fill="#B45309" opacity="0.25" />
          <polygon points="45,120 75,85 135,85 155,120" fill="#9A3412" opacity="0.55" />
          <text x="100" y="152" textAnchor="middle" className="fill-amber-950 text-[11px] font-semibold">
            Mỏ lộ thiên Pilbara
          </text>

          {/* Heavy haul railway line */}
          <line x1="175" y1="125" x2="455" y2="125" stroke="#334155" strokeWidth="3.5" />
          <g transform={`translate(${trainX}, 105)`}>
            <rect x="0" y="0" width="54" height="16" rx="3" fill="#0F172A" />
            <rect x="58" y="2" width="32" height="14" rx="2" fill="#9A3412" />
            <rect x="94" y="2" width="32" height="14" rx="2" fill="#9A3412" />
          </g>
          <text x="315" y="152" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold">
            Đường sắt tự hành AutoHaul (300–420 km)
          </text>

          {/* Port Hedland bulk ship */}
          <rect x="455" y="122" width="145" height="48" fill="#BAE6FD" />
          <polygon points="478,125 578,125 566,142 490,142" fill="#0369A1" />
          <rect x="498" y="110" width="44" height="15" rx="2" fill="#B45309" />
          <text x="528" y="158" textAnchor="middle" className="fill-sky-950 text-[11px] font-semibold">
            Cảng Port Hedland
          </text>
        </svg>
      );
    }

    if (station.id === 6) {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-emerald-800">Năng lượng tái tạo (Mặt trời, Gió, Thủy điện)</span>
                <span className="font-mono-tabular text-emerald-800">{selectedEnergy.renew}%</span>
              </div>
              <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${selectedEnergy.renew}%` }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-amber-900">Nhiệt điện than đá & khí tự nhiên</span>
                <span className="font-mono-tabular text-amber-900">{selectedEnergy.fossil}%</span>
              </div>
              <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-600 transition-all duration-300"
                  style={{ width: `${selectedEnergy.fossil}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl p-3">
            <label htmlFor="energy-year-slider" className="text-xs font-semibold text-slate-800">
              Mốc năm chuyển dịch điện năng (DCCEEW):{' '}
              <span className="font-mono-tabular text-sky-700">{selectedEnergy.year}</span>
            </label>
            <input
              id="energy-year-slider"
              type="range"
              min={0}
              max={3}
              step={1}
              value={energyYearIdx}
              onChange={(e) => setEnergyYearIdx(Number(e.target.value))}
              className="w-full sm:w-48 accent-emerald-700"
            />
          </div>
        </div>
      );
    }

    if (station.id === 9) {
      const bleachRisk =
        oceanTempDelta >= 1.5
          ? 'Nguy cơ tẩy trắng san hô cao – cần kiểm soát phát thải & bảo tồn'
          : oceanTempDelta >= 1.0
          ? 'Cảnh báo stress nhiệt trung bình – siết quản lí du lịch sinh thái'
          : 'Hệ sinh thái rạn san hô tương đối ổn định';
      return (
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-50 via-sky-50 to-emerald-50 border border-slate-200 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-900">
                Mô phỏng tác động tăng nhiệt độ mặt biển tới Great Barrier Reef:
              </span>
              <span className="font-mono-tabular font-bold text-sky-800">
                +{oceanTempDelta.toFixed(1)}°C
              </span>
            </div>
            <input
              type="range"
              min={0.4}
              max={2.0}
              step={0.2}
              value={oceanTempDelta}
              onChange={(e) => setOceanTempDelta(Number(e.target.value))}
              aria-label="Mức tăng nhiệt độ nước biển giả định"
              className="w-full accent-sky-700"
            />
            <p
              className={`text-xs font-semibold ${
                oceanTempDelta >= 1.5
                  ? 'text-red-700'
                  : oceanTempDelta >= 1.0
                  ? 'text-amber-800'
                  : 'text-emerald-800'
              }`}
            >
              Trạng thái rạn san hô: {bleachRisk}
            </p>
          </div>
        </div>
      );
    }

    // Visual 3-node interactive process diagram for Stations 2, 3, 5, 7, 8
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {station.visualLabSteps.map((st, idx) => {
          const isCurrent = idx === activeStep;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setActiveStep(idx);
                setIsPlaying(false);
              }}
              className={`text-left p-3.5 rounded-xl border transition-all ${
                isCurrent
                  ? 'bg-sky-50 border-sky-300 shadow-xs'
                  : 'bg-slate-50 border-slate-200 opacity-80 hover:opacity-100'
              }`}
            >
              <p className="font-mono-tabular text-[11px] font-bold" style={{ color: sectorColor }}>
                0{idx + 1}. {st.metricValue}
              </p>
              <p className="text-xs font-bold text-slate-900 mt-1">{st.title}</p>
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Mô phỏng trực quan & Tư liệu thực địa
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Theo dõi diễn trình không gian và cơ chế hoạt động kinh tế tại {station.code}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Tạm dừng' : 'Phát diễn trình'}</span>
          </button>
          <button
            type="button"
            aria-label="Phát lại từ đầu"
            onClick={() => {
              setActiveStep(0);
              setIsPlaying(true);
            }}
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Step Selector Progress */}
      <div className="grid grid-cols-3 gap-2">
        {station.visualLabSteps.map((step, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setActiveStep(idx);
              setIsPlaying(false);
            }}
            className={`text-left p-2.5 rounded-xl border text-xs transition-colors ${
              idx === activeStep
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <span className="font-mono-tabular font-bold block">Bước {idx + 1}</span>
            <span className="truncate block mt-0.5">{step.metricLabel}</span>
          </button>
        ))}
      </div>

      {/* Animated Process / Simulation Graphic */}
      {renderAnimatedDiagram()}

      {/* Synchronized Briefing Card */}
      {currentStep && (
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">{currentStep.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{currentStep.caption}</p>
          </div>
          <div className="shrink-0 text-left sm:text-right">
            <p className="text-[11px] text-slate-500">{currentStep.metricLabel}</p>
            <p className="font-mono-tabular text-sm font-bold" style={{ color: sectorColor }}>
              {currentStep.metricValue}
            </p>
          </div>
        </div>
      )}

      {/* Official Video / Portal Reference */}
      <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-slate-900">{station.videoResource.title}</p>
          <p className="text-xs text-slate-500">
            Nguồn chính thống: {station.videoResource.provider}
          </p>
        </div>
        <a
          href={station.videoResource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap self-start sm:self-auto"
        >
          <span>Xem tư liệu gốc</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
