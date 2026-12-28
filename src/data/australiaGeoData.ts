import {
  AustraliaStateBoundary,
  EconomicSector,
  FieldStation,
  LibraryResource,
  MapZoneOverlay,
} from '../types/geography';

export const HERO_MEDIA = {
  imageUrl: '/src/assets/images/hero_australia_economy_1794896836554.jpg',
  caption:
    'Ảnh minh họa tổng hợp trực quan: Cảnh quan kinh tế đa dạng của Australia từ vùng đồng bằng lúa mì, mỏ khoáng sản đến đô thị cảng biển.',
};

export const SECTOR_META: Record<
  EconomicSector,
  {
    name: string;
    shortName: string;
    colorHex: string;
    lightBg: string;
    textColor: string;
    borderColor: string;
    routeTitle: string;
    summary: string;
  }
> = {
  [EconomicSector.AGRICULTURE]: {
    name: 'Nông - lâm - thủy sản',
    shortName: 'Khu vực I',
    colorHex: '#047857',
    lightBg: 'bg-emerald-50',
    textColor: 'text-emerald-800',
    borderColor: 'border-emerald-200',
    routeTitle: 'Tuyến 1 · Nông - lâm - thủy sản',
    summary:
      'Sản xuất hàng hóa quy mô lớn, cơ giới hóa cao, nổi bật với lúa mì, len cừu, thịt bò, lâm nghiệp và nuôi trồng thủy sản Tasmania.',
  },
  [EconomicSector.INDUSTRY]: {
    name: 'Công nghiệp - xây dựng',
    shortName: 'Khu vực II',
    colorHex: '#B45309',
    lightBg: 'bg-amber-50',
    textColor: 'text-amber-800',
    borderColor: 'border-amber-200',
    routeTitle: 'Tuyến 2 · Công nghiệp - xây dựng',
    summary:
      'Khai khoáng hiện đại tại Pilbara, công nghiệp chế biến thực phẩm - luyện kim tại các đô thị ven biển và chuyển dịch nhanh sang năng lượng tái tạo.',
  },
  [EconomicSector.SERVICES]: {
    name: 'Dịch vụ',
    shortName: 'Khu vực III',
    colorHex: '#0369A1',
    lightBg: 'bg-sky-50',
    textColor: 'text-sky-800',
    borderColor: 'border-sky-200',
    routeTitle: 'Tuyến 3 · Dịch vụ',
    summary:
      'Trụ cột lớn nhất của GDP với trung tâm tài chính Sydney - Melbourne, mạng lưới cảng biển xuất khẩu, giáo dục đại học và du lịch sinh thái.',
  },
};

export const AUSTRALIA_OVERVIEW = {
  title: 'KHÁM PHÁ KINH TẾ AUSTRALIA',
  subtitle:
    'Chuyến thực địa ảo tương tác dành cho học sinh THPT tìm hiểu cơ cấu, đặc điểm phát triển và phân bố ba khu vực kinh tế của quốc gia châu Đại Dương.',
  area: '7,69 triệu km² (lớn thứ 6 thế giới)',
  population: '~27,1 triệu người (ABS, 2024)',
  gdpNominal: '~1,72 nghìn tỉ USD (World Bank, 2023)',
  currency: 'Đô la Australia (AUD)',
  capital: 'Canberra',
  largestCity: 'Sydney',
  highlights: [
    'Nền kinh tế phát triển cao, có sự gắn kết chặt chẽ giữa tài nguyên thiên nhiên phong phú và công nghệ hiện đại.',
    'Khu vực dịch vụ đóng góp tỉ trọng lớn nhất trong GDP (~65%–70%), trong khi khai khoáng và nông sản là động lực xuất khẩu chủ lực.',
    'Phân bố kinh tế tập trung mạnh ở dải ven biển đông nam, tây nam và các vùng mỏ nội địa giàu khoáng sản.',
  ],
};

export const LEARNING_OBJECTIVES = [
  {
    code: 'Mục tiêu 1',
    title: 'Khái quát nền kinh tế Australia',
    detail:
      'Trình bày được quy mô, đặc điểm nổi bật và vai trò của các khu vực kinh tế trong cơ cấu GDP và xuất khẩu của Australia.',
  },
  {
    code: 'Mục tiêu 2',
    title: 'Phân tích phân bố không gian & nhân tố ảnh hưởng',
    detail:
      'Khai thác bản đồ GIS để xác định vùng sản xuất lúa mì, chăn nuôi, khai khoáng Pilbara, trung tâm công nghiệp, cảng biển và dịch vụ; phân tích tác động của điều kiện tự nhiên và kinh tế - xã hội.',
  },
  {
    code: 'Mục tiêu 3',
    title: 'So sánh ba khu vực kinh tế',
    detail:
      'So sánh được tỉ trọng đóng góp, đặc trưng công nghệ, thị trường xuất khẩu và mối liên kết chuỗi giá trị giữa Nông - lâm - thủy sản, Công nghiệp - xây dựng và Dịch vụ.',
  },
  {
    code: 'Mục tiêu 4',
    title: 'Năng lực số & sử dụng AI có trách nhiệm',
    detail:
      'Đọc và kiểm chứng số liệu từ ABS, Geoscience Australia, DAFF, World Bank; sử dụng Australia Geo AI để đặt câu hỏi gợi mở và tự viết nhật kí thực địa trung thực.',
  },
];

export const USAGE_GUIDE_STEPS = [
  {
    step: '01',
    title: 'Khởi hành & chọn tuyến trên Bản đồ GIS',
    description:
      'Mở Bản đồ Thực địa Ảo Australia để quan sát 6 bang, 2 vùng lãnh thổ, bật/tắt các lớp kinh tế và lọc theo 3 tuyến khảo sát.',
  },
  {
    step: '02',
    title: 'Quan sát thực địa 360° & di chuyển giữa các điểm',
    description:
      'Kéo xoay toàn cảnh 360°, bấm vào các điểm nóng quan sát, chuyển đổi giữa các địa điểm khảo sát trên bản đồ và tương tác với mô phỏng trực quan tại từng trạm.',
  },
  {
    step: '03',
    title: 'Tra cứu Phòng Tư liệu & hỏi Australia Geo AI',
    description:
      'Tìm kiếm bản đồ chuyên đề, số liệu gốc từ ABS/World Bank/Geoscience Australia và trao đổi với trợ lí Geo AI để làm rõ mối liên hệ địa lí.',
  },
  {
    step: '04',
    title: 'Ghi Nhật kí thực địa & xuất báo cáo học tập',
    description:
      'Ghi lại nhận xét cá nhân tại mỗi trạm, đánh dấu hoàn thành trạm và tải xuống toàn bộ Nhật kí khảo sát để nộp cho giáo viên.',
  },
];

export const AUSTRALIA_STATES: AustraliaStateBoundary[] = [
  {
    code: 'WA',
    nameVi: 'Tây Australia',
    nameEn: 'Western Australia',
    capital: 'Perth',
    capitalCoords: { lat: -31.9505, lng: 115.8605 },
    economicHighlight: 'Khai thác quặng sắt Pilbara, vàng, khí tự nhiên và vùng trồng lúa mì lớn nhất cả nước.',
    polygon: [
      [-14.0, 129.0],
      [-31.7, 129.0],
      [-33.8, 121.9],
      [-35.0, 117.9],
      [-34.4, 115.1],
      [-32.0, 115.8],
      [-26.5, 113.5],
      [-21.8, 114.1],
      [-20.3, 118.6],
      [-17.9, 122.2],
      [-14.2, 126.6],
    ],
  },
  {
    code: 'NT',
    nameVi: 'Vùng lãnh thổ Bắc',
    nameEn: 'Northern Territory',
    capital: 'Darwin',
    capitalCoords: { lat: -12.4634, lng: 130.8456 },
    economicHighlight: 'Chăn nuôi bò thịt quảng canh, khai khoáng, cảng Darwin và du lịch sinh thái.',
    polygon: [
      [-14.0, 129.0],
      [-12.4, 130.8],
      [-11.4, 132.5],
      [-12.2, 136.8],
      [-15.8, 136.8],
      [-16.5, 138.0],
      [-26.0, 138.0],
      [-26.0, 129.0],
    ],
  },
  {
    code: 'SA',
    nameVi: 'Nam Australia',
    nameEn: 'South Australia',
    capital: 'Adelaide',
    capitalCoords: { lat: -34.9285, lng: 138.6007 },
    economicHighlight: 'Trồng lúa mì, nho - rượu vang, công nghiệp chế tạo tại Adelaide và dẫn đầu điện gió/mặt trời.',
    polygon: [
      [-26.0, 129.0],
      [-26.0, 141.0],
      [-38.0, 141.0],
      [-37.8, 140.5],
      [-35.6, 138.6],
      [-34.9, 138.5],
      [-33.0, 137.6],
      [-34.7, 135.8],
      [-32.2, 133.6],
      [-31.7, 129.0],
    ],
  },
  {
    code: 'QLD',
    nameVi: 'Queensland',
    nameEn: 'Queensland',
    capital: 'Brisbane',
    capitalCoords: { lat: -27.4698, lng: 153.0251 },
    economicHighlight: 'Đàn bò thịt lớn nhất cả nước, than đá - khí tự nhiên, cảng Brisbane và du lịch Great Barrier Reef.',
    polygon: [
      [-16.5, 138.0],
      [-17.5, 140.8],
      [-10.7, 142.5],
      [-14.6, 145.0],
      [-16.9, 145.8],
      [-19.3, 146.8],
      [-23.4, 150.5],
      [-27.4, 153.1],
      [-28.2, 153.5],
      [-29.0, 149.0],
      [-29.0, 141.0],
      [-26.0, 141.0],
      [-26.0, 138.0],
    ],
  },
  {
    code: 'NSW',
    nameVi: 'New South Wales',
    nameEn: 'New South Wales',
    capital: 'Sydney',
    capitalCoords: { lat: -33.8688, lng: 151.2093 },
    economicHighlight: 'Trung tâm tài chính - thương mại Sydney, cảng Port Botany, nông nghiệp và công nghiệp đa ngành.',
    polygon: [
      [-29.0, 141.0],
      [-29.0, 149.0],
      [-28.2, 153.5],
      [-31.4, 152.9],
      [-32.9, 151.8],
      [-33.9, 151.2],
      [-36.9, 149.9],
      [-37.5, 149.9],
      [-36.1, 146.9],
      [-34.2, 142.1],
      [-34.0, 141.0],
    ],
  },
  {
    code: 'VIC',
    nameVi: 'Victoria',
    nameEn: 'Victoria',
    capital: 'Melbourne',
    capitalCoords: { lat: -37.8136, lng: 144.9631 },
    economicHighlight: 'Trung tâm dịch vụ, giáo dục và công nghiệp chế biến thực phẩm - công nghệ cao Melbourne; chăn nuôi bò sữa.',
    polygon: [
      [-34.0, 141.0],
      [-34.2, 142.1],
      [-36.1, 146.9],
      [-37.5, 149.9],
      [-38.8, 146.4],
      [-37.8, 144.9],
      [-38.4, 142.5],
      [-38.0, 141.0],
    ],
  },
  {
    code: 'TAS',
    nameVi: 'Tasmania',
    nameEn: 'Tasmania',
    capital: 'Hobart',
    capitalCoords: { lat: -42.8821, lng: 147.3272 },
    economicHighlight: 'Lâm nghiệp bền vững, nuôi trồng cá hồi Đại Tây Dương, thủy điện và du lịch sinh thái ôn đới.',
    polygon: [
      [-40.7, 144.7],
      [-41.0, 148.3],
      [-42.9, 147.9],
      [-43.6, 146.8],
      [-42.2, 145.2],
    ],
  },
  {
    code: 'ACT',
    nameVi: 'Lãnh thổ Thủ đô Australia',
    nameEn: 'Australian Capital Territory',
    capital: 'Canberra',
    capitalCoords: { lat: -35.2809, lng: 149.13 },
    economicHighlight: 'Trung tâm hành chính quốc gia, nghiên cứu khoa học và giáo dục đại học chất lượng cao.',
    polygon: [
      [-35.15, 148.95],
      [-35.15, 149.35],
      [-35.55, 149.35],
      [-35.55, 148.95],
    ],
  },
];

export const MAP_ZONE_OVERLAYS: MapZoneOverlay[] = [
  {
    id: 'zone-wheat-wa',
    sector: EconomicSector.AGRICULTURE,
    label: 'Vành đai lúa mì Tây Australia',
    description: 'Vùng trồng lúa mì xuất khẩu lớn nhất Australia với khí hậu Địa Trung Hải ôn hòa và trang trại cơ giới hóa.',
    center: { lat: -31.5, lng: 117.8 },
    radiusKm: 230,
  },
  {
    id: 'zone-livestock-east',
    sector: EconomicSector.AGRICULTURE,
    label: 'Vùng chăn nuôi bò & cừu phía đông',
    description: 'Phân bố rộng tại Queensland, New South Wales và Victoria nhờ đồng cỏ và lưu vực sông Murray - Darling.',
    center: { lat: -28.0, lng: 146.5 },
    radiusKm: 420,
  },
  {
    id: 'zone-pilbara-mining',
    sector: EconomicSector.INDUSTRY,
    label: 'Vùng khoáng sản Pilbara',
    description: 'Trung tâm khai thác quặng sắt hàng đầu thế giới gắn với tuyến đường sắt chuyên dụng ra cảng Port Hedland.',
    center: { lat: -22.2, lng: 118.5 },
    radiusKm: 210,
  },
  {
    id: 'zone-bowen-coal-energy',
    sector: EconomicSector.INDUSTRY,
    label: 'Bể than Bowen & hành lang năng lượng',
    description: 'Khai thác than đá, khí tự nhiên và phát triển điện mặt trời quy mô lớn tại Queensland.',
    center: { lat: -22.8, lng: 148.0 },
    radiusKm: 200,
  },
  {
    id: 'zone-sydney-melbourne-services',
    sector: EconomicSector.SERVICES,
    label: 'Trục dịch vụ Sydney – Canberra – Melbourne',
    description: 'Tập trung các trung tâm tài chính, thương mại quốc tế, cảng container và hệ thống đại học hàng đầu.',
    center: { lat: -35.8, lng: 148.0 },
    radiusKm: 260,
  },
];

