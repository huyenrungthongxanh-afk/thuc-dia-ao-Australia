import { useMemo, useState } from 'react';
import { ExternalLink, Filter, Search, X } from 'lucide-react';
import { LIBRARY_RESOURCES } from '../data/australiaGeoData';
import {
  EconomicSector,
  LibraryGroupCategory,
  LibraryResource,
} from '../types/geography';
import { SafeImage } from './SafeImage';

const LIBRARY_GROUPS: ('all' | LibraryGroupCategory)[] = [
  'all',
  'Bản đồ hành chính Australia',
  'Bản đồ phân bố nông nghiệp',
  'Bản đồ phân bố chăn nuôi',
  'Bản đồ lâm nghiệp và thủy sản',
  'Bản đồ khoáng sản và công nghiệp',
  'Bản đồ giao thông và cảng biển',
  'Bản đồ các trung tâm dịch vụ',
  'Số liệu GDP và cơ cấu kinh tế',
  'Số liệu sản xuất, xuất khẩu nông sản và khoáng sản',
  'Hình ảnh các hoạt động kinh tế thực tế',
];

export function DigitalLibraryView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sectorFilter, setSectorFilter] = useState<'all' | 'overview' | EconomicSector>('all');
  const [groupFilter, setGroupFilter] = useState<'all' | LibraryGroupCategory>('all');
  const [selectedResource, setSelectedResource] = useState<LibraryResource | null>(null);

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LIBRARY_RESOURCES.filter((item) => {
      if (sectorFilter !== 'all' && item.sector !== sectorFilter) return false;
      if (groupFilter !== 'all' && item.group !== groupFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, sectorFilter, groupFilter]);

  return (
    <section aria-label="Phòng tư liệu địa lí" className="space-y-6 pb-16">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Phòng Tư liệu Địa lí Số Australia
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
          Thư viện bản đồ chuyên đề, số liệu thống kê kinh tế và cổng tư liệu hình ảnh - video từ các cơ quan chính thống: ABS, Geoscience Australia, DAFF, World Bank, FAO và UN Tourism.
        </p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-6 relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo tên tư liệu, nguồn (ABS, World Bank, Pilbara, lúa mì...)"
              aria-label="Tìm kiếm tư liệu địa lí"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none"
            />
          </div>

          <div className="lg:col-span-6 flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
            <label htmlFor="library-group-select" className="sr-only">
              Lọc theo nhóm tư liệu
            </label>
            <select
              id="library-group-select"
              value={groupFilter}
              onChange={(e) =>
                setGroupFilter(e.target.value as 'all' | LibraryGroupCategory)
              }
              className="w-full py-2.5 px-3 rounded-xl border border-slate-300 text-sm text-slate-800 bg-white focus:border-sky-600 focus:outline-none"
            >
              {LIBRARY_GROUPS.map((g) => (
                <option key={g} value={g}>
                  {g === 'all' ? 'Tất cả 10 nhóm tư liệu' : g}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Sector Filter Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Phân loại theo khu vực kinh tế"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200"
          >
            {[
              { id: 'all', label: 'Tất cả' },
              { id: 'overview', label: 'Tổng quan & Bản đồ' },
              { id: EconomicSector.AGRICULTURE, label: 'Nông - lâm - thủy sản' },
              { id: EconomicSector.INDUSTRY, label: 'Công nghiệp - xây dựng' },
              { id: EconomicSector.SERVICES, label: 'Dịch vụ' },
            ].map((tab) => {
              const active = sectorFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setSectorFilter(tab.id as 'all' | 'overview' | EconomicSector)
                  }
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-mono-tabular text-slate-500">
            Hiển thị {filteredResources.length}/{LIBRARY_RESOURCES.length} tư liệu
          </p>
        </div>
      </div>

      {/* Resource Grid */}
      {filteredResources.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900">
            Không tìm thấy tư liệu phù hợp
          </p>
          <p className="text-sm text-slate-600">
            Thử xóa bộ lọc nhóm hoặc tìm kiếm bằng từ khóa ngắn hơn như &ldquo;ABS&rdquo;, &ldquo;bản đồ&rdquo;, &ldquo;lúa mì&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSectorFilter('all');
              setGroupFilter('all');
            }}
            className="px-4 py-2 rounded-lg bg-sky-700 text-white text-xs font-semibold hover:bg-sky-800"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 bg-slate-900">
                  <SafeImage
                    src={item.previewImageUrl}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"
                  />
                  <p className="absolute bottom-2.5 left-3.5 right-3.5 text-[11px] text-slate-200">
                    {item.previewNote}
                  </p>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                    <span className="font-semibold text-sky-800">{item.mediaType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.sectorLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{item.year}</span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 space-y-3">
                <p className="text-xs text-slate-500">
                  Nguồn cung cấp: <span className="font-medium text-slate-700">{item.source}</span>
                </p>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedResource(item)}
                    className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50 min-h-[38px]"
                  >
                    Xem tóm tắt tư liệu
                  </button>
                  <a
                    href={item.referenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold min-h-[38px]"
                  >
                    <span>Liên kết gốc</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selectedResource && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lib-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-7 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <p className="text-xs text-slate-500">
                  {selectedResource.group} · {selectedResource.source} · {selectedResource.year}
                </p>
                <h3 id="lib-modal-title" className="font-display text-xl font-bold text-slate-900">
                  {selectedResource.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Đóng cửa sổ tư liệu"
                onClick={() => setSelectedResource(null)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 h-52 bg-slate-900">
              <SafeImage
                src={selectedResource.previewImageUrl}
                alt={selectedResource.title}
                fallbackTitle={selectedResource.title}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-xs text-slate-500">{selectedResource.previewNote}</p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {selectedResource.description}
            </p>

            <div className="space-y-2">
              <h4 className="text-sm font-bold text-slate-900">Điểm dữ liệu nổi bật:</h4>
              <ul className="space-y-1.5 text-sm text-slate-600">
                {selectedResource.highlights.map((h, i) => (
                  <li key={i}>• {h}</li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setSelectedResource(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Đóng
              </button>
              <a
                href={selectedResource.referenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-sky-700 text-white text-sm font-semibold hover:bg-sky-800"
              >
                <span>Truy cập nguồn chính thức</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
