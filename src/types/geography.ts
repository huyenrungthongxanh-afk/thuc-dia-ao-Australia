export enum EconomicSector {
  AGRICULTURE = 'agriculture',
  INDUSTRY = 'industry',
  SERVICES = 'services',
}

export enum AppView {
  HOME = 'home',
  MAP = 'map',
  STATIONS = 'stations',
  LIBRARY = 'library',
  COMPARISON = 'comparison',
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface StationPoint {
  name: string;
  state: string;
  lat: number;
  lng: number;
  role: string;
  fieldNote: string;
  /** Azimuth angle (0-360) in the 360° panorama associated with this sub-location */
  focusAzimuth: number;
}

export interface PanoramaHotspot {
  id: string;
  title: string;
  category: 'Tự nhiên' | 'Sản xuất' | 'Hạ tầng' | 'Bền vững';
  azimuth: number; // 0 to 360 degrees
  elevation: number; // -15 to +15 degrees
  observation: string;
  keyData: string;
}

export interface VisualLabStep {
  title: string;
  caption: string;
  metricLabel: string;
  metricValue: string;
}

export interface StatMetric {
  label: string;
  value: string;
  unit: string;
  source: string;
  year: string;
  note?: string;
}

export interface StationQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StationVideoResource {
  title: string;
  provider: string;
  description: string;
  url: string;
}

export interface FieldStation {
  id: number;
  code: string;
  sector: EconomicSector;
  sectorLabel: string;
  title: string;
  subtitle: string;
  locationSummary: string;
  coordinates: Coordinates;
  subLocations: StationPoint[];
  imageUrl: string;
  imageCaption: string;
  panoramaHotspots: PanoramaHotspot[];
  visualLabSteps: VisualLabStep[];
  videoResource: StationVideoResource;
  overview: string;
  contentSections: {
    heading: string;
    points: string[];
  }[];
  factors: {
    natural: string[];
    socioEconomic: string[];
  };
  stats: StatMetric[];
  chartData: {
    title: string;
    unit: string;
    source: string;
    year: string;
    bars: { label: string; value: number; highlight?: boolean }[];
  };
  tasks: string[];
  quiz: StationQuiz;
  aiSuggestedPrompts: string[];
}

export interface AustraliaStateBoundary {
  code: string;
  nameVi: string;
  nameEn: string;
  capital: string;
  capitalCoords: Coordinates;
  economicHighlight: string;
  polygon: [number, number][];
}

export interface MapZoneOverlay {
  id: string;
  sector: EconomicSector;
  label: string;
  description: string;
  center: Coordinates;
  radiusKm: number;
}

export type LibraryGroupCategory =
  | 'Bản đồ hành chính Australia'
  | 'Bản đồ phân bố nông nghiệp'
  | 'Bản đồ phân bố chăn nuôi'
  | 'Bản đồ lâm nghiệp và thủy sản'
  | 'Bản đồ khoáng sản và công nghiệp'
  | 'Bản đồ giao thông và cảng biển'
  | 'Bản đồ các trung tâm dịch vụ'
  | 'Số liệu GDP và cơ cấu kinh tế'
  | 'Số liệu sản xuất, xuất khẩu nông sản và khoáng sản'
  | 'Hình ảnh các hoạt động kinh tế thực tế';

export interface LibraryResource {
  id: string;
  title: string;
  group: LibraryGroupCategory;
  sector: EconomicSector | 'overview';
  sectorLabel: string;
  mediaType: 'Bản đồ chuyên đề' | 'Bộ số liệu' | 'Tư liệu trực quan' | 'Cổng video tư liệu';
  previewImageUrl: string;
  previewNote: string;
  description: string;
  source: string;
  year: string;
  referenceUrl: string;
  highlights: string[];
}

export interface StudentProgressState {
  completedStations: number[];
  completedTasks: Record<number, number[]>;
  quizAnswers: Record<number, number>;
  journalEntries: Record<number, string>;
  inspectedHotspots?: Record<number, string[]>;
  visitedSubLocations?: Record<number, number[]>;
}

export interface GeoAiMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isError?: boolean;
}