export const FIELD_STATIONS: FieldStation[] = [
  {
    id: 1,
    code: 'TRẠM 1',
    sector: EconomicSector.AGRICULTURE,
    sectorLabel: 'Tuyến 1 · Nông - lâm - thủy sản',
    title: 'Nông nghiệp trồng trọt – Vùng trồng lúa mì',
    subtitle: 'Sản xuất nông nghiệp hàng hóa quy mô lớn và công nghệ cao',
    locationSummary: 'Tây Australia (Wheatbelt), Nam Australia & New South Wales',
    coordinates: { lat: -31.65, lng: 117.75 },
    subLocations: [
      {
        name: 'Vùng Wheatbelt (Merredin – Katanning)',
        state: 'Tây Australia',
        lat: -31.48,
        lng: 118.28,
        role: 'Vùng sản xuất và xuất khẩu lúa mì lớn nhất Australia',
        fieldNote:
          'Trang trại diện tích trung bình 3.000–5.000 ha; mưa mùa đông Địa Trung Hải (300–500 mm) phù hợp vụ lúa mì đông; kết nối đường sắt trực tiếp tới cảng ngũ cốc Kwinana.',
        focusAzimuth: 45,
      },
      {
        name: 'Bán đảo Eyre & Mid North',
        state: 'Nam Australia',
        lat: -33.7,
        lng: 136.5,
        role: 'Trồng lúa mì và đại mạch vụ đông - xuân',
        fieldNote:
          'Đất đồng bằng ven vịnh Spencer với canh tác không làm đất (no-till) giúp giữ ẩm và hạn chế xói mòn gió, xuất khẩu qua cảng Port Lincoln và Adelaide.',
        focusAzimuth: 175,
      },
      {
        name: 'Vùng Riverina & Central West',
        state: 'New South Wales',
        lat: -34.28,
        lng: 146.04,
        role: 'Vành đai ngũ cốc gắn với hệ thống tưới lưu vực Murray - Darling',
        fieldNote:
          'Kết hợp canh tác nhờ nước mưa và thủy lợi lưu vực sông Murray - Darling, cung cấp nguyên liệu cho công nghiệp xay xát và xuất khẩu qua cảng Newcastle.',
        focusAzimuth: 295,
      },
    ],
    imageUrl: '/src/assets/images/station_wheat_belt_1794896837043.jpg',
    imageCaption:
      'Cảnh quan 360° tái hiện trực quan: Thu hoạch lúa mì cơ giới hóa trên cánh đồng hàng hóa quy mô lớn kiểu Wheatbelt (Tây Australia).',
    panoramaHotspots: [
      {
        id: 'st1-hs1',
        title: 'Máy gặt đập liên hợp điều hướng GPS',
        category: 'Sản xuất',
        azimuth: 45,
        elevation: -4,
        observation:
          'Hệ thống máy nông nghiệp công suất lớn tích hợp định vị vệ tinh tự động lái theo luống chuẩn đến từng cm, giúp một trang trại hàng nghìn hecta chỉ cần ít nhân lực trực tiếp.',
        keyData: 'Năng suất lao động nông nghiệp thuộc nhóm cao nhất thế giới',
      },
      {
        id: 'st1-hs2',
        title: 'Đồng bằng lượn sóng nhẹ & canh tác giữ ẩm',
        category: 'Tự nhiên',
        azimuth: 175,
        elevation: 2,
        observation:
          'Bề mặt địa hình bằng phẳng thuận lợi cơ giới hóa; tầng gốc rạ được giữ lại trên mặt ruộng (no-till) để giảm bốc hơi nước trong điều kiện khí hậu bán khô hạn.',
        keyData: 'Lượng mưa vùng Wheatbelt phổ biến 300–550 mm/năm',
      },
      {
        id: 'st1-hs3',
        title: 'Đai cây bạch đàn chắn gió & hành lang silo',
        category: 'Bền vững',
        azimuth: 295,
        elevation: 5,
        observation:
          'Các dải rừng bạch đàn được giữ lại dọc ranh giới nông trại giúp chắn gió, ngăn nhiễm mặn đất và bảo vệ đa dạng sinh học vùng đồng bằng.',
        keyData: '~70% sản lượng lúa mì phục vụ xuất khẩu qua cảng chuyên dụng',
      },
    ],
    visualLabSteps: [
      {
        title: 'Giai đoạn 1 · Mưa mùa đông - xuân & gieo trồng chính xác',
        caption:
          'Khối khí ẩm từ Ấn Độ Dương mang mưa vào tây nam từ tháng 5–10; máy gieo hạt GPS định lượng phân bón theo bản đồ đất.',
        metricLabel: 'Mùa sinh trưởng chính',
        metricValue: 'Tháng 5 – Tháng 11',
      },
      {
        title: 'Giai đoạn 2 · Thu hoạch cơ giới hóa quy mô lớn',
        caption:
          'Cuối xuân - đầu hè khô ráo giúp thu hoạch nhanh bằng dàn máy gặt liên hợp và xe trung chuyển hạt ngay trên đồng.',
        metricLabel: 'Sản lượng 2022–2023',
        metricValue: '40,5 triệu tấn (ABARES)',
      },
      {
        title: 'Giai đoạn 3 · Silo thu gom & xuất khẩu cảng biển',
        caption:
          'Lúa mì được phân loại độ đạm tại các trạm silo đường sắt, vận chuyển ra cảng nước sâu Kwinana, Adelaide và Newcastle xuất đi châu Á.',
        metricLabel: 'Tỉ lệ xuất khẩu',
        metricValue: '~70% tổng sản lượng',
      },
    ],
    videoResource: {
      title: 'Kho học liệu & video nông nghiệp chính thống – DAFF / ABARES',
      provider: 'Department of Agriculture, Fisheries and Forestry (Australia)',
      description: 'Cổng tư liệu báo cáo mùa vụ ngũ cốc, công nghệ nông nghiệp chính xác và bản đồ sử dụng đất nông nghiệp.',
      url: 'https://www.agriculture.gov.au/abares/research-topics/agricultural-outlook/wheat',
    },
    overview:
      'Australia là một trong những quốc gia xuất khẩu lúa mì hàng đầu thế giới dù phần lớn nội địa có khí hậu khô hạn. Nhờ tổ chức sản xuất theo mô hình trang trại hàng hóa quy mô lớn kết hợp cơ giới hóa và nông nghiệp chính xác, ngành trồng trọt đạt năng suất lao động rất cao.',
    contentSections: [
      {
        heading: 'Đặc điểm sản xuất và phân bố chủ yếu',
        points: [
          'Lúa mì là cây lương thực quan trọng nhất, tập trung tại “vành đai lúa mì” (Wheatbelt) hình vòng cung ở Tây Australia, Nam Australia, New South Wales và Victoria.',
          'Trang trại có quy mô diện tích rất lớn (thường hàng nghìn hecta), trình độ chuyên môn hóa và cơ giới hóa đồng bộ từ gieo hạt đến thu hoạch.',
        ],
      },
      {
        heading: 'Ứng dụng công nghệ và vai trò xuất khẩu',
        points: [
          'Ứng dụng định vị GPS, bản đồ năng suất, canh tác không làm đất (no-till) để giữ ẩm trong điều kiện lượng mưa thấp và biến động theo chu kì El Niño – La Niña.',
          'Phần lớn sản lượng lúa mì dùng cho xuất khẩu sang châu Á và Trung Đông thông qua mạng lưới cảng ngũ cốc chuyên dụng như Kwinana, Adelaide và Newcastle.',
        ],
      },
    ],
    factors: {
      natural: [
        'Khí hậu cận nhiệt đới Địa Trung Hải và ôn đới ở phía tây nam và đông nam có mưa vào mùa đông - xuân phù hợp sinh trưởng lúa mì.',
        'Địa hình đồng bằng và cao nguyên lượn sóng nhẹ thuận lợi cho máy móc nông nghiệp cỡ lớn.',
        'Thách thức lớn: lượng mưa biến động mạnh, nguy cơ hạn hán và nhiễm mặn đất.',
      ],
      socioEconomic: [
        'Áp dụng mạnh khoa học công nghệ, giống chịu hạn và quản lí dữ liệu trang trại.',
        'Hệ thống đường sắt, kho chứa (silo) và cảng biển xuất khẩu hiện đại.',
        'Nhu cầu nhập khẩu ngũ cốc lớn từ thị trường châu Á - Thái Bình Dương.',
      ],
    },
    stats: [
      {
        label: 'Sản lượng lúa mì (niên vụ 2022–2023)',
        value: '40,5',
        unit: 'triệu tấn',
        source: 'ABARES / DAFF Australian Crop Report',
        year: '2023',
        note: 'Mức sản lượng kỉ lục nhờ điều kiện mưa thuận lợi (biến động 25–40 triệu tấn tùy năm).',
      },
      {
        label: 'Tỉ trọng xuất khẩu so với sản lượng',
        value: '~70%',
        unit: 'tổng sản lượng',
        source: 'ABARES Agricultural Commodities',
        year: '2023',
      },
      {
        label: 'Bang dẫn đầu sản lượng lúa mì',
        value: 'Tây Australia',
        unit: 'bang số 1',
        source: 'Australian Bureau of Statistics (ABS)',
        year: '2023',
      },
    ],
    chartData: {
      title: 'Ước lượng đóng góp sản lượng lúa mì theo các bang trọng điểm (%)',
      unit: '% tổng sản lượng quốc gia (giai đoạn 2022–2023)',
      source: 'ABARES Australian Crop Report',
      year: '2023',
      bars: [
        { label: 'Tây Australia', value: 36, highlight: true },
        { label: 'New South Wales', value: 28 },
        { label: 'Nam Australia', value: 18 },
        { label: 'Victoria', value: 13 },
        { label: 'Queensland', value: 5 },
      ],
    },
    tasks: [
      'Xoay góc nhìn 360° để phát hiện cả 3 điểm quan sát thực địa trên đồng lúa mì Wheatbelt.',
      'Di chuyển lần lượt qua 3 địa điểm khảo sát (Tây Australia, Nam Australia, New South Wales) trên bản đồ trạm.',
      'Chạy mô phỏng chu trình mùa vụ và kiểm chứng tác động của lượng mưa ENSO tới năng suất.',
      'Giải thích vì sao nông nghiệp Australia tạo giá trị xuất khẩu lớn dù tỉ trọng GDP chỉ ~2,5%.',
    ],
    quiz: {
      question:
        'Yếu tố tự nhiên nào lý giải chính xác nhất sự tập trung của “vành đai lúa mì” tại vùng tây nam Tây Australia và đông nam Australia?',
      options: [
        'Khí hậu có lượng mưa tập trung vào mùa đông - xuân và địa hình đồng bằng rộng lớn',
        'Khí hậu xích đạo nóng ẩm quanh năm và đất phù sa châu thổ sông lớn',
        'Lượng mưa trên 2.500 mm/năm ở vùng hoang mạc nội địa',
        'Địa hình núi cao hiểm trở của dãy Trường Sơn Australia',
      ],
      correctIndex: 0,
      explanation:
        'Vành đai lúa mì nằm ở vùng khí hậu Địa Trung Hải (tây nam) và cận nhiệt ẩm/ôn đới chuyển tiếp (đông nam) có mưa mùa vụ phù hợp cùng địa hình bằng phẳng thuận lợi cơ giới hóa.',
    },
    aiSuggestedPrompts: [
      'Vì sao sản lượng lúa mì Australia biến động mạnh giữa các năm?',
      'So sánh vai trò của Tây Australia và New South Wales trong trồng lúa mì.',
      'Gợi ý khung ý viết nhật kí khảo sát Trạm 1.',
    ],
  },
  {
    id: 2,
    code: 'TRẠM 2',
    sector: EconomicSector.AGRICULTURE,
    sectorLabel: 'Tuyến 1 · Nông - lâm - thủy sản',
    title: 'Chăn nuôi – Các vùng nuôi cừu và bò',
    subtitle: 'Chăn nuôi quảng canh kết hợp trang trại công nghệ cao và xuất khẩu len, thịt',
    locationSummary: 'Queensland, New South Wales, Victoria & vùng nội địa',
    coordinates: { lat: -25.8, lng: 145.6 },
    subLocations: [
      {
        name: 'Đồng cỏ nội địa Queensland (Longreach – Charleville)',
        state: 'Queensland',
        lat: -23.44,
        lng: 144.25,
        role: 'Vùng chăn nuôi bò thịt quy mô lớn hàng đầu',
        fieldNote:
          'Các trại chăn nuôi bò thịt rộng hàng chục nghìn hecta ở vùng xavan nhiệt đới - bán khô hạn, dùng giếng khoan từ Bồn địa Nghệ thuật Lớn cấp nước cho đàn gia súc.',
        focusAzimuth: 70,
      },
      {
        name: 'Cao nguyên và đồng bằng New South Wales',
        state: 'New South Wales',
        lat: -32.25,
        lng: 148.6,
        role: 'Trung tâm chăn nuôi cừu Merino lấy lông và cừu thịt',
        fieldNote:
          'Vùng chuyển tiếp giữa đồng cỏ nội địa và sườn tây dãy Trường Sơn Australia có khí hậu khô ráo, rất thích hợp nuôi cừu Merino cho sợi len mịn chất lượng cao.',
        focusAzimuth: 195,
      },
      {
        name: 'Vùng Gippsland & Western District',
        state: 'Victoria',
        lat: -38.1,
        lng: 146.5,
        role: 'Vùng chăn nuôi bò sữa trọng điểm nhờ đồng cỏ ôn đới ẩm',
        fieldNote:
          'Khí hậu ôn đới mát ẩm với lượng mưa đều quanh năm tạo thảm cỏ xanh tốt, giúp Victoria dẫn đầu sản lượng sữa tươi và bơ phô mai xuất khẩu.',
        focusAzimuth: 300,
      },
    ],
    imageUrl: '/src/assets/images/station_sheep_cattle_1794896837459.jpg',
    imageCaption:
      'Cảnh quan 360° tái hiện trực quan: Trang trại chăn thả cừu Merino và bò thịt trên đồng cỏ bán khô hạn Australia.',
    panoramaHotspots: [
      {
        id: 'st2-hs1',
        title: 'Đàn cừu Merino trên đồng cỏ bán khô hạn',
        category: 'Sản xuất',
        azimuth: 70,
        elevation: -5,
        observation:
          'Cừu Merino thích nghi tốt với vùng thảo nguyên khô ráo; được gắn thẻ định danh điện tử (NLIS) để truy xuất nguồn gốc và quản lí sức khỏe đàn.',
        keyData: 'Đàn cừu ~78,8 triệu con · Xuất khẩu len số 1 thế giới (ABS/FAO)',
      },
      {
        id: 'st2-hs2',
        title: 'Đàn bò thịt chăn thả quy mô trang trại lớn',
        category: 'Hạ tầng',
        azimuth: 195,
        elevation: -4,
        observation:
          'Trang trại nội địa sử dụng hàng rào phân khu luân phiên đồng cỏ và điểm uống nước tự động kết nối giếng khoan nước ngầm Bồn địa Nghệ thuật Lớn.',
        keyData: 'Queensland chiếm ~44% đàn bò cả nước',
      },
      {
        id: 'st2-hs3',
        title: 'Dải đồi bạch đàn & thách thức hạn hán',
        category: 'Tự nhiên',
        azimuth: 300,
        elevation: 6,
        observation:
          'Vùng nội địa chịu biến động mưa lớn; khi xảy ra hạn hán kéo dài, trang trại phải giảm đàn hoặc bổ sung thức ăn dự trữ kết hợp giám sát vệ tinh.',
        keyData: 'Theo dõi chỉ số thực vật đồng cỏ bằng ảnh vệ tinh',
      },
    ],
    visualLabSteps: [
      {
        title: 'Phân vùng 1 · Bắc & nội địa Queensland (Bò thịt quảng canh)',
        caption:
          'Nhiệt độ cao, đồng cỏ xavan rộng kết hợp nước ngầm Bồn địa Nghệ thuật Lớn nuôi đàn bò thịt khổng lồ.',
        metricLabel: 'Tỉ trọng đàn bò tại QLD',
        metricValue: '~44% cả nước',
      },
      {
        title: 'Phân vùng 2 · New South Wales & Tây Australia (Cừu Merino)',
        caption:
          'Thảo nguyên bán khô hạn ít bệnh ký sinh trùng, sản xuất len lông cừu mịn và thịt cừu xuất khẩu toàn cầu.',
        metricLabel: 'Quy mô đàn cừu',
        metricValue: '~78,8 triệu con (2023)',
      },
      {
        title: 'Phân vùng 3 · Victoria & ven biển đông nam (Bò sữa)',
        caption:
          'Đồng cỏ ôn đới ẩm mưa đều giúp phát triển trang trại bò sữa thâm canh gắn liền nhà máy chế biến sữa.',
        metricLabel: 'Vùng trọng điểm sữa',
        metricValue: 'Victoria (Gippsland)',
      },
    ],
    videoResource: {
      title: 'Dữ liệu chăn nuôi thịt bò và cừu – Meat & Livestock Australia & ABS',
      provider: 'ABS & Meat & Livestock Australia (MLA)',
      description: 'Tư liệu thống kê quy mô đàn gia súc, bản đồ mật độ chăn nuôi và thị trường xuất khẩu thịt - len.',
      url: 'https://www.abs.gov.au/statistics/industry/agriculture/agricultural-commodities-australia',
    },
    overview:
      'Chăn nuôi là ngành truyền thống lâu đời và tạo nên thương hiệu nông sản toàn cầu của Australia. Sự phân hóa rõ rệt giữa vùng đồng cỏ bán khô hạn nội địa, xavan nhiệt đới phía bắc và đồng cỏ ôn đới ẩm phía đông nam quyết định cấu trúc phân bố đàn cừu và đàn bò.',
    contentSections: [
      {
        heading: 'Phân bố đàn cừu và đàn bò',
        points: [
          'Chăn nuôi cừu (nổi tiếng với giống cừu Merino lấy lông mịn và cừu lấy thịt) tập trung nhiều ở New South Wales, Tây Australia, Victoria và Nam Australia.',
          'Chăn nuôi bò thịt phân bố mạnh ở Queensland (chiếm tỉ trọng đàn bò lớn nhất), Vùng lãnh thổ Bắc và New South Wales; trong khi bò sữa tập trung ở vùng khí hậu mát ẩm như Victoria và Tasmania.',
        ],
      },
      {
        heading: 'Công nghệ quản lí và thách thức khí hậu',
        points: [
          'Các trang trại quy mô hàng chục nghìn hecta sử dụng thẻ định danh điện tử (NLIS), cảm biến nước uống và ảnh vệ tinh để giám sát đồng cỏ.',
          'Hạn hán kéo dài và sóng nhiệt do biến đổi khí hậu ảnh hưởng trực tiếp tới sức tải đồng cỏ và quy mô đàn qua từng chu kì.',
        ],
      },
    ],
    factors: {
      natural: [
        'Diện tích đồng cỏ tự nhiên và bán khô hạn rất rộng lớn ở nội địa và vùng xavan phía bắc.',
        'Nguồn nước ngầm từ Bồn địa Nghệ thuật Lớn (Great Artesian Basin) hỗ trợ nước uống cho gia súc ở vùng khô hạn.',
        'Khí hậu ôn đới ẩm ven biển đông nam thuận lợi cho nuôi bò sữa năng suất cao.',
      ],
      socioEconomic: [
        'Truyền thống lai tạo giống và tiêu chuẩn kiểm dịch, an toàn sinh học nghiêm ngặt.',
        'Hệ thống chế biến thịt, đóng gói lạnh và vận tải xuất khẩu đường biển - hàng không.',
        'Thị trường xuất khẩu rộng lớn tại châu Á, Hoa Kỳ và châu Âu.',
      ],
    },
    stats: [
      {
        label: 'Quy mô đàn cừu Australia',
        value: '~78,8',
        unit: 'triệu con',
        source: 'ABS / Meat & Livestock Australia',
        year: '2023',
      },
      {
        label: 'Quy mô đàn bò (thịt và sữa)',
        value: '~28,0',
        unit: 'triệu con',
        source: 'ABS / Meat & Livestock Australia',
        year: '2023',
      },
      {
        label: 'Vị thế xuất khẩu len lông cừu',
        value: 'Số 1 thế giới',
        unit: '(len thô cao cấp)',
        source: 'FAO / DAFF',
        year: '2023',
      },
    ],
    chartData: {
      title: 'Phân bố tỉ trọng đàn bò và sản xuất sữa theo bang trọng điểm (%)',
      unit: '% đàn bò quốc gia (ước tính phân bố)',
      source: 'ABS Agricultural Commodities / MLA',
      year: '2023',
      bars: [
        { label: 'Queensland (Bò thịt)', value: 44, highlight: true },
        { label: 'New South Wales', value: 19 },
        { label: 'Victoria (Bò sữa & thịt)', value: 14 },
        { label: 'Vùng lãnh thổ Bắc', value: 9 },
        { label: 'Tây Australia & khác', value: 14 },
      ],
    },
    tasks: [
      'Xoay toàn cảnh 360° quan sát đặc điểm đồng cỏ, đàn cừu Merino và bò thịt.',
      'Di chuyển giữa 3 địa điểm (Queensland, New South Wales, Victoria) để so sánh bò thịt – cừu – bò sữa.',
      'Tương tác với mặt cắt phân vùng khí hậu và giải thích vai trò nước ngầm Great Artesian Basin.',
      'Trình bày tác động của hạn hán và giải pháp thích ứng công nghệ số tại trang trại.',
    ],
    quiz: {
      question:
        'Bang nào của Australia dẫn đầu về đàn bò thịt nhờ diện tích đồng cỏ xavan rộng lớn ở vùng nhiệt đới và cận nhiệt?',
      options: ['Tasmania', 'Queensland', 'Nam Australia', 'Lãnh thổ Thủ đô Australia'],
      correctIndex: 1,
      explanation:
        'Queensland sở hữu vùng đồng cỏ xavan và nội địa rộng lớn thích hợp cho chăn nuôi bò thịt quy mô lớn, chiếm tỉ trọng cao nhất đàn bò cả nước.',
    },
    aiSuggestedPrompts: [
      'Phân biệt sự khác nhau về phân bố giữa chăn nuôi cừu và chăn nuôi bò ở Australia.',
      'Bồn địa nước ngầm Great Artesian Basin có ý nghĩa gì với ngành chăn nuôi?',
      'Gợi ý cách phân tích tác động của hạn hán tới đàn gia súc Australia.',
    ],
  },
  {
    id: 3,
    code: 'TRẠM 3',
    sector: EconomicSector.AGRICULTURE,
    sectorLabel: 'Tuyến 1 · Nông - lâm - thủy sản',
    title: 'Lâm nghiệp và thủy sản',
    subtitle: 'Quản lí rừng trồng bền vững và nuôi trồng thủy sản ôn đới tại Tasmania',
    locationSummary: 'Tasmania, Queensland, ven biển phía đông & đông nam',
    coordinates: { lat: -42.15, lng: 146.5 },
    subLocations: [
      {
        name: 'Tasmania (Huon Valley – Macquarie Harbour)',
        state: 'Tasmania',
        lat: -43.05,
        lng: 147.0,
        role: 'Trung tâm nuôi trồng cá hồi Đại Tây Dương và lâm nghiệp gỗ ôn đới',
        fieldNote:
          'Vịnh kín gió nước lạnh (10–17°C), giàu ô-xi hòa tan là điều kiện lý tưởng nuôi cá hồi Đại Tây Dương; đồng thời rừng trồng ôn đới cung cấp gỗ chứng chỉ bền vững.',
        focusAzimuth: 140,
      },
      {
        name: 'Đông Nam Australia (Green Triangle – Gippsland)',
        state: 'Victoria / Nam Australia',
        lat: -37.8,
        lng: 141.2,
        role: 'Vùng rừng trồng sản xuất gỗ mềm (thông) và bạch đàn quy mô lớn',
        fieldNote:
          'Khu vực có lượng mưa ven biển cao (>700 mm/năm) tập trung phần lớn diện tích rừng trồng gỗ xẻ và bột giấy của lục địa.',
        focusAzimuth: 40,
      },
      {
        name: 'Vùng biển Queensland & Bắc Australia',
        state: 'Queensland',
        lat: -18.5,
        lng: 146.5,
        role: 'Khai thác tôm biển và hải sản nhiệt đới có kiểm soát hạn ngạch',
        fieldNote:
          'Vùng biển ấm nhiệt đới khai thác tôm biển và nuôi tôm sú ven bờ, áp dụng kiểm soát hạn ngạch (ITQ) nhằm bảo vệ hệ sinh thái rạn san hô.',
        focusAzimuth: 265,
      },
    ],
    imageUrl: '/src/assets/images/station_forestry_tasmania_1794896837948.jpg',
    imageCaption:
      'Cảnh quan 360° tái hiện trực quan: Vịnh biển ôn đới Tasmania với hệ thống lồng tròn nuôi cá hồi và đồi rừng trồng ven bờ.',
    panoramaHotspots: [
      {
        id: 'st3-hs1',
        title: 'Hệ thống lồng tròn nuôi cá hồi ngoài khơi',
        category: 'Sản xuất',
        azimuth: 140,
        elevation: -6,
        observation:
          'Các lồng lưới nổi đường kính lớn đặt ở vùng nước sâu chảy lưu thông, tích hợp camera và cảm biến cho ăn tự động để tránh dư thừa thức ăn.',
        keyData: 'Nuôi trồng thủy sản chiếm ~56% tổng giá trị thủy sản',
      },
      {
        id: 'st3-hs2',
        title: 'Vành đai rừng trồng thương mại trên sườn núi',
        category: 'Bền vững',
        azimuth: 40,
        elevation: 4,
        observation:
          'Australia chuyển trọng tâm khai thác gỗ sang 1,8 triệu ha rừng trồng chu kì luân canh nhằm giảm áp lực khai thác lên rừng tự nhiên bản địa.',
        keyData: 'Tổng diện tích rừng: 134 triệu ha (DAFF, 2023)',
      },
      {
        id: 'st3-hs3',
        title: 'Vịnh kín gió & dòng hải lưu lạnh phía nam',
        category: 'Tự nhiên',
        azimuth: 265,
        elevation: 1,
        observation:
          'Địa hình bờ biển khúc khuỷu tạo các vịnh sâu chắn sóng và nguồn nước mát từ Nam Đại Dương hỗ trợ nuôi trồng thủy sản giá trị cao.',
        keyData: 'Vùng EEZ biển Australia rộng hơn 8 triệu km²',
      },
    ],
    visualLabSteps: [
      {
        title: 'Bước 1 · Bảo vệ rừng tự nhiên & phát triển rừng trồng',
        caption:
          '134 triệu ha rừng tự nhiên được bảo tồn nghiêm ngặt; nguồn gỗ xây dựng và bột giấy lấy chủ yếu từ 1,8 triệu ha rừng trồng phía đông nam và Tasmania.',
        metricLabel: 'Rừng trồng thương mại',
        metricValue: '~1,8 triệu ha',
      },
      {
        title: 'Bước 2 · Nuôi cá hồi công nghệ cao tại Tasmania',
        caption:
          'Nhờ nước biển lạnh sạch, Tasmania sản xuất phần lớn cá hồi nuôi toàn quốc với hệ thống giám sát môi trường đáy biển theo thời gian thực.',
        metricLabel: 'Tỉ trọng nuôi trồng',
        metricValue: '~56% giá trị thủy sản',
      },
      {
        title: 'Bước 3 · Khai thác biển kiểm soát hạn ngạch (ITQ)',
        caption:
          'Tôm hùm đá, bào ngư và tôm biển được phân bổ hạn ngạch đánh bắt theo trữ lượng sinh học bền vững để giữ ổn định nguồn lợi lâu dài.',
        metricLabel: 'Đặc quyền kinh tế biển',
        metricValue: '>8 triệu km² EEZ',
      },
    ],
    videoResource: {
      title: 'Thống kê rừng và thủy sản quốc gia – ABARES Forestry & Fisheries',
      provider: 'Department of Agriculture, Fisheries and Forestry (DAFF)',
      description: 'Báo cáo hiện trạng rừng quốc gia, sản lượng gỗ trồng và số liệu khai thác - nuôi trồng thủy sản.',
      url: 'https://www.agriculture.gov.au/abares/research-topics/fisheries',
    },
    overview:
      'Mặc dù là lục địa có tỉ lệ đất khô hạn cao, dải ven biển ẩm phía đông, đông nam và đảo Tasmania của Australia lại phát triển mạnh lâm nghiệp bền vững và ngành thủy sản giá trị cao, đặc biệt là nghề nuôi cá hồi Đại Tây Dương tại vùng nước mát Tasmania.',
    contentSections: [
      {
        heading: 'Tài nguyên rừng và chuyển dịch sang rừng trồng',
        points: [
          'Tổng diện tích rừng khoảng 134 triệu ha (chiếm ~17% diện tích đất liền), chủ yếu là rừng bạch đàn (eucalyptus) và keo bản địa.',
          'Sản xuất gỗ công nghiệp hiện nay dựa chủ yếu vào khoảng 1,8 triệu ha rừng trồng thương mại ở đông nam lục địa, Tasmania và tây nam Tây Australia nhằm bảo vệ rừng tự nhiên.',
        ],
      },
      {
        heading: 'Khai thác biển và nuôi trồng thủy sản giá trị cao',
        points: [
          'Vùng đặc quyền kinh tế biển (EEZ) rộng trên 8 triệu km² với nguồn lợi tôm hùm đá, bào ngư, cá ngừ và tôm biển có quản lí hạn ngạch chặt chẽ.',
          'Nuôi trồng thủy sản tăng trưởng nhanh, dẫn đầu là nuôi cá hồi Đại Tây Dương tại vùng nước lạnh, sạch ở Tasmania, đóng góp tỉ trọng giá trị lớn nhất của thủy sản toàn quốc.',
        ],
      },
    ],
    factors: {
      natural: [
        'Khí hậu ôn đới hải dương ở Tasmania và đông nam có lượng mưa cao, thuận lợi cho rừng phát triển và tạo vùng nước biển lạnh sạch cho cá hồi.',
        'Đường bờ biển dài, nhiều vịnh kín gió cùng vùng đặc quyền kinh tế biển rộng lớn.',
      ],
      socioEconomic: [
        'Chính sách quản lí hạn ngạch khai thác (ITQ) và chứng chỉ rừng bền vững quốc tế.',
        'Công nghệ nuôi biển công nghiệp hiện đại, kiểm soát môi trường nước và chế biến sâu phục vụ thị trường nội địa và xuất khẩu.',
      ],
    },
    stats: [
      {
        label: 'Tổng diện tích rừng Australia',
        value: '134',
        unit: 'triệu ha (~17% diện tích)',
        source: "DAFF Australia's State of the Forests",
        year: '2023',
      },
      {
        label: 'Diện tích rừng trồng thương mại',
        value: '~1,8',
        unit: 'triệu ha',
        source: 'ABARES Forest & Wood Products',
        year: '2023',
      },
      {
        label: 'Vùng dẫn đầu nuôi cá hồi',
        value: 'Tasmania',
        unit: 'đóng góp chính nuôi trồng',
        source: 'ABARES Fisheries & Aquaculture Statistics',
        year: '2023',
      },
    ],
    chartData: {
      title: 'Cơ cấu giá trị sản xuất thủy sản Australia theo nhóm chính (%)',
      unit: '% tổng giá trị sản xuất (ước lượng theo nhóm chính)',
      source: 'ABARES Australian Fisheries & Aquaculture Statistics',
      year: '2023',
      bars: [
        { label: 'Nuôi trồng thủy sản (chủ yếu cá hồi)', value: 56, highlight: true },
        { label: 'Khai thác giáp xác (tôm hùm, tôm)', value: 24 },
        { label: 'Khai thác cá biển tự nhiên', value: 14 },
        { label: 'Nhuyễn thể (bào ngư, hàu)', value: 6 },
      ],
    },
    tasks: [
      'Xoay 360° tại vịnh Tasmania để quan sát lồng nuôi cá hồi, vùng vịnh kín gió và đồi rừng trồng.',
      'Di chuyển giữa 3 vùng khảo sát (Tasmania, Green Triangle, Queensland) để phân biệt thủy sản ôn đới và nhiệt đới.',
      'Quan sát mô phỏng quy trình rừng trồng luân canh & hạn ngạch đánh bắt biển ITQ.',
      'Đề xuất 2–3 giải pháp khai thác tài nguyên rừng và biển bền vững.',
    ],
    quiz: {
      question:
        'Vì sao bang đảo Tasmania trở thành trung tâm nuôi trồng cá hồi Đại Tây Dương hàng đầu của Australia?',
      options: [
        'Nằm ở vĩ độ ôn đới có vùng vịnh kín gió, nước biển mát, sạch và quản lí môi trường nghiêm ngặt',
        'Có dòng biển nóng xích đạo chảy sát bờ quanh năm',
        'Là khu vực hoang mạc khô nóng nhất lục địa Australia',
        'Có trữ lượng quặng sắt lộ thiên ven biển lớn nhất thế giới',
      ],
      correctIndex: 0,
      explanation:
        'Tasmania nằm ở phía nam với khí hậu ôn đới hải dương, các vịnh sâu nước mát và sạch rất thích hợp cho sinh trưởng của cá hồi Đại Tây Dương.',
    },
    aiSuggestedPrompts: [
      'Vì sao Australia chuyển hướng mạnh từ khai thác rừng tự nhiên sang rừng trồng?',
      'Giải thích sự khác nhau giữa thủy sản Tasmania và thủy sản Queensland.',
      'Đề xuất giải pháp phát triển nuôi trồng thủy sản bền vững.',
    ],
  },
  {
    id: 4,
    code: 'TRẠM 4',
    sector: EconomicSector.INDUSTRY,
    sectorLabel: 'Tuyến 2 · Công nghiệp - xây dựng',
    title: 'Khai thác khoáng sản – Vùng Pilbara',
    subtitle: 'Trung tâm quặng sắt hàng đầu thế giới và chuỗi logistics mỏ – đường sắt – cảng biển',
    locationSummary: 'Vùng Pilbara, bang Tây Australia',
    coordinates: { lat: -22.3, lng: 118.6 },
    subLocations: [
      {
        name: 'Khu mỏ Newman & Tom Price (Hamersley Range)',
        state: 'Tây Australia',
        lat: -22.69,
        lng: 117.79,
        role: 'Các đại mỏ khai thác quặng sắt lộ thiên hàm lượng cao',
        fieldNote:
          'Nằm trên dãy Hamersley giàu đá quặng sắt thời tiền Cambri; sử dụng xe ben tự hành tải trọng trên 200 tấn điều khiển từ trung tâm tại Perth.',
        focusAzimuth: 120,
      },
      {
        name: 'Cảng xuất khẩu Port Hedland',
        state: 'Tây Australia',
        lat: -20.31,
        lng: 118.58,
        role: 'Cảng xuất khẩu hàng rời khối lượng lớn nhất Australia',
        fieldNote:
          'Điểm cuối của tuyến đường sắt chở quặng dài hơn 300–400 km; bốc xếp hơn 560 triệu tấn hàng rời mỗi năm lên tàu biển cỡ lớn đi Đông Á.',
        focusAzimuth: 245,
      },
      {
        name: 'Cảng Dampier & Karratha',
        state: 'Tây Australia',
        lat: -20.66,
        lng: 116.71,
        role: 'Cửa ngõ xuất khẩu quặng sắt và khí tự nhiên hóa lỏng (LNG)',
        fieldNote:
          'Kết hợp xuất khẩu quặng sắt từ cụm mỏ phía tây Pilbara và chế biến khí tự nhiên hóa lỏng (LNG) từ thềm lục địa tây bắc.',
        focusAzimuth: 30,
      },
    ],
    imageUrl: '/src/assets/images/station_pilbara_mining_1794896838252.jpg',
    imageCaption:
      'Cảnh quan 360° tái hiện trực quan: Mỏ lộ thiên bậc thang vùng đất đỏ Pilbara gắn kết tuyến đường sắt chở quặng.',
    panoramaHotspots: [
      {
        id: 'st4-hs1',
        title: 'Tầng khai thác lộ thiên hình bậc thang',
        category: 'Sản xuất',
        azimuth: 120,
        elevation: -4,
        observation:
          'Thân quặng sắt nằm nông trên cao nguyên bán hoang mạc cho phép khai thác lộ thiên quy mô khổng lồ với chi phí khai thác trên tấn quặng rất thấp.',
        keyData: 'Australia chiếm ~37% sản lượng quặng sắt toàn cầu',
      },
      {
        id: 'st4-hs2',
        title: 'Tuyến đường sắt chuyên dụng tải trọng nặng',
        category: 'Hạ tầng',
        azimuth: 245,
        elevation: -5,
        observation:
          'Đoàn tàu chở quặng tự động (AutoHaul) dài hơn 2,5 km vận chuyển liên tục từ vùng mỏ nội địa thẳng ra các cầu cảng Port Hedland và Dampier.',
        keyData: '>560 triệu tấn/năm qua cảng Port Hedland (BITRE)',
      },
      {
        id: 'st4-hs3',
        title: 'Cao nguyên đá cổ & phục hồi hoàn thổ',
        category: 'Bền vững',
        azimuth: 30,
        elevation: 4,
        observation:
          'Bãi thải mỏ được quy hoạch tạo tầng và phủ lớp đất mặt tái trồng thực vật bản địa vùng Pilbara sau khi kết thúc vòng đời khai thác.',
        keyData: 'Khai khoáng đóng góp ~12% GDP (ABS, 2023)',
      },
    ],
    visualLabSteps: [
      {
        title: 'Khâu 1 · Khai thác lộ thiên & nghiền sàng tại mỏ',
        caption:
          'Xe tải tự hành và máy xúc thủy lực khai thác quặng sắt hàm lượng cao (>60% Fe) trên dãy Hamersley, nghiền sàng ngay tại bãi mỏ.',
        metricLabel: 'Thị phần toàn cầu',
        metricValue: '~37% quặng sắt (#1)',
      },
      {
        title: 'Khâu 2 · Đường sắt tự hành AutoHaul 300–420 km',
        caption:
          'Đoàn tàu 240+ toa chạy trên tuyến đường sắt riêng biệt nối mỏ nội địa tới bờ biển tây bắc, giảm tối đa chi phí vận tải nội địa.',
        metricLabel: 'Chiều dài đoàn tàu',
        metricValue: '~2,5 km / chuyến',
      },
      {
        title: 'Khâu 3 · Cảng nước sâu Port Hedland & Dampier',
        caption:
          'Hệ thống băng tải công suất hàng nghìn tấn/giờ rót quặng trực tiếp xuống tàu trọng tải 200.000+ DWT xuất khẩu sang châu Á.',
        metricLabel: 'Lưu lượng Port Hedland',
        metricValue: '>560 triệu tấn/năm',
      },
    ],
    videoResource: {
      title: 'Bản đồ và tài nguyên khoáng sản quốc gia – Geoscience Australia',
      provider: 'Geoscience Australia',
      description: 'Cổng dữ liệu địa chất, trữ lượng quặng sắt, vàng, bô-xít, lithium và hạ tầng mỏ trên toàn Australia.',
      url: 'https://www.ga.gov.au/scientific-topics/minerals',
    },
    overview:
      'Vùng Pilbara thuộc Tây Australia là biểu tượng của ngành công nghiệp khai khoáng hiện đại Australia. Không chỉ sở hữu trữ lượng quặng sắt khổng lồ, nơi đây còn vận hành hệ thống xe tải tự hành, tuyến đường sắt chuyên dụng dài hàng trăm kilômét và các cảng biển nước sâu.',
    contentSections: [
      {
        heading: 'Khoáng sản chủ lực và công nghệ khai thác',
        points: [
          'Quặng sắt Pilbara có hàm lượng sắt cao và thuận lợi khai thác lộ thiên. Ngoài ra Australia còn đứng đầu hoặc nhóm đầu thế giới về bô-xít, lithium, vàng và than đá.',
          'Công nghệ tự động hóa phát triển vượt bậc: xe tải mỏ không người lái, giàn khoan điều khiển từ xa từ trung tâm vận hành đặt tại Perth (cách hơn 1.200 km).',
        ],
      },
      {
        heading: 'Liên kết mỏ – đường sắt – cảng biển và phát triển bền vững',
        points: [
          'Các tuyến đường sắt hạng nặng chuyên dụng nối thẳng từ mỏ nội địa (Newman, Tom Price) tới cảng Port Hedland và Dampier để xuất khẩu sang Đông Á.',
          'Thách thức đặt ra là phục hồi môi trường sau khai thác, giảm phát thải carbon và bảo tồn di sản văn hóa bản địa.',
        ],
      },
    ],
    factors: {
      natural: [
        'Nền khiên cổ Tây Australia chứa các tầng đá cổ giàu quặng sắt, vàng, niken và lithium.',
        'Địa hình bán hoang mạc ít dân cư thuận lợi cho mở rộng mỏ lộ thiên và xây dựng đường sắt thẳng.',
      ],
      socioEconomic: [
        'Vốn đầu tư lớn, công nghệ tự động hóa và quản trị chuỗi cung ứng khép kín.',
        'Nhu cầu nguyên liệu luyện thép khổng lồ từ các nền kinh tế công nghiệp châu Á.',
        'Hệ thống cảng nước sâu chuyên dụng tại bờ biển tây bắc.',
      ],
    },
    stats: [
      {
        label: 'Thị phần sản lượng quặng sắt toàn cầu',
        value: '~37%',
        unit: 'đứng số 1 thế giới',
        source: 'Geoscience Australia / USGS',
        year: '2023',
      },
      {
        label: 'Đóng góp của khai khoáng vào GDP',
        value: '~12%',
        unit: '% GDP danh nghĩa',
        source: 'ABS National Accounts',
        year: '2023',
      },
      {
        label: 'Khối lượng hàng xuất qua Port Hedland',
        value: '>560',
        unit: 'triệu tấn/năm',
        source: 'BITRE Australian Sea Freight',
        year: '2023',
      },
    ],
    chartData: {
      title: 'Vị thế khoáng sản chủ lực của Australia trên thế giới (thứ hạng sản lượng)',
      unit: 'Thị phần sản lượng toàn cầu (%)',
      source: 'Geoscience Australia – Identified Mineral Resources',
      year: '2023',
      bars: [
        { label: 'Lithium (vị trí #1)', value: 47, highlight: true },
        { label: 'Quặng sắt (vị trí #1)', value: 37, highlight: true },
        { label: 'Bô-xít (vị trí #1)', value: 26 },
        { label: 'Vàng (nhóm đầu)', value: 10 },
      ],
    },
    tasks: [
      'Xoay 360° tại đại mỏ Pilbara để kiểm tra khu khai thác bậc thang, đường sắt chuyên dụng và hoàn thổ.',
      'Di chuyển từ mỏ Newman/Tom Price ra cảng Port Hedland và Dampier trên bản đồ trạm.',
      'Theo dõi mô phỏng dây chuyền Mỏ → Đường sắt AutoHaul → Cảng nước sâu.',
      'Đánh giá vai trò của khai khoáng đối với xuất khẩu và yêu cầu phát triển bền vững.',
    ],
    quiz: {
      question:
        'Nhân tố quyết định giúp quặng sắt khai thác sâu trong nội địa Pilbara được xuất khẩu với chi phí cạnh tranh ra thị trường thế giới là gì?',
      options: [
        'Hệ thống đường sắt hạng nặng chuyên dụng nối thẳng từ mỏ ra các cảng nước sâu như Port Hedland',
        'Vận chuyển bằng đường sông quanh năm qua vùng trung tâm lục địa',
        'Vận chuyển toàn bộ bằng đường hàng không từ mỏ ra cảng',
        'Tiêu thụ toàn bộ ngay tại vùng hoang mạc nội địa',
      ],
      correctIndex: 0,
      explanation:
        'Các tuyến đường sắt chuyên dụng tải trọng lớn kết nối đồng bộ mỏ lộ thiên với cảng nước sâu Port Hedland và Dampier giúp giảm mạnh chi phí logistics hàng rời.',
    },
    aiSuggestedPrompts: [
      'Phân tích mối liên kết giữa vùng mỏ Pilbara và cảng Port Hedland.',
      'Vì sao ngành khai khoáng chiếm tỉ trọng lớn trong xuất khẩu nhưng sử dụng ít lao động trực tiếp?',
      'Gợi ý cách đánh giá tác động môi trường của khai thác mỏ lộ thiên.',
    ],
  },
  {
    id: 5,
    code: 'TRẠM 5',
    sector: EconomicSector.INDUSTRY,
    sectorLabel: 'Tuyến 2 · Công nghiệp - xây dựng',
    title: 'Công nghiệp chế biến và chế tạo',
    subtitle: 'Chế biến thực phẩm, luyện kim, hóa chất và chế tạo tại các đô thị ven biển',
    locationSummary: 'Sydney, Melbourne, Brisbane & Adelaide',
    coordinates: { lat: -36.8, lng: 147.2 },
    subLocations: [
      {
        name: 'Hành lang công nghiệp Sydney – Newcastle – Wollongong',
        state: 'New South Wales',
        lat: -33.87,
        lng: 151.1,
        role: 'Chế biến thực phẩm, hóa chất, thiết bị y tế và luyện kim',
        fieldNote:
          'Vùng công nghiệp lâu đời nhất, gắn kết cảng biển Port Botany/Newcastle với luyện thép Wollongong và khu công nghệ chế biến dược phẩm - thực phẩm Tây Sydney.',
        focusAzimuth: 55,
      },
      {
        name: 'Vùng đô thị Melbourne – Geelong',
        state: 'Victoria',
        lat: -37.82,
        lng: 144.95,
        role: 'Trung tâm chế biến thực phẩm - đồ uống, dược phẩm và cơ khí chính xác',
        fieldNote:
          'Tập trung nhiều nhà máy chế biến sữa, ngũ cốc, đồ uống và thiết bị công nghệ cao gần cảng Melbourne cùng hệ thống đại học nghiên cứu.',
        focusAzimuth: 185,
      },
      {
        name: 'Brisbane – Gladstone & Adelaide',
        state: 'QLD / Nam Australia',
        lat: -27.47,
        lng: 153.02,
        role: 'Luyện nhôm, chế biến nông sản và đóng tàu - thiết bị quốc phòng',
        fieldNote:
          'Gladstone luyện alumin và nhôm từ bô-xít; Adelaide nổi bật với chế biến rượu vang, công nghiệp đóng tàu và thiết bị điện tử chính xác.',
        focusAzimuth: 300,
      },
    ],
    imageUrl: '/src/assets/images/station_manufacturing_plant_1794897588546.jpg',
    imageCaption:
      'Cảnh quan 360° tái hiện trực quan: Khu công nghiệp chế biến thực phẩm và sản xuất công nghệ sạch tại hành lang đô thị Melbourne.',
    panoramaHotspots: [
      {
        id: 'st5-hs1',
        title: 'Tổ hợp chế biến thực phẩm - đồ uống tự động hóa',
        category: 'Sản xuất',
        azimuth: 55,
        elevation: -4,
        observation:
          'Chế biến thực phẩm là ngành chế tạo lớn nhất Australia (~28% giá trị chế tạo), nâng cao giá trị cho thịt bò, sữa, lúa mì trước khi xuất khẩu.',
        keyData: '>25% giá trị toàn ngành công nghiệp chế tạo (ABS)',
      },
      {
        id: 'st5-hs2',
        title: 'Bãi trung chuyển logistics đường bộ & đường sắt',
        category: 'Hạ tầng',
        azimuth: 185,
        elevation: -3,
        observation:
          'Các khu công nghiệp đặt gần trục cao tốc, đường sắt và cảng container để rút ngắn thời gian đưa hàng tới thị trường tiêu thụ đô thị và xuất khẩu.',
        keyData: 'NSW & Victoria chiếm ~60% sản lượng chế tạo',
      },
      {
        id: 'st5-hs3',
        title: 'Khu công nghiệp xanh & điện mặt trời mái nhà xưởng',
        category: 'Bền vững',
        azimuth: 300,
        elevation: 3,
        observation:
          'Nhà xưởng mới lắp đặt pin mặt trời mái nhà, dải cây xanh cách li và chuyển dịch sang thiết bị công nghệ cao, dược phẩm, y sinh.',
        keyData: 'Công nghiệp chế tạo đóng góp ~5,5% GDP (ABS, 2023)',
      },
    ],
    visualLabSteps: [
      {
        title: 'Đầu vào · Nông sản sạch & khoáng sản sơ chế',
        caption:
          'Thịt, sữa, lúa mì từ Khu vực I và alumin, kim loại từ vùng mỏ được đưa về các cụm công nghiệp ven biển.',
        metricLabel: 'Nguồn nguyên liệu',
        metricValue: 'Nội địa dồi dào',
      },
      {
        title: 'Chế biến sâu · Tự động hóa & R&D đô thị',
        caption:
          'Lao động kỹ thuật cao tại Sydney, Melbourne, Brisbane, Adelaide vận hành dây chuyền thực phẩm, hóa chất, thiết bị y tế và luyện kim.',
        metricLabel: 'Phân ngành dẫn đầu',
        metricValue: 'Thực phẩm & đồ uống (28%)',
      },
      {
        title: 'Đầu ra · Tiêu thụ nội địa & xuất khẩu giá trị cao',
        caption:
          'Thành phẩm đóng gói tiêu chuẩn cao phân phối cho thị trường nội địa thu nhập cao và xuất qua cảng container.',
        metricLabel: 'Tỉ trọng NSW & VIC',
        metricValue: '~60% sản lượng chế tạo',
      },
    ],
    videoResource: {
      title: 'Dữ liệu ngành công nghiệp chế biến – Australian Bureau of Statistics (ABS)',
      provider: 'Australian Bureau of Statistics (ABS)',
      description: 'Thống kê giá trị gia tăng, lao động và cơ cấu các phân ngành trong công nghiệp chế tạo Australia.',
      url: 'https://www.abs.gov.au/statistics/industry/industry-overview/australian-industry',
    },
    overview:
      'Khác với vùng khai khoáng ở nội địa và phía tây bắc, công nghiệp chế biến và chế tạo Australia tập trung chặt chẽ tại các đô thị cảng lớn ở phía đông nam và nam nhằm tận dụng nguồn lao động chất lượng cao, thị trường tiêu thụ và hạ tầng khoa học công nghệ.',
    contentSections: [
      {
        heading: 'Cơ cấu ngành chế biến và chế tạo chủ yếu',
        points: [
          'Chế biến thực phẩm và đồ uống là phân ngành lớn nhất về doanh thu và lao động, gắn trực tiếp với nguồn nông sản dồi dào (thịt, sữa, ngũ cốc, rượu vang).',
          'Luyện kim (nhôm, thép), hóa chất, vật liệu xây dựng, thiết bị y tế, hàng không và chế tạo máy móc khai khoáng công nghệ cao.',
        ],
      },
      {
        heading: 'Xu hướng chuyển dịch sản xuất giá trị cao',
        points: [
          'Do chi phí lao động cao, các ngành lắp ráp đại trà thu hẹp dần, nhường chỗ cho sản xuất chuyên sâu tri thức (thiết bị y sinh, công nghệ quốc phòng, phần mềm công nghiệp và chế biến nông sản sạch).',
          'Mối liên kết chặt chẽ giữa nguồn nguyên liệu nông - khoáng sản với công nghiệp chế biến và hệ thống cảng biển.',
        ],
      },
    ],
    factors: {
      natural: [
        'Nguồn nguyên liệu nông nghiệp và khoáng sản phong phú làm đầu vào cho chế biến thực phẩm và luyện kim.',
        'Vị trí ven biển thuận lợi nhập máy móc và xuất khẩu thành phẩm.',
      ],
      socioEconomic: [
        'Đô thị lớn tập trung dân cư, thị trường tiêu thụ nội địa có sức mua cao.',
        'Đội ngũ kỹ sư trình độ cao, gắn kết viện nghiên cứu - đại học.',
        'Hạ tầng cảng biển, giao thông và nguồn vốn đầu tư ổn định.',
      ],
    },
    stats: [
      {
        label: 'Đóng góp của công nghiệp chế tạo vào GDP',
        value: '~5,5%',
        unit: '% GDP (khoảng 130+ tỉ AUD GVA)',
        source: 'ABS National Accounts',
        year: '2023',
      },
      {
        label: 'Phân ngành chế biến dẫn đầu',
        value: 'Thực phẩm & đồ uống',
        unit: '>25% giá trị chế tạo',
        source: 'ABS Australian Industry',
        year: '2023',
      },
      {
        label: 'Phân bố không gian chính',
        value: 'NSW & Victoria',
        unit: '~60% sản lượng chế tạo',
        source: 'ABS State Accounts',
        year: '2023',
      },
    ],
    chartData: {
      title: 'Cơ cấu một số nhóm ngành chính trong công nghiệp chế tạo (%)',
      unit: '% giá trị gia tăng công nghiệp chế tạo (ước lượng nhóm lớn)',
      source: 'ABS Australian Industry',
      year: '2023',
      bars: [
        { label: 'Chế biến thực phẩm & đồ uống', value: 28, highlight: true },
        { label: 'Kim loại & sản phẩm kim loại', value: 19 },
        { label: 'Máy móc, thiết bị & điện tử', value: 18 },
        { label: 'Hóa chất, dược phẩm & polymer', value: 15 },
        { label: 'Vật liệu xây dựng & ngành khác', value: 20 },
      ],
    },
    tasks: [
      'Xoay toàn cảnh 360° quan sát khu công nghiệp chế biến hiện đại, hệ thống vận tải và mái năng lượng sạch.',
      'Di chuyển giữa Sydney, Melbourne và Brisbane/Adelaide trên bản đồ để đối chiếu thế mạnh chế tạo từng vùng.',
      'Chạy mô phỏng chuỗi giá trị từ nông - khoáng sản đến chế biến giá trị cao.',
      'Phân tích vì sao công nghiệp chế biến tập trung ở đô thị lớn thay vì vùng nội địa.',
    ],
    quiz: {
      question:
        'Vì sao phần lớn trung tâm công nghiệp chế biến và chế tạo của Australia phân bố tập trung ở Sydney, Melbourne, Brisbane và Adelaide thay vì vùng nội địa?',
      options: [
        'Gần thị trường tiêu thụ lớn, tập trung lao động kỹ thuật cao, hạ tầng cảng biển và viện nghiên cứu',
        'Vì vùng nội địa không có đất trống để xây nhà máy',
        'Vì các đô thị ven biển có trữ lượng quặng sắt lớn hơn vùng Pilbara',
        'Do quy định cấm hoạt động công nghiệp ở miền tây',
      ],
      correctIndex: 0,
      explanation:
        'Công nghiệp chế biến - chế tạo hiện đại phụ thuộc mạnh vào lao động trình độ cao, mạng lưới khoa học công nghệ, cảng biển xuất nhập khẩu và thị trường tiêu thụ đô thị.',
    },
    aiSuggestedPrompts: [
      'Vì sao chế biến thực phẩm là ngành chế tạo lớn nhất của Australia?',
      'So sánh đặc điểm phân bố của ngành khai khoáng và ngành chế biến - chế tạo.',
      'Xu hướng hiện đại hóa sản xuất ở Melbourne và Sydney diễn ra như thế nào?',
    ],
  },
  {
    id: 6,
    code: 'TRẠM 6',
    sector: EconomicSector.INDUSTRY,
    sectorLabel: 'Tuyến 2 · Công nghiệp - xây dựng',
    title: 'Năng lượng và xây dựng',
    subtitle: 'Chuyển dịch từ nhiệt điện than - khí sang điện mặt trời, điện gió và hạ tầng đô thị',
    locationSummary: 'Queensland, Tây Australia, Nam Australia, Sydney & Melbourne',
    coordinates: { lat: -31.8, lng: 138.6 },
    subLocations: [
      {
        name: 'Nam Australia (Port Augusta – Hornsdale)',
        state: 'Nam Australia',
        lat: -32.5,
        lng: 137.78,
        role: 'Tiên phong điện gió, điện mặt trời và pin lưu trữ quy mô lưới điện',
        fieldNote:
          'Nam Australia tận dụng hành lang gió mạnh ven biển và bức xạ mặt trời cao cùng hệ thống pin lưu trữ lớn để đạt tỉ trọng năng lượng tái tạo hàng đầu cả nước.',
        focusAzimuth: 50,
      },
      {
        name: 'Bể than Bowen & Gladstone',
        state: 'Queensland',
        lat: -23.84,
        lng: 151.25,
        role: 'Trung tâm than đá, khí tự nhiên và các dự án hydro xanh mới',
        fieldNote:
          'Vừa cung cấp than luyện kim và LNG xuất khẩu chủ lực, vừa đầu tư chuyển đổi sang điện mặt trời công suất lớn và hạ tầng cảng xuất khẩu năng lượng sạch.',
        focusAzimuth: 185,
      },
      {
        name: 'Hành lang đô thị Sydney – Melbourne',
        state: 'NSW / Victoria',
        lat: -35.5,
        lng: 147.8,
        role: 'Động lực ngành xây dựng đô thị, đường hầm và giao thông công cộng',
        fieldNote:
          'Các dự án tàu điện ngầm Sydney Metro, đường hầm cao tốc Melbourne và khu đô thị mới tạo giá trị lớn cho ngành xây dựng (~7,5% GDP).',
        focusAzimuth: 295,
      },
    ],
    imageUrl: '/src/assets/images/station_manufacturing_energy_1794896838261.jpg',
    imageCaption:
      'Cảnh quan 360° tái hiện trực quan: Trang trại điện mặt trời kết hợp tua-bin gió ven biển và tổ hợp hạ tầng công nghiệp.',
    panoramaHotspots: [
      {
        id: 'st6-hs1',
        title: 'Trang trại điện mặt trời quang điện quy mô lớn',
        category: 'Tự nhiên',
        azimuth: 50,
        elevation: -4,
        observation:
          'Australia có số giờ nắng thuộc nhóm cao nhất thế giới; ngoài các nhà máy điện mặt trời lớn, hơn 30% hộ gia đình đã lắp điện mặt trời áp mái.',
        keyData: 'Năng lượng tái tạo đạt 35% sản lượng điện năm 2023 (DCCEEW)',
      },
      {
        id: 'st6-hs2',
        title: 'Hành lang tua-bin điện gió ven biển phía nam',
        category: 'Bền vững',
        azimuth: 185,
        elevation: 6,
        observation:
          'Gió tây ôn đới mạnh ổn định dọc bờ biển Nam Australia, Victoria và Tasmania giúp điện gió bổ trợ hiệu quả cho điện mặt trời vào ban đêm.',
        keyData: 'Tăng gấp đôi tỉ trọng tái tạo từ 17% (2017) lên 35% (2023)',
      },
      {
        id: 'st6-hs3',
        title: 'Cụm hạ tầng công nghiệp & lưới truyền tải mới',
        category: 'Hạ tầng',
        azimuth: 295,
        elevation: 0,
        observation:
          'Ngành xây dựng đảm nhiệm mở rộng đường dây truyền tải điện liên bang, trạm pin lưu trữ và các công trình giao thông đô thị quy mô lớn.',
        keyData: 'Xây dựng đóng góp ~7,5% GDP quốc gia (ABS, 2023)',
      },
    ],
    visualLabSteps: [
      {
        title: 'Mốc 2017 · Nền nhiệt điện than & khí chiếm ưu thế',
        caption:
          'Than đá và khí tự nhiên chiếm phần lớn nguồn phát điện nội địa; năng lượng tái tạo mới đạt khoảng 17% tổng sản lượng.',
        metricLabel: 'Tỉ trọng tái tạo 2017',
        metricValue: '17% điện năng',
      },
      {
        title: 'Mốc 2021 · Bùng nổ điện mặt trời áp mái & gió',
        caption:
          'Chi phí pin mặt trời và pin lưu trữ giảm mạnh giúp năng lượng tái tạo vươn lên 29%, dẫn đầu bởi Nam Australia và Victoria.',
        metricLabel: 'Tỉ trọng tái tạo 2021',
        metricValue: '29% điện năng',
      },
      {
        title: 'Mốc 2023+ · Tăng tốc chuyển dịch xanh & xây dựng lưới điện',
        caption:
          'Tỉ trọng năng lượng tái tạo đạt 35% (2023) song song các dự án hạ tầng truyền tải, hydro xanh và xây dựng đô thị bền vững.',
        metricLabel: 'Tỉ trọng tái tạo 2023',
        metricValue: '35% điện năng (DCCEEW)',
      },
    ],
    videoResource: {
      title: 'Thống kê năng lượng quốc gia – Australian Energy Statistics (DCCEEW)',
      provider: 'Department of Climate Change, Energy, the Environment and Water',
      description: 'Báo cáo cơ cấu nguồn điện, tốc độ tăng trưởng năng lượng tái tạo và xuất khẩu năng lượng của Australia.',
      url: 'https://www.energy.gov.au/energy-data/australian-energy-statistics',
    },
    overview:
      'Ngành năng lượng Australia đang trải qua bước chuyển dịch sâu sắc: vừa là quốc gia xuất khẩu hàng đầu thế giới về khí tự nhiên hóa lỏng (LNG) và than đá, vừa có tỉ lệ điện mặt trời áp mái và năng lượng tái tạo tăng nhanh hàng đầu thế giới. Song hành với đó, ngành xây dựng đóng vai trò lớn trong mở rộng hạ tầng đô thị hiện đại.',
    contentSections: [
      {
        heading: 'Cơ cấu năng lượng và xu hướng chuyển dịch xanh',
        points: [
          'Than đá và khí tự nhiên từng chiếm ưu thế tuyệt đối trong phát điện và vẫn là mặt hàng xuất khẩu năng lượng chủ lực tại Queensland, New South Wales và Tây Australia.',
          'Điện mặt trời (đặc biệt là điện mặt trời áp mái hộ gia đình) và điện gió tăng trưởng bứt phá, đặc biệt tại Nam Australia, Victoria và Queensland, hướng tới mục tiêu giảm phát thải.',
        ],
      },
      {
        heading: 'Ngành xây dựng và phát triển kết cấu hạ tầng',
        points: [
          'Ngành xây dựng đóng góp khoảng 7%–8% GDP với các đại dự án giao thông đô thị (tàu điện ngầm Sydney Metro, đường hầm Melbourne), nhà ở và hạ tầng truyền tải điện sạch.',
        ],
      },
    ],
    factors: {
      natural: [
        'Bức xạ mặt trời cực cao trên phần lớn lãnh thổ lục địa và hành lang gió mạnh ven biển phía nam.',
        'Trữ lượng lớn than đá (đông Australia) và khí tự nhiên ngoài khơi (Tây Australia, Bắc Australia).',
      ],
      socioEconomic: [
        'Chính sách chuyển dịch năng lượng, mục tiêu phát thải ròng bằng 0 và đầu tư hệ thống lưu trữ pin.',
        'Tốc độ đô thị hóa và gia tăng dân số tại các thành phố lớn thúc đẩy nhu cầu xây dựng hạ tầng.',
      ],
    },
    stats: [
      {
        label: 'Tỉ trọng năng lượng tái tạo trong sản lượng điện',
        value: '35%',
        unit: 'tổng sản lượng điện (2023)',
        source: 'DCCEEW Australian Energy Statistics',
        year: '2024',
        note: 'Tăng gấp đôi từ mức ~17% vào năm 2017.',
      },
      {
        label: 'Đóng góp của ngành xây dựng vào GDP',
        value: '~7,5%',
        unit: '% GDP quốc gia',
        source: 'ABS National Accounts',
        year: '2023',
      },
      {
        label: 'Tỉ lệ hộ gia đình lắp điện mặt trời áp mái',
        value: '>30%',
        unit: 'số hộ gia đình (cao hàng đầu thế giới)',
        source: 'Australian Renewable Energy Agency / CER',
        year: '2023',
      },
    ],
    chartData: {
      title: 'Tỉ trọng sản lượng điện từ năng lượng tái tạo qua các mốc năm (%)',
      unit: '% trong tổng sản lượng điện phát toàn quốc',
      source: 'DCCEEW Australian Energy Statistics',
      year: '2024',
      bars: [
        { label: 'Năm 2017', value: 17 },
        { label: 'Năm 2019', value: 21 },
        { label: 'Năm 2021', value: 29 },
        { label: 'Năm 2023', value: 35, highlight: true },
      ],
    },
    tasks: [
      'Xoay 360° quan sát cánh đồng pin mặt trời, tua-bin điện gió ven biển và công trình hạ tầng.',
      'Di chuyển giữa Nam Australia, Queensland và hành lang Sydney – Melbourne trên bản đồ trạm.',
      'Kéo thanh chuyển dịch năng lượng (2017 → 2023) trong phòng mô phỏng để theo dõi tốc độ tăng trưởng điện sạch.',
      'Đánh giá vai trò của ngành xây dựng và cơ hội phát triển năng lượng tái tạo.',
    ],
    quiz: {
      question:
        'Điều kiện tự nhiên nổi bật nào giúp Australia có tỉ lệ phát triển điện mặt trời và điện gió tăng nhanh?',
      options: [
        'Số giờ nắng rất cao trên diện rộng kết hợp hành lang gió mạnh ven biển phía nam',
        'Có nhiều núi lửa hoạt động mạnh phát triển địa nhiệt khắp nội địa',
        'Sông ngòi dày đặc lưu lượng nước cực lớn trên toàn bộ vùng trung tâm',
        'Khí hậu lạnh giá có băng tuyết quanh năm ở phía bắc',
      ],
      correctIndex: 0,
      explanation:
        'Australia nhận lượng bức xạ mặt trời thuộc nhóm cao nhất thế giới cùng chế độ gió mạnh ổn định dọc bờ biển phía nam (đặc biệt Nam Australia, Victoria).',
    },
    aiSuggestedPrompts: [
      'Vì sao Nam Australia đi đầu trong phát triển điện gió và điện mặt trời?',
      'Australia cân bằng thế nào giữa xuất khẩu than/LNG và mục tiêu năng lượng sạch?',
      'Vai trò của ngành xây dựng trong nền kinh tế đô thị Australia.',
    ],
  },
  {
    id: 7,
    code: 'TRẠM 7',
    sector: EconomicSector.SERVICES,
    sectorLabel: 'Tuyến 3 · Dịch vụ',
    title: 'Tài chính và thương mại – Sydney, Melbourne',
    subtitle: 'Hai cực tăng trưởng dịch vụ chất lượng cao của khu vực châu Á – Thái Bình Dương',
    locationSummary: 'Sydney (New South Wales) & Melbourne (Victoria)',
    coordinates: { lat: -33.8688, lng: 151.2093 },
    subLocations: [
      {
        name: 'Khu trung tâm tài chính Sydney (CBD – Barangaroo)',
        state: 'New South Wales',
        lat: -33.865,
        lng: 151.205,
        role: 'Sở Giao dịch Chứng khoán ASX, trụ sở ngân hàng quốc tế và quỹ đầu tư',
        fieldNote:
          'Trung tâm tài chính số 1 của Australia với Sở Giao dịch Chứng khoán ASX, các ngân hàng lớn và trụ sở khu vực của nhiều tập đoàn đa quốc gia.',
        focusAzimuth: 190,
      },
      {
        name: 'Trung tâm thương mại – công nghệ Melbourne (Docklands – CBD)',
        state: 'Victoria',
        lat: -37.815,
        lng: 144.955,
        role: 'Trung tâm dịch vụ doanh nghiệp, bảo hiểm, y tế và công nghệ số',
        fieldNote:
          'Đô thị phát triển mạnh về dịch vụ chuyên môn, quản lí quỹ hưu trí, công nghệ tài chính (Fintech) và thương mại dịch vụ đô thị.',
        focusAzimuth: 60,
      },
    ],
    imageUrl: '/src/assets/images/station_sydney_finance_port_1794896839116.jpg',
    imageCaption:
      'Cảnh quan 360° tái hiện trực quan: Khu trung tâm tài chính - thương mại Sydney CBD bên vịnh cảng và bến cảng giao thương.',
    panoramaHotspots: [
      {
        id: 'st7-hs1',
        title: 'Khu tài chính trung tâm (CBD) & trụ sở ngân hàng',
        category: 'Hạ tầng',
        azimuth: 190,
        elevation: 6,
        observation:
          'Ngành tài chính và bảo hiểm đóng góp ~7,8% tổng giá trị gia tăng (GVA), điều phối dòng vốn cho các dự án khai khoáng, nông nghiệp và hạ tầng trên toàn quốc.',
        keyData: 'Tài chính & bảo hiểm: ~7,8% GVA (ABS, 2023)',
      },
      {
        id: 'st7-hs2',
        title: 'Bến cảng thương mại & giao thương quốc tế',
        category: 'Sản xuất',
        azimuth: 60,
        elevation: -4,
        observation:
          'Sydney và Melbourne vừa là trung tâm tiêu thụ nội địa lớn (hơn 40% dân số toàn quốc), vừa điều hành hoạt động xuất nhập khẩu theo các hiệp định FTA châu Á – Thái Bình Dương.',
        keyData: 'Khu vực dịch vụ chiếm ~67% GDP & >75% lao động',
      },
      {
        id: 'st7-hs3',
        title: 'Vịnh cảng tự nhiên & hành lang giao thông đô thị',
        category: 'Tự nhiên',
        azimuth: 300,
        elevation: 2,
        observation:
          'Vịnh cảng sâu tự nhiên kết hợp múi giờ UTC+10 giúp các sàn giao dịch tại Sydney kết nối liền mạch với Tokyo, Singapore và châu Âu - Bắc Mỹ.',
        keyData: 'Hai đô thị Sydney & Melbourne chiếm >40% dân số Australia',
      },
    ],
    visualLabSteps: [
      {
        title: 'Trụ cột 1 · Tài chính – Ngân hàng & Quỹ hưu trí',
        caption:
          'Sở Giao dịch ASX tại Sydney và các định chế tài chính tại Melbourne huy động vốn cho toàn nền kinh tế và giao dịch với châu Á theo múi giờ UTC+10.',
        metricLabel: 'Tỉ trọng Tài chính & Bảo hiểm',
        metricValue: '~7,8% GVA quốc gia',
      },
      {
        title: 'Trụ cột 2 · Thương mại bán buôn, bán lẻ & FTA',
        caption:
          'Sức mua nội địa cao kết hợp mạng lưới hiệp định thương mại tự do (FTA) giúp dịch vụ thương mại mở rộng mạnh.',
        metricLabel: 'Bán buôn & bán lẻ',
        metricValue: '~8,4% GVA quốc gia',
      },
      {
        title: 'Trụ cột 3 · Liên kết Dịch vụ – Nông nghiệp – Công nghiệp',
        caption:
          'Dịch vụ tài chính, bảo hiểm hàng hóa, tư vấn pháp lí và công nghệ số là bệ đỡ nâng cao hiệu quả xuất khẩu cho Khu vực I và II.',
        metricLabel: 'Tỉ trọng khu vực Dịch vụ',
        metricValue: '~67% GDP (World Bank)',
      },
    ],
    videoResource: {
      title: 'Số liệu tài khoản quốc gia và ngành dịch vụ – ABS National Accounts',
      provider: 'Australian Bureau of Statistics (ABS)',
      description: 'Thống kê đóng góp của ngành tài chính, bảo hiểm, bán buôn, bán lẻ và dịch vụ chuyên môn trong GDP.',
      url: 'https://www.abs.gov.au/statistics/economy/national-accounts/australian-national-accounts-national-income-expenditure-and-product',
    },
    overview:
      'Khu vực dịch vụ là động lực tăng trưởng chủ đạo của nền kinh tế Australia. Trong đó, Sydney và Melbourne giữ vai trò trung tâm tài chính, ngân hàng, thương mại và dịch vụ doanh nghiệp có tầm ảnh hưởng lớn tại khu vực châu Á – Thái Bình Dương.',
    contentSections: [
      {
        heading: 'Vai trò trung tâm tài chính – ngân hàng quốc tế',
        points: [
          'Dịch vụ tài chính và bảo hiểm là một trong những ngành đóng góp giá trị gia tăng (GVA) lớn nhất cho kinh tế quốc gia, vận hành hệ thống quỹ hưu trí (Superannuation) quy mô hàng đầu thế giới.',
          'Sydney là thủ phủ tài chính với Sở Giao dịch Chứng khoán Australia (ASX) và trụ sở các tập đoàn ngân hàng đa quốc gia; Melbourne nổi bật về quản trị doanh nghiệp, công nghệ và thương mại.',
        ],
      },
      {
        heading: 'Thương mại nội địa, quốc tế và mối liên kết đa ngành',
        points: [
          'Thương mại quốc tế của Australia mở rộng mạnh mẽ nhờ các hiệp định thương mại tự do (FTA) với ASEAN, Nhật Bản, Hàn Quốc, Hoa Kỳ, Anh và Trung Quốc.',
          'Hệ thống tài chính, bảo hiểm và tư vấn thương mại cung cấp vốn và dịch vụ hỗ trợ trực tiếp cho hoạt động xuất khẩu nông sản và khoáng sản.',
        ],
      },
    ],
    factors: {
      natural: [
        'Vị trí múi giờ thuận lợi kết nối thị trường tài chính châu Á (Tokyo, Singapore, Hồng Kông) và chuyển tiếp phiên Âu - Mỹ.',
        'Vịnh cảng tự nhiên thuận lợi hình thành các đô thị thương mại lớn từ lịch sử.',
      ],
      socioEconomic: [
        'Thể chế pháp lí minh bạch, hệ thống ngân hàng ổn định và nguồn nhân lực trình độ cao.',
        'Mức thu nhập bình quân đầu người cao thúc đẩy dịch vụ bán lẻ, tài chính cá nhân và thương mại điện tử.',
        'Hội nhập sâu vào mạng lưới thương mại châu Á – Thái Bình Dương.',
      ],
    },
    stats: [
      {
        label: 'Tỉ trọng khu vực dịch vụ trong GDP',
        value: '~67%',
        unit: '% GDP (khoảng 75%+ lao động)',
        source: 'World Bank / ABS National Accounts',
        year: '2023',
      },
      {
        label: 'Tỉ trọng ngành Tài chính & Bảo hiểm',
        value: '~7,8%',
        unit: '% tổng giá trị gia tăng (GVA)',
        source: 'ABS Australian National Accounts',
        year: '2023',
      },
      {
        label: 'Hai cực dịch vụ lớn nhất',
        value: 'Sydney & Melbourne',
        unit: 'hơn 40% dân số toàn quốc',
        source: 'ABS Regional Population',
        year: '2024',
      },
    ],
    chartData: {
      title: 'Đóng góp ước lượng của một số nhóm ngành dịch vụ chủ chốt (% GVA quốc gia)',
      unit: '% tổng giá trị gia tăng nền kinh tế',
      source: 'ABS Australian National Accounts',
      year: '2023',
      bars: [
        { label: 'Dịch vụ chuyên môn, khoa học & kỹ thuật', value: 8.1 },
        { label: 'Tài chính và bảo hiểm', value: 7.8, highlight: true },
        { label: 'Y tế và trợ giúp xã hội', value: 7.9 },
        { label: 'Thương mại bán buôn & bán lẻ', value: 8.4, highlight: true },
        { label: 'Giáo dục và đào tạo', value: 4.9 },
      ],
    },
    tasks: [
      'Xoay 360° tại trung tâm tài chính - thương mại bên vịnh cảng để xác định các chức năng đô thị.',
      'Di chuyển giữa Sydney CBD và Melbourne Docklands trên bản đồ để so sánh thế mạnh mỗi thành phố.',
      'Phân tích mô phỏng kết nối giữa dịch vụ tài chính - thương mại với nông nghiệp và khai khoáng.',
    ],
    quiz: {
      question:
        'Vai trò kinh tế nổi bật nhất của thành phố Sydney đối với nền kinh tế Australia là gì?',
      options: [
        'Trung tâm tài chính, ngân hàng, giao dịch chứng khoán và thương mại quốc tế hàng đầu',
        'Vùng khai thác quặng sắt lộ thiên lớn nhất lục địa',
        'Vùng trồng lúa mì có diện tích lớn nhất cả nước',
        'Trung tâm nuôi trồng cá hồi nước lạnh lớn nhất thế giới',
      ],
      correctIndex: 0,
      explanation:
        'Sydney là trung tâm tài chính - thương mại số 1 của Australia (nơi đặt Sở Giao dịch Chứng khoán ASX và phần lớn trụ sở ngân hàng quốc tế).',
    },
    aiSuggestedPrompts: [
      'So sánh vai trò kinh tế giữa Sydney và Melbourne.',
      'Ngành tài chính - bảo hiểm hỗ trợ như thế nào cho nông dân và doanh nghiệp khai khoáng Australia?',
      'Vì sao dịch vụ chiếm tỉ trọng cao nhất trong GDP của Australia?',
    ],
  },
  {
    id: 8,
    code: 'TRẠM 8',
    sector: EconomicSector.SERVICES,
    sectorLabel: 'Tuyến 3 · Dịch vụ',
    title: 'Giao thông vận tải – Hệ thống kết nối kinh tế',
    subtitle: 'Mạng lưới cảng biển, hàng không và đường sắt kết nối nội địa với thị trường toàn cầu',
    locationSummary: 'Cảng Sydney, Melbourne, Brisbane, Fremantle & sân bay quốc tế',
    coordinates: { lat: -37.84, lng: 144.91 },
    subLocations: [
      {
        name: 'Cảng Melbourne & Sân bay Melbourne',
        state: 'Victoria',
        lat: -37.83,
        lng: 144.91,
        role: 'Cảng container lớn nhất Australia và đầu mối hàng không phía nam',
        fieldNote:
          'Xử lí khoảng 3,2 triệu TEU container mỗi năm, kết nối hàng nông sản chế biến và công nghiệp của Victoria - đông nam ra thế giới.',
        focusAzimuth: 165,
      },
      {
        name: 'Port Botany (Sydney) & Sân bay Kingsford Smith',
        state: 'New South Wales',
        lat: -33.96,
        lng: 151.21,
        role: 'Cửa ngõ hàng không quốc tế lớn nhất và cảng container trọng điểm',
        fieldNote:
          'Cụm cảng Port Botany nằm sát sân bay quốc tế Sydney tạo tổ hợp liên vận biển – hàng không – đường sắt hiệu quả hàng đầu.',
        focusAzimuth: 45,
      },
      {
        name: 'Cảng Brisbane',
        state: 'Queensland',
        lat: -27.38,
        lng: 153.17,
        role: 'Đầu mối xuất nhập khẩu vùng đông bắc và nông sản Queensland',
        fieldNote:
          'Phục vụ xuất khẩu thịt bò đông lạnh, đường, nông sản và nhập khẩu thiết bị máy móc cho vùng đông bắc Australia.',
        focusAzimuth: 270,
      },
      {
        name: 'Cảng Fremantle (Perth)',
        state: 'Tây Australia',
        lat: -32.05,
        lng: 115.74,
        role: 'Cảng container chủ lực phía tây kết nối Ấn Độ Dương',
        fieldNote:
          'Cửa ngõ hàng container của Tây Australia hướng sang Ấn Độ Dương, Đông Nam Á và Trung Đông, bổ sung cho cảng ngũ cốc Kwinana.',
        focusAzimuth: 315,
      },
    ],
    imageUrl: '/src/assets/images/station_maritime_port_airport_1794897588099.jpg',
    imageCaption:
      'Cảnh quan 360° tái hiện trực quan: Tổ hợp cảng container nước sâu, đường sắt chở hàng và đường băng sân bay quốc tế ven biển.',
    panoramaHotspots: [
      {
        id: 'st8-hs1',
        title: 'Bến cảng container & dàn cẩu giàn (Ship-to-Shore)',
        category: 'Hạ tầng',
        azimuth: 165,
        elevation: -4,
        observation:
          'Cảng Melbourne và Port Botany sử dụng cẩu giàn công suất cao xếp dỡ hàng triệu container mỗi năm phục vụ tiêu dùng và công nghiệp.',
        keyData: '>98% khối lượng hàng ngoại thương đi qua đường biển (BITRE)',
      },
      {
        id: 'st8-hs2',
        title: 'Đường băng sân bay quốc tế & logistics hàng không',
        category: 'Sản xuất',
        azimuth: 45,
        elevation: 1,
        observation:
          'Sân bay Sydney và Melbourne giữ vai trò cửa ngõ hành khách quốc tế, đồng thời vận chuyển hàng tươi sống giá trị cao (hải sản, thịt tươi) và bưu kiện nhanh.',
        keyData: 'Khoảng cách Sydney – Perth ~3.300 km cần hàng không kết nối',
      },
      {
        id: 'st8-hs3',
        title: 'Bãi đường sắt liên vận kết nối hậu phương',
        category: 'Bền vững',
        azimuth: 270,
        elevation: -3,
        observation:
          'Đường sắt chở container nối thẳng vào cầu cảng giúp giảm tải cho xe tải đường bộ, tiết kiệm nhiên liệu và giảm ùn tắc đô thị.',
        keyData: 'Cảng Melbourne đạt ~3,2 triệu TEU/năm (BITRE, 2023)',
      },
    ],
    visualLabSteps: [
      {
        title: 'Mạng lưới 1 · Cảng biển container (Melbourne, Sydney, Brisbane, Fremantle)',
        caption:
          'Đảm nhận nhập khẩu máy móc, hàng tiêu dùng và xuất khẩu thực phẩm chế biến, thịt bò lạnh, len cừu đóng container.',
        metricLabel: 'Cảng container #1',
        metricValue: 'Melbourne (~3,2 triệu TEU)',
      },
      {
        title: 'Mạng lưới 2 · Đường sắt kết nối vùng sản xuất nội địa',
        caption:
          'Các tuyến đường sắt xuyên lục địa và nhánh mỏ - nông trại chuyển ngũ cốc, khoáng sản và container trực tiếp ra cảng.',
        metricLabel: 'Thị phần đường biển',
        metricValue: '>98% khối lượng ngoại thương',
      },
      {
        title: 'Mạng lưới 3 · Hành lang hàng không quốc tế & nội địa',
        caption:
          'Sân bay Sydney, Melbourne, Brisbane, Perth rút ngắn không gian lục địa rộng lớn và đón khách du lịch, sinh viên quốc tế.',
        metricLabel: 'Cửa ngõ số 1',
        metricValue: 'Sydney (Kingsford Smith)',
      },
    ],
    videoResource: {
      title: 'Thống kê vận tải biển và hàng không – BITRE (Chính phủ Australia)',
      provider: 'Bureau of Infrastructure and Transport Research Economics (BITRE)',
      description: 'Báo cáo lưu lượng hàng hóa cảng biển, tuyến vận tải đường sắt và hành khách hàng không quốc gia.',
      url: 'https://www.bitre.gov.au/publications/ongoing/australian_sea_freight',
    },
    overview:
      'Là một quốc gia lục địa nằm tách biệt giữa Thái Bình Dương và Ấn Độ Dương với các vùng sản xuất cách xa nhau hàng nghìn kilômét, hệ thống giao thông vận tải – đặc biệt là vận tải biển và hàng không – chính là mạch máu sống còn của nền kinh tế Australia.',
    contentSections: [
      {
        heading: 'Hệ thống cảng biển chuyên biệt hóa cao',
        points: [
          'Phân công chức năng rõ ràng: Port Hedland, Dampier (Tây Australia) và Newcastle, Gladstone (bờ đông) chuyên xuất khẩu khoáng sản - năng lượng khối lượng khổng lồ.',
          'Melbourne, Port Botany (Sydney), Brisbane và Fremantle giữ vai trò cảng container phục vụ hàng tiêu dùng, công nghiệp chế biến và nông sản đóng container.',
        ],
      },
      {
        heading: 'Hàng không, đường sắt và kết nối liên vùng',
        points: [
          'Vận tải hàng không (đầu mối Sydney, Melbourne, Brisbane, Perth) rút ngắn khoảng cách địa lí nội địa rộng lớn và kết nối du lịch, thương mại quốc tế.',
          'Đường sắt xuyên lục địa và đường sắt chở quặng kết nối vùng khai thác nội địa với mạng lưới cảng biển xuất khẩu.',
        ],
      },
    ],
    factors: {
      natural: [
        'Vị trí đảo lục địa cách xa các thị trường châu Âu, Bắc Mỹ và châu Á đòi hỏi vận tải biển và hàng không phát triển.',
        'Đường bờ biển dài có nhiều vịnh nước sâu tự nhiên thuận lợi xây dựng cảng lớn.',
      ],
      socioEconomic: [
        'Nền kinh tế định hướng xuất khẩu khối lượng lớn khoáng sản và nông sản.',
        'Khoảng cách giữa các đô thị lớn buộc hạ tầng hàng không và cao tốc liên bang phải hiện đại.',
      ],
    },
    stats: [
      {
        label: 'Tỉ lệ hàng hóa xuất nhập khẩu qua đường biển (theo khối lượng)',
        value: '>98%',
        unit: 'tổng khối lượng ngoại thương',
        source: 'BITRE Australian Sea Freight',
        year: '2023',
      },
      {
        label: 'Cảng container lớn nhất quốc gia',
        value: 'Cảng Melbourne',
        unit: '~3,2 triệu TEU/năm',
        source: 'BITRE / Port of Melbourne',
        year: '2023',
      },
      {
        label: 'Cửa ngõ hàng không quốc tế số 1',
        value: 'Sân bay Sydney',
        unit: 'Kingsford Smith (SYD)',
        source: 'BITRE Aviation Statistics',
        year: '2023',
      },
    ],
    chartData: {
      title: 'Phân loại chức năng một số cảng biển tiêu biểu tại Australia',
      unit: 'Vai trò trọng tâm trong chuỗi logistics quốc gia',
      source: 'BITRE Australian Sea Freight',
      year: '2023',
      bars: [
        { label: 'Melbourne (Container #1)', value: 95, highlight: true },
        { label: 'Sydney – Port Botany (Container #2)', value: 86, highlight: true },
        { label: 'Brisbane (Container & nông sản)', value: 62 },
        { label: 'Fremantle (Cửa ngõ bờ Tây)', value: 42 },
      ],
    },
    tasks: [
      'Xoay toàn cảnh 360° tại tổ hợp liên vận cảng biển – đường sắt – sân bay quốc tế.',
      'Di chuyển lần lượt qua 4 đầu mối (Melbourne, Sydney, Brisbane, Fremantle) để đo khoảng cách kết nối bờ Đông – bờ Tây.',
      'Giải thích sự phân công giữa cảng hàng rời (Port Hedland) và cảng container (Melbourne, Sydney).',
    ],
    quiz: {
      question:
        'Vì sao vận tải biển chiếm tới hơn 98% tổng khối lượng hàng hóa xuất nhập khẩu của Australia?',
      options: [
        'Australia là quốc gia lục địa bao quanh bởi đại dương và xuất khẩu khối lượng cực lớn khoáng sản, nông sản nặng',
        'Vì Australia không có hệ thống đường bộ và đường sắt nội địa',
        'Vì toàn bộ biên giới đất liền của Australia giáp với nhiều quốc gia châu Á',
        'Vì chi phí vận tải hàng không rẻ hơn tàu biển đối với quặng sắt và than đá',
      ],
      correctIndex: 0,
      explanation:
        'Là đảo lục địa không có biên giới đất liền với nước khác, lại xuất khẩu khối lượng hàng rời khổng lồ (quặng sắt, than, ngũ cốc), nên vận tải biển là phương thức tối ưu nhất.',
    },
    aiSuggestedPrompts: [
      'So sánh vai trò của cảng Port Hedland và cảng Melbourne.',
      'Vì sao vận tải hàng không lại đặc biệt quan trọng trong giao thông nội địa Australia?',
      'Mối quan hệ giữa các vùng sản xuất nông - khoáng sản và hệ thống cảng biển.',
    ],
  },
  {
    id: 9,
    code: 'TRẠM 9',
    sector: EconomicSector.SERVICES,
    sectorLabel: 'Tuyến 3 · Dịch vụ',
    title: 'Du lịch và giáo dục – Dịch vụ chất lượng cao',
    subtitle: 'Du lịch sinh thái biển Great Barrier Reef, văn hóa đô thị và giáo dục đại học quốc tế',
    locationSummary: 'Great Barrier Reef (QLD), Sydney, Melbourne & Canberra',
    coordinates: { lat: -18.2871, lng: 147.6992 },
    subLocations: [
      {
        name: 'Rạn san hô Great Barrier Reef (Cairns – Whitsundays)',
        state: 'Queensland',
        lat: -18.28,
        lng: 147.7,
        role: 'Hệ thống rạn san hô lớn nhất thế giới – biểu tượng du lịch sinh thái biển',
        fieldNote:
          'Trải dài ~2.300 km dọc bờ biển Queensland; được quản lí phân vùng bảo tồn nghiêm ngặt nhằm cân bằng du lịch sinh thái và phục hồi san hô trước biến đổi khí hậu.',
        focusAzimuth: 50,
      },
      {
        name: 'Sydney & Melbourne',
        state: 'NSW / Victoria',
        lat: -33.8568,
        lng: 151.2153,
        role: 'Du lịch đô thị - văn hóa và cụm đại học thu hút sinh viên quốc tế',
        fieldNote:
          'NSW và Victoria đón khoảng 69% tổng số sinh viên quốc tế toàn quốc cùng hàng triệu lượt du khách tham quan Nhà hát Opera Sydney, bảo tàng và lễ hội.',
        focusAzimuth: 205,
      },
      {
        name: 'Canberra (ANU & Khu văn hóa quốc gia)',
        state: 'Lãnh thổ Thủ đô Australia',
        lat: -35.2777,
        lng: 149.1185,
        role: 'Trung tâm giáo dục đại học, nghiên cứu khoa học và bảo tàng quốc gia',
        fieldNote:
          'Thủ đô quy hoạch xanh với Đại học Quốc gia Australia (ANU), Tòa nhà Quốc hội và các bảo tàng di sản thu hút khách du lịch giáo dục - văn hóa.',
        focusAzimuth: 300,
      },
    ],
    imageUrl: '/src/assets/images/station_reef_education_1794896840931.jpg',
    imageCaption:
      'Cảnh quan 360° tái hiện trực quan: Rạn san hô biển nhiệt đới Great Barrier Reef và không gian đại học hiện đại Australia.',
    panoramaHotspots: [
      {
        id: 'st9-hs1',
        title: 'Hệ sinh thái rạn san hô Great Barrier Reef',
        category: 'Tự nhiên',
        azimuth: 50,
        elevation: -4,
        observation:
          'Di sản thiên nhiên thế giới dài ~2.300 km với hàng nghìn rạn san hô và đảo; đòi hỏi kiểm soát neo đậu tàu thuyền và giảm nhiệt độ đại dương.',
        keyData: '~2.300 km chiều dài rạn san hô (GBRMPA)',
      },
      {
        id: 'st9-hs2',
        title: 'Khuôn viên đại học & nghiên cứu khoa học biển',
        category: 'Sản xuất',
        azimuth: 205,
        elevation: 3,
        observation:
          'Giáo dục đại học là ngành xuất khẩu dịch vụ hàng đầu, thu hút hơn 780.000 sinh viên quốc tế (2023) và thúc đẩy kinh tế tri thức.',
        keyData: '>780.000 sinh viên quốc tế năm 2023 (Dept. of Education)',
      },
      {
        id: 'st9-hs3',
        title: 'Du lịch sinh thái có chứng chỉ bền vững',
        category: 'Bền vững',
        azimuth: 300,
        elevation: 0,
        observation:
          'Tàu du lịch sinh thái sử dụng neo phao cố định tránh gãy san hô, đồng thời đóng góp phí bảo tồn môi trường biển trực tiếp cho công viên hải dương.',
        keyData: 'Quản lí phân vùng du lịch & nghiên cứu Reef 2050',
      },
    ],
    visualLabSteps: [
      {
        title: 'Trải nghiệm 1 · Du lịch sinh thái biển & bảo tồn Di sản',
        caption:
          'Great Barrier Reef mang lại nguồn thu du lịch lớn cho Queensland nhưng rất nhạy cảm với hiện tượng nước biển ấm lên gây tẩy trắng san hô.',
        metricLabel: 'Chiều dài di sản',
        metricValue: '~2.300 km (UNESCO)',
      },
      {
        title: 'Trải nghiệm 2 · Xuất khẩu giáo dục đại học chất lượng cao',
        caption:
          'Sinh viên quốc tế học tập tại Sydney, Melbourne, Brisbane, Canberra mang lại nguồn thu lớn về học phí, lưu trú và tiêu dùng dịch vụ.',
        metricLabel: 'Sinh viên quốc tế',
        metricValue: '>780.000 (2023)',
      },
      {
        title: 'Trải nghiệm 3 · Du lịch bền vững & kinh tế tri thức',
        caption:
          'Kết hợp nghiên cứu khoa học đại dương, quy định phân vùng hải dương và du lịch văn hóa đô thị giúp nâng cao giá trị bền vững.',
        metricLabel: '2 bang dẫn đầu giáo dục',
        metricValue: 'NSW (38%) & VIC (31%)',
      },
    ],
    videoResource: {
      title: 'Cổng thông tin Du lịch & Giáo dục Quốc tế – Tourism Australia & Dept. of Education',
      provider: 'Tourism Australia / Australian Government',
      description: 'Tư liệu bảo tồn rạn san hô Great Barrier Reef, thống kê khách du lịch quốc tế và giáo dục đại học.',
      url: 'https://www.australia.com/en/places/cairns-and-surrounds/guide-to-the-great-barrier-reef.html',
    },
    overview:
      'Du lịch và giáo dục quốc tế là hai ngành dịch vụ xuất khẩu tạo giá trị gia tăng và việc làm rất lớn cho Australia. Nếu du lịch khai thác sức hút độc đáo của thiên nhiên bản địa và đô thị hiện đại, thì giáo dục đại học đưa Australia trở thành điểm đến hàng đầu thế giới của sinh viên quốc tế.',
    contentSections: [
      {
        heading: 'Du lịch biển, sinh thái và văn hóa đô thị',
        points: [
          'Du lịch sinh thái nổi bật với Di sản thiên nhiên thế giới Great Barrier Reef (Queensland), rừng nhiệt đới Daintree, khối đá Uluru và đảo Tasmania.',
          'Du lịch đô thị - sự kiện tập trung tại Nhà hát Opera Sydney, trung tâm văn hóa Melbourne và thủ đô Canberra.',
        ],
      },
      {
        heading: 'Giáo dục đại học – Ngành dịch vụ xuất khẩu tri thức',
        points: [
          'Hệ thống đại học uy tín (Nhóm Go8 tại Sydney, Melbourne, Canberra, Brisbane, Adelaide, Perth) thu hút hàng trăm nghìn sinh viên quốc tế mỗi năm.',
          'Giáo dục quốc tế thường xuyên nằm trong nhóm 4 mặt hàng/dịch vụ xuất khẩu có giá trị lớn nhất của Australia.',
        ],
      },
    ],
    factors: {
      natural: [
        'Tài nguyên du lịch tự nhiên đa dạng từ rạn san hô nhiệt đới đến bờ biển ôn đới và hoang mạc đỏ.',
        'Môi trường sống an toàn, chất lượng không khí sạch và khí hậu đa dạng.',
      ],
      socioEconomic: [
        'Chất lượng đào tạo đại học chuẩn quốc tế sử dụng tiếng Anh và môi trường đa văn hóa.',
        'Hạ tầng lưu trú, hàng không và chính sách bảo tồn di sản nghiêm ngặt.',
        'Thách thức: biến đổi khí hậu gây tẩy trắng san hô tại Great Barrier Reef đòi hỏi du lịch bền vững.',
      ],
    },
    stats: [
      {
        label: 'Chiều dài rạn san hô Great Barrier Reef',
        value: '~2.300',
        unit: 'km (Di sản UNESCO)',
        source: 'Great Barrier Reef Marine Park Authority',
        year: '2023',
      },
      {
        label: 'Số lượng sinh viên quốc tế theo học tại Australia',
        value: '>780.000',
        unit: 'sinh viên (2023)',
        source: 'Australian Department of Education',
        year: '2023',
      },
      {
        label: 'Vị trí xuất khẩu dịch vụ giáo dục',
        value: 'Hàng đầu',
        unit: 'nhóm xuất khẩu dịch vụ số 1',
        source: 'ABS International Trade in Services',
        year: '2023',
      },
    ],
    chartData: {
      title: 'Phân bố sinh viên quốc tế theo các bang điểm đến chính (%)',
      unit: '% tổng số sinh viên quốc tế tại Australia',
      source: 'Australian Department of Education',
      year: '2023',
      bars: [
        { label: 'New South Wales (Sydney)', value: 38, highlight: true },
        { label: 'Victoria (Melbourne)', value: 31, highlight: true },
        { label: 'Queensland (Brisbane)', value: 14 },
        { label: 'Tây Australia & Nam Australia', value: 12 },
        { label: 'ACT & Tasmania', value: 5 },
      ],
    },
    tasks: [
      'Xoay 360° quan sát vùng rạn san hô Great Barrier Reef và khuôn viên đại học ven bờ.',
      'Di chuyển giữa Great Barrier Reef, Sydney/Melbourne và Canberra trên bản đồ khảo sát.',
      'Thử nghiệm mô phỏng tác động nhiệt độ đại dương tới rạn san hô và mô hình du lịch bền vững.',
      'Đề xuất giải pháp phát triển du lịch bền vững gắn với bảo vệ Great Barrier Reef.',
    ],
    quiz: {
      question:
        'Thách thức môi trường nghiêm trọng nhất đang đe dọa trực tiếp hệ sinh thái du lịch biển tại Great Barrier Reef là gì?',
      options: [
        'Nước biển ấm lên do biến đổi khí hậu gây hiện tượng tẩy trắng san hô',
        'Băng hà trôi từ nội địa làm đóng băng mặt biển Queensland',
        'Thiếu hoàn toàn ánh sáng mặt trời vào mùa hè',
        'Hoạt động khai thác quặng sắt ngay giữa đại dương Thái Bình Dương',
      ],
      correctIndex: 0,
      explanation:
        'Nhiệt độ nước biển tăng cao do biến đổi khí hậu làm rạn san hô bị stress nhiệt và xảy ra hiện tượng tẩy trắng hàng loạt, đe dọa đa dạng sinh học và du lịch.',
    },
    aiSuggestedPrompts: [
      'Vì sao giáo dục đại học được xem là ngành dịch vụ xuất khẩu hàng đầu của Australia?',
      'Cần làm gì để phát triển du lịch bền vững tại Great Barrier Reef?',
      'Tổng kết vai trò của toàn bộ 3 trạm thuộc Tuyến Dịch vụ.',
    ],
  },
];

