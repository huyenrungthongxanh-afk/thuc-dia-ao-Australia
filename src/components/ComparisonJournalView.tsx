import { useState } from 'react';
import {
  CheckCircle2,
  Download,
  NotebookPen,
  RotateCcw,
} from 'lucide-react';
import {
  FIELD_STATIONS,
  SECTOR_COMPARISON_DATA,
  SECTOR_META,
} from '../data/australiaGeoData';
import { StudentProgressState } from '../types/geography';

interface ComparisonJournalViewProps {
  progress: StudentProgressState;
  onSelectStation: (stationId: number) => void;
  onSaveJournal: (stationId: number, text: string) => void;
  onResetProgress: () => void;
}

type MetricKey = 'gdpShare' | 'laborShare' | 'exportGoodsShare';

export function ComparisonJournalView({
  progress,
  onSelectStation,
  onSaveJournal,
  onResetProgress,
}: ComparisonJournalViewProps) {
  const [selectedMetric, setSelectedMetric] = useState<MetricKey>('gdpShare');
  const [confirmReset, setConfirmReset] = useState(false);

  const completedCount = progress.completedStations.length;
  const answeredQuizCount = Object.keys(progress.quizAnswers).length;
  const correctQuizCount = FIELD_STATIONS.filter(
    (s) => progress.quizAnswers[s.id] === s.quiz.correctIndex
  ).length;
  const journalCount = Object.values(progress.journalEntries).filter(
    (v) => v.trim().length > 0
  ).length;

  const metricMeta: Record<
    MetricKey,
    { label: string; subtitle: string; source: string }
  > = {
    gdpShare: {
      label: 'Tỉ trọng trong GDP (%)',
      subtitle: 'Cơ cấu đóng góp vào tổng sản phẩm quốc nội của 3 khu vực kinh tế',
      source: 'World Bank & ABS National Accounts (2023)',
    },
    laborShare: {
      label: 'Tỉ trọng lao động (%)',
      subtitle: 'Cơ cấu phân bổ lực lượng lao động theo khu vực kinh tế',
      source: 'ABS Labour Force & World Bank (2023)',
    },
    exportGoodsShare: {
      label: 'Tỉ trọng xuất khẩu hàng hóa (%)',
      subtitle: 'Cơ cấu ước tính giá trị xuất khẩu hàng hóa & dịch vụ quy đổi chính',
      source: 'DFAT / ABS Trade in Goods and Services (2023)',
    },
  };

  const handleDownloadReport = () => {
    const lines: string[] = [
      'BÁO CÁO THỰC ĐỊA ẢO – KHÁM PHÁ KINH TẾ AUSTRALIA',
      `Ngày xuất báo cáo: ${new Date().toLocaleDateString('vi-VN')}`,
      `Tiến độ trạm: ${completedCount}/${FIELD_STATIONS.length} trạm đã hoàn thành`,
      `Kết quả trắc nghiệm: ${correctQuizCount}/${answeredQuizCount} câu trả lời đúng`,
      '====================================================================',
      '',
    ];

    FIELD_STATIONS.forEach((st) => {
      const done = progress.completedStations.includes(st.id) ? 'Đã hoàn thành' : 'Chưa hoàn thành';
      const tasksDone = progress.completedTasks[st.id]?.length ?? 0;
      const ans = progress.quizAnswers[st.id];
      const quizStatus =
        ans === undefined
          ? 'Chưa trả lời'
          : ans === st.quiz.correctIndex
          ? 'Trả lời đúng'
          : 'Cần ôn lại';
      const note = progress.journalEntries[st.id]?.trim() || '(Chưa ghi nhật kí)';

      lines.push(`${st.code}: ${st.title}`);
      lines.push(`- Tuyến: ${st.sectorLabel}`);
      lines.push(`- Trạng thái: ${done} | Nhiệm vụ: ${tasksDone}/${st.tasks.length} | Trắc nghiệm: ${quizStatus}`);
      lines.push(`- Nhật kí học sinh:\n  ${note}`);
      lines.push('');
    });

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bao-cao-thuc-dia-kinh-te-australia.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section aria-label="So sánh 3 khu vực kinh tế và nhật kí thực địa" className="space-y-10 pb-16">
      {/* Page Title */}
      <div className="border-b border-slate-200 pb-5 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            So sánh 3 Khu vực Kinh tế & Nhật kí Thực địa
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Tổng hợp vai trò của ba khu vực kinh tế Australia và xuất báo cáo thực địa của học sinh.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadReport}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold transition-colors min-h-[42px] whitespace-nowrap self-start lg:self-auto"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Tải về Báo cáo Thực địa (.txt)</span>
        </button>
      </div>

      {/* Interactive Sector Comparison Chart + Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Biểu đồ so sánh cơ cấu 3 khu vực
            </h2>
            <p className="text-xs text-slate-500">
              {metricMeta[selectedMetric].subtitle} · {metricMeta[selectedMetric].source}
            </p>
          </div>

          {/* Metric Selector Tabs */}
          <div
            role="group"
            aria-label="Chọn tiêu chí so sánh"
            className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200"
          >
            {(Object.keys(metricMeta) as MetricKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedMetric(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  selectedMetric === key
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {metricMeta[key].label}
              </button>
            ))}
          </div>

          {/* Comparative Horizontal Bars */}
          <div className="space-y-4 pt-2">
            {SECTOR_COMPARISON_DATA.map((row) => {
              const value = row[selectedMetric];
              const color = SECTOR_META[row.sector].colorHex;
              return (
                <div key={row.sector} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-900">{row.name}</span>
                    <span className="font-mono-tabular font-bold text-slate-900">
                      {value}%
                    </span>
                  </div>
                  <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${value}%`, backgroundColor: color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
            Nhận xét địa lí: Dù khu vực Nông - lâm - thủy sản chỉ chiếm khoảng 2,5% GDP nhưng đóng góp tỉ trọng xuất khẩu lớn; khu vực Dịch vụ là trụ cột về cả GDP và việc làm tại các đô thị ven biển.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Bảng đối chiếu đặc điểm và nhân tố phân bố
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Khu vực kinh tế</th>
                  <th className="py-3 px-4">Sản phẩm & ngành tiêu biểu</th>
                  <th className="py-3 px-4">Nhân tố tự nhiên & kinh tế - xã hội</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {SECTOR_COMPARISON_DATA.map((row) => (
                  <tr key={row.sector} className="align-top">
                    <td className="py-4 px-4 font-semibold text-slate-900 whitespace-nowrap">
                      <span
                        className="inline-block w-2.5 h-2.5 rounded-full mr-2"
                        style={{ backgroundColor: SECTOR_META[row.sector].colorHex }}
                        aria-hidden="true"
                      />
                      {row.name}
                      <div className="font-mono-tabular text-xs font-normal text-slate-500 mt-1">
                        GDP: {row.gdpShare}% · LĐ: {row.laborShare}%
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-700 leading-relaxed">
                      <p className="font-medium text-slate-900">{row.keyProducts}</p>
                      <p className="text-xs text-slate-500 mt-1">{row.spatialPattern}</p>
                    </td>
                    <td className="py-4 px-4 text-xs text-slate-600 leading-relaxed space-y-1.5">
                      <p>
                        <span className="font-semibold text-slate-800">Tự nhiên:</span>{' '}
                        {row.naturalFactors}
                      </p>
                      <p>
                        <span className="font-semibold text-slate-800">KT-XH:</span>{' '}
                        {row.socioEconomicFactors}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Field Journal & Student Progress Summary */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 flex items-center gap-2">
              <NotebookPen className="w-6 h-6 text-amber-700" aria-hidden="true" />
              Sổ Nhật kí Khảo sát 9 Trạm
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Hoàn thành {completedCount}/9 trạm · Trắc nghiệm đúng {correctQuizCount}/{answeredQuizCount} · Đã ghi {journalCount}/9 nhật kí
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 self-start"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Đặt lại tiến độ thực địa</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-red-700 font-medium">Xóa toàn bộ nhật kí?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700"
              >
                Xác nhận xóa
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700"
              >
                Hủy
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FIELD_STATIONS.map((st) => {
            const done = progress.completedStations.includes(st.id);
            const entry = progress.journalEntries[st.id] ?? '';
            return (
              <div
                key={st.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className="font-mono-tabular font-bold"
                      style={{ color: SECTOR_META[st.sector].colorHex }}
                    >
                      {st.code}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-slate-600">
                      {done ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                          <span className="text-emerald-800">Đã hoàn thành</span>
                        </>
                      ) : (
                        <span>Chưa hoàn thành</span>
                      )}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-slate-900">
                    {st.title}
                  </h3>

                  <textarea
                    rows={3}
                    value={entry}
                    onChange={(e) => onSaveJournal(st.id, e.target.value)}
                    placeholder="Nhập ghi chép thực địa cho trạm này..."
                    aria-label={`Nhật kí ${st.code}`}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-sky-600 focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => onSelectStation(st.id)}
                  className="text-xs font-semibold text-sky-700 hover:text-sky-900 text-left"
                >
                  Mở chi tiết {st.code} →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