export const LIBRARY_RESOURCES: LibraryResource[] = [
  {
    id: 'lib-01',
    title: 'Bản đồ hành chính 6 bang và 2 vùng lãnh thổ Australia',
    group: 'Bản đồ hành chính Australia',
    sector: 'overview',
    sectorLabel: 'Tổng quan & Hành chính',
    mediaType: 'Bản đồ chuyên đề',
    previewImageUrl: '/src/assets/images/hero_australia_economy_1794896836554.jpg',
    previewNote: 'Ảnh minh họa bối cảnh lãnh thổ (tra cứu bản đồ gốc tại Geoscience Australia).',
    description:
      'Hệ thống bản đồ ranh giới 6 bang (WA, SA, QLD, NSW, VIC, TAS), 2 vùng lãnh thổ (NT, ACT) và vị trí các thủ phủ bang phục vụ định vị địa lí trên GIS.',
    source: 'Geoscience Australia',
    year: '2024',
    referenceUrl: 'https://www.ga.gov.au/scientific-topics/national-location-information/dimensions/australian-maps',
    highlights: [
      'Tổng diện tích lục địa và đảo: 7,69 triệu km².',
      '8 đơn vị hành chính cấp bang và vùng lãnh thổ.',
    ],
  },
  {
    id: 'lib-02',
    title: 'Bản đồ phân bố vùng trồng lúa mì và sử dụng đất nông nghiệp',
    group: 'Bản đồ phân bố nông nghiệp',
    sector: EconomicSector.AGRICULTURE,
    sectorLabel: 'Nông - lâm - thủy sản',
    mediaType: 'Bản đồ chuyên đề',
    previewImageUrl: '/src/assets/images/station_wheat_belt_1794896837043.jpg',
    previewNote: 'Ảnh minh họa vùng lúa mì (tra cứu dữ liệu sử dụng đất tại ABARES).',
    description:
      'Phân tích sự phân bố vành đai lúa mì (Wheatbelt) tại Tây Australia, Nam Australia, New South Wales và Victoria gắn với lượng mưa mùa đông.',
    source: 'Department of Agriculture, Fisheries and Forestry (ABARES)',
    year: '2023',
    referenceUrl: 'https://www.agriculture.gov.au/abares/aclump',
    highlights: [
      'Tây Australia là vùng xuất khẩu lúa mì lớn nhất.',
      'Canh tác nông nghiệp hàng hóa quy mô lớn, độ cơ giới hóa cao.',
    ],
  },
  {
    id: 'lib-03',
    title: 'Tư liệu phân bố chăn nuôi cừu Merino và bò thịt, bò sữa',
    group: 'Bản đồ phân bố chăn nuôi',
    sector: EconomicSector.AGRICULTURE,
    sectorLabel: 'Nông - lâm - thủy sản',
    mediaType: 'Bản đồ chuyên đề',
    previewImageUrl: '/src/assets/images/station_sheep_cattle_1794896837459.jpg',
    previewNote: 'Ảnh minh họa đồng cỏ chăn nuôi (dữ liệu gốc từ ABS & MLA).',
    description:
      'Tổng hợp mật độ đàn cừu (78,8 triệu con) tại NSW, WA, Victoria và đàn bò thịt tại Queensland, Bắc Australia cùng vùng bò sữa đông nam.',
    source: 'Australian Bureau of Statistics (ABS) / MLA',
    year: '2023',
    referenceUrl: 'https://www.abs.gov.au/statistics/industry/agriculture',
    highlights: [
      'Australia dẫn đầu thế giới về xuất khẩu len lông cừu chất lượng cao.',
      'Queensland chiếm tỉ trọng đàn bò thịt cao nhất cả nước.',
    ],
  },
  {
    id: 'lib-04',
    title: 'Bản đồ hiện trạng rừng và vùng nuôi trồng thủy sản Tasmania',
    group: 'Bản đồ lâm nghiệp và thủy sản',
    sector: EconomicSector.AGRICULTURE,
    sectorLabel: 'Nông - lâm - thủy sản',
    mediaType: 'Bản đồ chuyên đề',
    previewImageUrl: '/src/assets/images/station_forestry_tasmania_1794896837948.jpg',
    previewNote: 'Ảnh minh họa vùng vịnh Tasmania (tư liệu gốc từ DAFF).',
    description:
      'Số liệu 134 triệu ha rừng, mạng lưới rừng trồng thương mại phía đông nam và vùng nuôi cá hồi Đại Tây Dương trọng điểm tại Tasmania.',
    source: 'Department of Agriculture, Fisheries and Forestry (DAFF)',
    year: '2023',
    referenceUrl: 'https://www.agriculture.gov.au/abares/forestsaustralia',
    highlights: [
      'Nuôi trồng thủy sản chiếm hơn 50% tổng giá trị thủy sản quốc gia.',
      'Quản lí hạn ngạch đánh bắt biển chặt chẽ trong vùng EEZ.',
    ],
  },
  {
    id: 'lib-05',
    title: 'Bản đồ khoáng sản trọng yếu và khu công nghiệp Australia',
    group: 'Bản đồ khoáng sản và công nghiệp',
    sector: EconomicSector.INDUSTRY,
    sectorLabel: 'Công nghiệp - xây dựng',
    mediaType: 'Bản đồ chuyên đề',
    previewImageUrl: '/src/assets/images/station_pilbara_mining_1794896838252.jpg',
    previewNote: 'Ảnh minh họa mỏ khai thác quặng sắt Pilbara (dữ liệu gốc từ Geoscience Australia).',
    description:
      'Phân bố mỏ quặng sắt vùng Pilbara (WA), bô-xít, lithium, vàng, bể than Bowen (QLD) và các trung tâm công nghiệp chế tạo ven biển đông nam.',
    source: 'Geoscience Australia',
    year: '2023',
    referenceUrl: 'https://www.ga.gov.au/scientific-topics/minerals/mineral-resources-and-advice',
    highlights: [
      'Australia đứng số 1 thế giới về sản lượng khai thác quặng sắt, lithium và bô-xít.',
      'Công nghiệp chế biến tập trung tại Sydney, Melbourne, Brisbane, Adelaide.',
    ],
  },
  {
    id: 'lib-06',
    title: 'Hệ thống cảng biển xuất khẩu, đường sắt và hàng không',
    group: 'Bản đồ giao thông và cảng biển',
    sector: EconomicSector.SERVICES,
    sectorLabel: 'Dịch vụ',
    mediaType: 'Bản đồ chuyên đề',
    previewImageUrl: '/src/assets/images/station_maritime_port_airport_1794897588099.jpg',
    previewNote: 'Ảnh minh họa tổ hợp cảng biển - đường sắt - sân bay (dữ liệu gốc từ BITRE).',
    description:
      'Mạng lưới cảng container (Melbourne, Port Botany, Brisbane, Fremantle), cảng hàng rời (Port Hedland, Dampier) và sân bay cửa ngõ quốc tế.',
    source: 'Australian Government – BITRE',
    year: '2023',
    referenceUrl: 'https://www.bitre.gov.au/statistics/maritime',
    highlights: [
      'Hơn 98% khối lượng hàng hóa ngoại thương thông qua cảng biển.',
      'Kết nối chặt chẽ giữa vùng mỏ/nông trại nội địa với chuỗi cung ứng châu Á.',
    ],
  },
  {
    id: 'lib-07',
    title: 'Bản đồ trung tâm tài chính, giáo dục và du lịch trọng điểm',
    group: 'Bản đồ các trung tâm dịch vụ',
    sector: EconomicSector.SERVICES,
    sectorLabel: 'Dịch vụ',
    mediaType: 'Bản đồ chuyên đề',
    previewImageUrl: '/src/assets/images/station_sydney_finance_port_1794896839116.jpg',
    previewNote: 'Ảnh minh họa trung tâm tài chính - thương mại Sydney (tư liệu ABS & Tourism Australia).',
    description:
      'Phân bố các trung tâm dịch vụ Sydney, Melbourne, thủ đô Canberra và hành lang du lịch sinh thái Great Barrier Reef (Queensland).',
    source: 'Tourism Australia / UN Tourism',
    year: '2023',
    referenceUrl: 'https://www.tourism.australia.com/en/markets-and-stats.html',
    highlights: [
      'Sydney và Melbourne dẫn đầu về tài chính, bảo hiểm và sinh viên quốc tế.',
      'Great Barrier Reef là di sản thiên nhiên biển mang tầm vóc toàn cầu.',
    ],
  },
  {
    id: 'lib-08',
    title: 'Bộ số liệu GDP, cơ cấu kinh tế 3 khu vực và dân số Australia',
    group: 'Số liệu GDP và cơ cấu kinh tế',
    sector: 'overview',
    sectorLabel: 'Tổng quan & Kinh tế vĩ mô',
    mediaType: 'Bộ số liệu',
    previewImageUrl: '/src/assets/images/hero_australia_economy_1794896836554.jpg',
    previewNote: 'Số liệu tổng hợp từ World Bank & Australian Bureau of Statistics.',
    description:
      'Thống kê GDP danh nghĩa (~1,72 nghìn tỉ USD năm 2023), tỉ trọng đóng góp vào GDP của Dịch vụ (~67%), Công nghiệp - xây dựng (~26%) và Nông - lâm - thủy sản (~2,5%).',
    source: 'World Bank & Australian Bureau of Statistics (ABS)',
    year: '2024',
    referenceUrl: 'https://data.worldbank.org/country/australia',
    highlights: [
      'Dịch vụ giữ vai trò trụ cột lớn nhất về cả GDP và việc làm.',
      'Tỉ trọng chuyển dịch năng lượng tái tạo đạt 35% sản lượng điện năm 2023 (DCCEEW).',
    ],
  },
  {
    id: 'lib-09',
    title: 'Số liệu sản xuất và xuất khẩu nông sản, khoáng sản chủ lực',
    group: 'Số liệu sản xuất, xuất khẩu nông sản và khoáng sản',
    sector: EconomicSector.INDUSTRY,
    sectorLabel: 'Nông nghiệp & Khai khoáng',
    mediaType: 'Bộ số liệu',
    previewImageUrl: '/src/assets/images/station_manufacturing_plant_1794897588546.jpg',
    previewNote: 'Dữ liệu thương mại hàng hóa từ FAO, ABS & Geoscience Australia.',
    description:
      'So sánh khối lượng sản xuất và xuất khẩu lúa mì (~40,5 triệu tấn 2022–2023), thịt bò, len cừu cùng quặng sắt, than đá, khí LNG và lithium.',
    source: 'FAO / ABARES / ABS',
    year: '2023',
    referenceUrl: 'https://www.fao.org/faostat/en/#country/10',
    highlights: [
      'Khoáng sản và năng lượng chiếm hơn một nửa tổng kim ngạch xuất khẩu hàng hóa.',
      'Nông sản xuất khẩu khoảng 70% tổng sản lượng trong nước.',
    ],
  },
  {
    id: 'lib-10',
    title: 'Cổng tư liệu hình ảnh & video hoạt động kinh tế Australia',
    group: 'Hình ảnh các hoạt động kinh tế thực tế',
    sector: EconomicSector.SERVICES,
    sectorLabel: 'Tư liệu trực quan đa ngành',
    mediaType: 'Cổng video tư liệu',
    previewImageUrl: '/src/assets/images/station_reef_education_1794896840931.jpg',
    previewNote: 'Liên kết tới kho ảnh và video tư liệu đã kiểm chứng của chính phủ và tổ chức quốc tế.',
    description:
      'Tập hợp đường dẫn chính thức tới kho hình ảnh, phim tư liệu địa chất, nông nghiệp và du lịch do Chính phủ Australia, UN Tourism và Tourism Australia phát hành.',
    source: 'Australian Government / UN Tourism',
    year: '2024',
    referenceUrl: 'https://www.unwto.org/tourism-data/un-tourism-tourism-dashboard',
    highlights: [
      'Cung cấp nguồn ảnh thực địa đã xác minh phục vụ báo cáo của học sinh và bài giảng giáo viên.',
    ],
  },
];

export const SECTOR_COMPARISON_DATA = [
  {
    sector: EconomicSector.AGRICULTURE,
    name: 'Nông - lâm - thủy sản',
    gdpShare: 2.5,
    laborShare: 2.6,
    exportGoodsShare: 13,
    keyProducts: 'Lúa mì, thịt bò, len cừu, sữa, gỗ trồng, cá hồi Tasmania',
    spatialPattern: 'Vành đai lúa mì Tây/Đông Nam, đồng cỏ nội địa & Queensland, bờ biển Tasmania',
    naturalFactors: 'Khí hậu đa dạng nhưng nội địa khô hạn; đồng cỏ rộng; nước ngầm Great Artesian; EEZ biển rộng.',
    socioEconomicFactors: 'Cơ giới hóa, nông nghiệp chính xác, tiêu chuẩn kiểm dịch cao, phụ thuộc xuất khẩu châu Á.',
  },
  {
    sector: EconomicSector.INDUSTRY,
    name: 'Công nghiệp - xây dựng',
    gdpShare: 26.5,
    laborShare: 21.0,
    exportGoodsShare: 68,
    keyProducts: 'Quặng sắt, lithium, than đá, LNG, thực phẩm chế biến, luyện kim, năng lượng tái tạo',
    spatialPattern: 'Khai khoáng tại Pilbara (WA) & QLD; chế biến - xây dựng tại Sydney, Melbourne, Brisbane, Adelaide',
    naturalFactors: 'Khiên cổ giàu khoáng sản kim loại; bức xạ mặt trời & gió mạnh cho năng lượng sạch.',
    socioEconomicFactors: 'Công nghệ tự động hóa mỏ, đường sắt - cảng chuyên dụng, vốn đầu tư và chính sách chuyển dịch xanh.',
  },
  {
    sector: EconomicSector.SERVICES,
    name: 'Dịch vụ',
    gdpShare: 71.0,
    laborShare: 76.4,
    exportGoodsShare: 19,
    keyProducts: 'Tài chính - ngân hàng, thương mại, logistics cảng biển - hàng không, giáo dục đại học, du lịch',
    spatialPattern: 'Tập trung cực mạnh tại Sydney, Melbourne, Brisbane, Perth, Canberra & Great Barrier Reef',
    naturalFactors: 'Vịnh cảng nước sâu tự nhiên, múi giờ kết nối châu Á - Thái Bình Dương, di sản sinh thái biển.',
    socioEconomicFactors: 'Đô thị hóa ~86%, nhân lực trình độ cao, hệ thống đại học uy tín, thể chế tài chính ổn định.',
  },
];
