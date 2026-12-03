import type { Locale } from "@/types";

export interface Dictionary {
  nav: {
    home: string;
    about: string;
    products: string;
    projects: string;
    oemFactory: string;
    news: string;
    contact: string;
    search: string;
    admin: string;
    hotlineLabel: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    subtitle: string;
    ctaCatalog: string;
    ctaOem: string;
    stat1Val: string;
    stat1Label: string;
    stat2Val: string;
    stat2Label: string;
    stat3Val: string;
    stat3Label: string;
    stat4Val: string;
    stat4Label: string;
  };
  home: {
    categoriesKicker: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    viewCategory: string;
    featuredKicker: string;
    featuredTitle: string;
    featuredSubtitle: string;
    viewAllProducts: string;
    videoKicker: string;
    videoTitle: string;
    videoSubtitle: string;
    oemKicker: string;
    oemTitle: string;
    oemSubtitle: string;
    oemBullets: string[];
    oemCta: string;
    projectsKicker: string;
    projectsTitle: string;
    projectsSubtitle: string;
    newsKicker: string;
    newsTitle: string;
    newsSubtitle: string;
    viewAllNews: string;
    ctaBandTitle: string;
    ctaBandSubtitle: string;
    ctaBandContact: string;
    ctaBandZalo: string;
  };
  catalog: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    filterTitle: string;
    resetFilters: string;
    category: string;
    allCategories: string;
    tempMode: string;
    allTempModes: string;
    tempModes: {
      freezer: string;
      chiller: string;
      dual: string;
      specialty: string;
    };
    doorType: string;
    allDoorTypes: string;
    doorTypes: {
      inox: string;
      "glass-low-e": string;
      "sliding-glass": string;
    };
    doorCount: string;
    allDoors: string;
    capacity: string;
    allCapacities: string;
    capRanges: {
      under300: string;
      from300to600: string;
      from600to1200: string;
      over1200: string;
    };
    coolingType: string;
    allCooling: string;
    coolingTypes: {
      fan: string;
      direct: string;
    };
    showingCount: string;
    noResults: string;
    factoryBadge: string;
    contactConsult: string;
    viewSpecs: string;
    zaloQuick: string;
  };
  productDetail: {
    breadcrumbProducts: string;
    modelCode: string;
    consultTitle: string;
    consultNote: string;
    contactBtn: string;
    chatZalo: string;
    callHotline: string;
    specsTitle: string;
    specLabels: {
      model: string;
      dimensions: string;
      capacity: string;
      weight: string;
      tempRange: string;
      totalPower: string;
      compressor: string;
      refrigerant: string;
      material: string;
      coolingType: string;
      doorConfig: string;
      coolDown: string;
    };
    tabs: {
      design: string;
      operation: string;
      policy: string;
    };
    policySupportTitle: string;
    policyWarrantyTitle: string;
    advantagesTitle: string;
    advantagesSubtitle: string;
    advantagesItems: { title: string; points: string[] }[];
    advantagesNote: string;
    relatedTitle: string;
    doorsSuffix: string;
    accessoriesTitle: string;
    accessoriesNote: string;
    accessoriesColItem: string;
    accessoriesColQty: string;
    accessoriesColStatus: string;
    accessoriesOptionalBadge: string;
    operationGuideTitle: string;
  };
  contactForm: {
    nameLabel: string;
    phoneLabel: string;
    emailLabel: string;
    companyLabel: string;
    provinceLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitting: string;
    refCode: string;
    errorGeneric: string;
  };
  oemPage: {
    kicker: string;
    title: string;
    subtitle: string;
    capTitle: string;
    capCards: { title: string; desc: string; metric: string }[];
    processTitle: string;
    processSteps: { step: string; title: string; desc: string }[];
    dealerTitle: string;
    dealerBenefits: string[];
    formSectionTitle: string;
    formSectionSubtitle: string;
    inquiryTypes: {
      "oem-custom": string;
      dealer: string;
      project: string;
    };
    volumeLabel: string;
    volumePlaceholder: string;
    specNotesLabel: string;
    specNotesPlaceholder: string;
    attachmentLabel: string;
    attachmentPlaceholder: string;
    submitBtn: string;
    successTitle: string;
    successDesc: string;
  };
  newsPage: {
    title: string;
    subtitle: string;
    readMore: string;
    minRead: string;
    backToNews: string;
    relatedProductsTitle: string;
  };
  contactPage: {
    title: string;
    subtitle: string;
    companyInfoTitle: string;
    taxCodeLabel: string;
    factoryLabel: string;
    hotlineLabel: string;
    emailLabel: string;
    hoursLabel: string;
    zaloCta: string;
    formTitle: string;
    formSubtitle: string;
    submitBtn: string;
  };
  footer: {
    aboutText: string;
    quickLinks: string;
    productLines: string;
    contactTitle: string;
    warrantyBadge: string;
    copyright: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  vi: {
    nav: {
      home: "Trang chủ",
      about: "Về chúng tôi",
      products: "Sản phẩm",
      projects: "Dự án",
      oemFactory: "Nhà máy & OEM / Đại lý",
      news: "Tin tức",
      contact: "Liên hệ",
      search: "Tìm kiếm",
      admin: "Quản trị",
      hotlineLabel: "Hotline",
    },
    hero: {
      badge: "NHÀ MÁY SẢN XUẤT & GIA CÔNG OEM TẠI HÀ NỘI",
      titleLine1: "Thiết Bị Lạnh Công Nghiệp",
      titleHighlight: "Chuẩn Kỹ Thuật Cho Bếp F&B & Đại Lý",
      subtitle:
        "Sản xuất trực tiếp tủ đông inox, tủ mát inox, tủ bảo quản bia & máy lạnh nhanh bia, bàn lạnh, bàn salad và tủ lạnh customize theo yêu cầu. Tối ưu cho khí hậu nóng ẩm Việt Nam với môi chất R290 tiết kiệm điện và bảo hành máy nén tới 36 tháng.",
      ctaCatalog: "Khám phá 50+ Model sản phẩm",
      ctaOem: "Hợp tác OEM / Đại lý",
      stat1Val: "24 Tháng",
      stat1Label: "Bảo hành toàn bộ thiết bị",
      stat2Val: "36 Tháng",
      stat2Label: "Bảo hành máy nén & dàn đồng",
      stat3Val: "30 Ngày",
      stat3Label: "Hỗ trợ đổi mới lỗi kỹ thuật NSX",
      stat4Val: "24 Giờ",
      stat4Label: "Hỗ trợ kỹ thuật nhanh tại Hà Nội",
    },
    home: {
      categoriesKicker: "HỆ SINH THÁI THIẾT BỊ LẠNH",
      categoriesTitle: "Danh Mục Sản Phẩm Chủ Lực",
      categoriesSubtitle:
        "Thiết kế đồng bộ từ inox phủ nano chống vân tay, lòng inox bóng gương, foam PU mật độ cao đến hệ thống quạt gió tuần hoàn không đóng tuyết.",
      viewCategory: "Xem danh mục",
      featuredKicker: "MODEL TIÊU BIỂU",
      featuredTitle: "Sản Phẩm Được Nhà Hàng & Chuỗi F&B Tin Dùng",
      featuredSubtitle:
        "Thông số kỹ thuật minh bạch theo từng kích thước và dung tích, sản xuất trực tiếp tại nhà máy Điện Lạnh Nhật Phát Hà Nội.",
      viewAllProducts: "Xem toàn bộ 52 sản phẩm",
      videoKicker: "VIDEO GIỚI THIỆU NHÀ MÁY & SẢN PHẨM",
      videoTitle: "Toàn Cảnh Dây Chuyền Sản Xuất & Các Dòng Thiết Bị Lạnh Nhật Phát",
      videoSubtitle:
        "Bấm xem nhanh trong 32 giây: bàn lạnh inox, tủ bảo quản bia & máy lạnh nhanh 60L, tủ đứng 600L–1750L và quy trình sản xuất trực tiếp tại Hà Nội.",
      oemKicker: "NĂNG LỰC SẢN XUẤT & GIA CÔNG OEM",
      oemTitle: "Chủ Động Nhà Máy Tại Đại Lộ Thăng Long – Đáp Ứng Mọi Yêu Cầu OEM & Customize",
      oemSubtitle:
        "Điện Lạnh Nhật Phát trực tiếp thiết kế, gia công cơ khí chính xác, đổ foam cách nhiệt và kiểm thử nhiệt độ xuất xưởng cho các thương hiệu F&B, khách sạn, siêu thị và đối tác phân phối toàn quốc.",
      oemBullets: [
        "Gia công OEM theo thương hiệu riêng (Private Label) với dải dung tích từ 72L đến 1.750L",
        "Tùy biến kích thước, vật liệu Inox 304/201, cánh kính Low-E sấy điện hoặc kính lùa 2 mặt",
        "Kiểm định hạ nhiệt thực tế trong điều kiện nhiệt độ môi trường 28 – 32°C trước khi xuất xưởng",
        "Hỗ trợ đầy đủ tài liệu kỹ thuật, sẵn linh kiện thay thế và bảo trì trọn đời toàn quốc",
      ],
      oemCta: "Tìm hiểu Nhà máy & Hợp tác OEM",
      projectsKicker: "DỰ ÁN TRIỂN KHAI",
      projectsTitle: "Đồng Hành Cùng Nhà Hàng, Khách Sạn & Bếp Công Nghiệp",
      projectsSubtitle:
        "Cung cấp trọn bộ giải pháp bảo quản lạnh cho hệ thống bếp trung tâm, chuỗi quán café, khách sạn và siêu thị trên toàn quốc.",
      newsKicker: "KIẾN THỨC ĐIỆN LẠNH & F&B",
      newsTitle: "Tin Tức & Cẩm Nang Kỹ Thuật",
      newsSubtitle:
        "Hướng dẫn chọn dung tích tủ lạnh công nghiệp, cách bảo trì dàn nóng tiết kiệm điện và tiêu chuẩn bố trí bếp ăn chuyên nghiệp.",
      viewAllNews: "Xem tất cả bài viết",
      ctaBandTitle: "Cần Tư Vấn Kỹ Thuật Hoặc Tham Quan Nhà Máy Sản Xuất?",
      ctaBandSubtitle:
        "Đội ngũ kỹ sư Điện Lạnh Nhật Phát sẵn sàng tư vấn kích thước, công suất lắp đặt và giải pháp gia công OEM phù hợp với mặt bằng thực tế.",
      ctaBandContact: "Gửi thông tin liên hệ",
      ctaBandZalo: "Chat Zalo kỹ thuật ngay",
    },
    catalog: {
      title: "Danh Mục Thiết Bị Lạnh Công Nghiệp",
      subtitle:
        "Tra cứu thông số kỹ thuật theo dòng máy, dải nhiệt độ, dung tích, số cánh, vật liệu cánh và công nghệ làm lạnh.",
      searchPlaceholder: "Tìm theo mã model (VD: NUF-4S128, NCR-2S126, NL900F.3M.S), kích thước...",
      filterTitle: "Bộ lọc thông số kỹ thuật",
      resetFilters: "Xóa bộ lọc",
      category: "Dòng sản phẩm",
      allCategories: "Tất cả danh mục",
      tempMode: "Chế độ nhiệt độ",
      allTempModes: "Tất cả chế độ",
      tempModes: {
        freezer: "Tủ đông (-18°C ~ 0°C)",
        chiller: "Tủ mát (0°C ~ 10°C)",
        dual: "Đông – Mát kết hợp",
        specialty: "Nhiệt độ chuyên dụng (Kem / Rượu / Y tế)",
      },
      doorType: "Loại cánh tủ",
      allDoorTypes: "Tất cả loại cánh",
      doorTypes: {
        inox: "Cánh Inox phủ Nano",
        "glass-low-e": "Cánh kính Low-E sấy điện",
        "sliding-glass": "Cánh kính lùa 2 mặt",
      },
      doorCount: "Số cánh",
      allDoors: "Tất cả",
      capacity: "Dung tích (Lít)",
      allCapacities: "Mọi dung tích",
      capRanges: {
        under300: "Dưới 300L (Bếp nhỏ / Quầy bar)",
        from300to600: "300L – 600L (Quy mô vừa)",
        from600to1200: "600L – 1.200L (Nhà hàng / Khách sạn)",
        over1200: "Trên 1.200L (Bếp trung tâm)",
      },
      coolingType: "Công nghệ làm lạnh",
      allCooling: "Tất cả",
      coolingTypes: {
        fan: "Quạt gió tuần hoàn (Không đóng tuyết)",
        direct: "Làm lạnh trực tiếp",
      },
      showingCount: "Hiển thị",
      noResults:
        "Không tìm thấy model phù hợp với bộ lọc hiện tại. Hãy thử bỏ bớt tiêu chí lọc hoặc liên hệ tư vấn thiết kế Customize theo yêu cầu.",
      factoryBadge: "Sản xuất tại nhà máy Nhật Phát",
      contactConsult: "Liên hệ tư vấn",
      viewSpecs: "Xem thông số",
      zaloQuick: "Chat Zalo",
    },
    productDetail: {
      breadcrumbProducts: "Sản phẩm",
      modelCode: "Mã Model",
      consultTitle: "Tư vấn kỹ thuật & Thông tin sản phẩm",
      consultNote:
        "Đội ngũ kỹ sư nhà máy Nhật Phát hỗ trợ tư vấn kích thước, công suất lắp đặt phù hợp cho bếp nhà hàng, quán bia và đối tác OEM.",
      contactBtn: "Gửi yêu cầu tư vấn",
      chatZalo: "Chat Zalo kỹ thuật",
      callHotline: "Gọi Hotline",
      specsTitle: "Bảng Thông Số Kỹ Thuật",
      specLabels: {
        model: "Mã Model",
        dimensions: "Kích thước (D x R x C)",
        capacity: "Dung tích",
        weight: "Trọng lượng",
        tempRange: "Dải nhiệt độ",
        totalPower: "Công suất tổng",
        compressor: "Máy nén",
        refrigerant: "Môi chất / Điện áp",
        material: "Vật liệu & Dàn lạnh",
        coolingType: "Công nghệ làm lạnh",
        doorConfig: "Cấu tạo cánh",
        coolDown: "Thời gian hạ nhiệt (28–32°C)",
      },
      tabs: {
        design: "Cấu tạo & Thiết kế",
        operation: "Vận hành & Công nghệ",
        policy: "Bảo hành & Hỗ trợ kỹ thuật",
      },
      policySupportTitle: "Hỗ trợ kỹ thuật & Lắp đặt toàn quốc",
      policyWarrantyTitle: "Bảo hành chính hãng tại nhà máy",
      advantagesTitle: "Ưu Điểm Vượt Trội Của Thiết Bị Lạnh Nhật Phát",
      advantagesSubtitle:
        "Chất lượng xốp cách nhiệt tốt là nền tảng tạo nên một chiếc tủ lạnh bền bỉ, giữ nhiệt sâu ổn định và tiết kiệm điện năng.",
      advantagesItems: [
        {
          title: "1. Xốp PU mật độ cao – Bề mặt phẳng mịn",
          points: [
            "Bề mặt inox phẳng đẹp, ít biến dạng, không phồng rộp hay lồi lõm.",
            "Cách nhiệt vượt trội, giữ nhiệt ổn định và hạn chế đọng sương vỏ tủ.",
          ],
        },
        {
          title: "2. Độ dày lớp xốp đạt chuẩn 40 – 60mm",
          points: [
            "Kiểm soát độ dày đồng bộ giúp máy nén chạy nhẹ tải, giảm điện tiêu thụ.",
            "Bảo vệ thực phẩm an toàn ngay cả trong môi trường bếp nóng ẩm.",
          ],
        },
        {
          title: "3. Kết cấu xốp mịn, đồng đều không lỗ rỗng",
          points: [
            "Công nghệ đổ foam áp lực cao cho độ bám dính chắc vào thành inox.",
            "Không xuất hiện lỗ rỗng khí gây thất thoát hơi lạnh theo thời gian.",
          ],
        },
        {
          title: "4. Kết cấu cơ khí cứng cáp – Góc tủ kín khít",
          points: [
            "Bề mặt inox sáng đẹp không gợn sóng, góc tủ chắc chắn không hở sáng.",
            "Thành tủ đầm chắc, vận hành êm ái và không rung lắc.",
          ],
        },
      ],
      advantagesNote:
        "Nhật Phát đồng hành cùng khách hàng bằng chất lượng vượt trội, thông số kỹ thuật minh bạch trực tiếp từ nhà máy.",
      relatedTitle: "Sản Phẩm Cùng Dòng Máy",
      doorsSuffix: "cánh",
      accessoriesTitle: "Phụ Kiện Chiết Rót Talos Đồng Bộ (Tùy Chọn)",
      accessoriesNote:
        "Hệ thống phụ kiện chiết rót Talos đồng bộ có thể tùy chọn lắp đặt theo nhu cầu sử dụng thực tế. Liên hệ Hotline hoặc Zalo để được kỹ thuật viên tư vấn chi tiết.",
      accessoriesColItem: "Phụ kiện đồng bộ",
      accessoriesColQty: "SL chuẩn",
      accessoriesColStatus: "Tùy chọn",
      accessoriesOptionalBadge: "Tùy chọn theo bộ",
      operationGuideTitle: "Hướng Dẫn Lắp Đặt, Vận Hành & Bảo Dưỡng (4 Bước)",
    },
    contactForm: {
      nameLabel: "Họ và tên *",
      phoneLabel: "Số điện thoại / Zalo *",
      emailLabel: "Email liên hệ *",
      companyLabel: "Tên nhà hàng / Công ty / Đơn vị",
      provinceLabel: "Tỉnh / Thành phố",
      notesLabel: "Nội dung cần tư vấn *",
      notesPlaceholder:
        "VD: Cần tư vấn thông số lắp đặt cho bếp nhà hàng hoặc tìm hiểu hợp tác OEM...",
      submitting: "Đang gửi thông tin...",
      refCode: "Mã hồ sơ",
      errorGeneric: "Có lỗi xảy ra khi gửi thông tin. Vui lòng thử lại hoặc gọi trực tiếp Hotline.",
    },
    oemPage: {
      kicker: "NHÀ MÁY SẢN XUẤT · OEM · HỢP TÁC ĐẠI LÝ",
      title: "Nhà Máy Điện Lạnh Nhật Phát — Đối Tác OEM & Phân Phối Toàn Quốc",
      subtitle:
        "Tọa lạc tại Sân Bóng Phượng Cách, Quốc Oai, Hà Nội — làm chủ hoàn toàn quy trình cơ khí inox, đổ foam PU, lắp ráp hệ lạnh R290 và kiểm định vận hành thực tế.",
      capTitle: "Năng Lực Dây Chuyền Nhà Máy",
      capCards: [
        {
          metric: "CNC & Chấn gấp",
          title: "Gia công vỏ Inox 201 Nano & Inox 304",
          desc: "Hệ thống cắt laser, đột dập CNC và bo góc mềm mại, đảm bảo độ kín khít thân tủ và thẩm mỹ bếp công nghiệp.",
        },
        {
          metric: "PU High-Density",
          title: "Công nghệ đổ Foam cách nhiệt mật độ cao",
          desc: "Tối ưu giữ nhiệt sâu tới -20°C trong môi trường bếp nóng ẩm Việt Nam, giảm tiêu hao điện năng vận hành.",
        },
        {
          metric: "R290 & Donper / Embraco",
          title: "Hệ lạnh chuẩn công nghiệp & Test 28–32°C",
          desc: "100% sản phẩm được test khả năng hạ nhiệt, xả đá tự động và rò rỉ gas trước khi xuất kho.",
        },
        {
          metric: "Kho xưởng Hà Nội",
          title: "Bảo hành 24–36 tháng & Hậu mãi trực tiếp",
          desc: "Sẵn kho máy và linh kiện chính hãng trực tiếp tại nhà máy Hà Nội (Sân Bóng Phượng Cách, Quốc Oai), giao hàng & hỗ trợ kỹ thuật toàn quốc.",
        },
      ],
      processTitle: "Quy Trình Gia Công OEM & Thiết Kế Customize (5 Bước)",
      processSteps: [
        {
          step: "01",
          title: "Tiếp nhận bản vẽ & yêu cầu",
          desc: "Khảo sát không gian bếp/quầy hoặc tiếp nhận spec kích thước, dải nhiệt, vật liệu Inox 304/201 và nhận diện thương hiệu OEM.",
        },
        {
          step: "02",
          title: "Thiết kế kỹ thuật & phương án sản xuất",
          desc: "Đội kỹ sư lên bản vẽ 2D/3D, tính toán công suất máy nén phù hợp và đề xuất phương án sản xuất tối ưu theo quy mô.",
        },
        {
          step: "03",
          title: "Chế tạo mẫu & duyệt thực tế",
          desc: "Sản xuất sản phẩm mẫu (prototype) cho đơn OEM/Customize để đối tác kiểm tra thực tế độ hoàn thiện và hiệu suất lạnh.",
        },
        {
          step: "04",
          title: "Sản xuất hàng loạt & QC 100%",
          desc: "Sản xuất đồng bộ theo dây chuyền, chạy thử tải nhiệt trong phòng test 28–32°C và dán tem thông số/bảo hành.",
        },
        {
          step: "05",
          title: "Bàn giao & đồng hành hậu mãi",
          desc: "Hỗ trợ vận chuyển, lắp đặt toàn quốc và bảo trì kỹ thuật trọn đời cùng nguồn linh kiện sẵn kho.",
        },
      ],
      dealerTitle: "Chính Sách Hợp Tác Đại Lý Toàn Quốc",
      dealerBenefits: [
        "Hợp tác trực tiếp với nhà máy sản xuất tại Hà Nội, chủ động nguồn hàng và tiến độ dự án.",
        "Hơn 50 model tiêu chuẩn sẵn kho, đáp ứng kịp thời cho các công trình bếp công nghiệp.",
        "Hỗ trợ đầy đủ tài liệu kỹ thuật, bảng thông số, hình ảnh sản phẩm và tư vấn giải pháp cho chủ đầu tư.",
        "Chính sách bảo hành minh bạch: 30 ngày đổi mới lỗi NSX, 24 tháng thiết bị, 36 tháng máy nén & dàn đồng.",
        "Nhận sản xuất gia công Customize / OEM riêng cho các đơn vị setup bếp công nghiệp và nhà thầu cơ điện lạnh.",
      ],
      formSectionTitle: "Đăng Ký Tư Vấn Gia Công OEM / Hợp Tác Đại Lý / Dự Án",
      formSectionSubtitle:
        "Chọn đúng nhu cầu hợp tác bên dưới. Thông tin sẽ được chuyển trực tiếp tới Ban Giám Đốc Kinh Doanh & Kỹ thuật nhà máy.",
      inquiryTypes: {
        "oem-custom": "Gia công OEM / Tủ lạnh Customize theo yêu cầu",
        dealer: "Đăng ký hợp tác Đại lý phân phối toàn quốc",
        project: "Tư vấn thiết bị dự án Nhà hàng / Khách sạn / Siêu thị",
      },
      volumeLabel: "Sản lượng / Quy mô dự kiến",
      volumePlaceholder: "VD: 10–20 tủ/tháng, hoặc combo thiết bị cho nhà hàng 300m²",
      specNotesLabel: "Mô tả yêu cầu kỹ thuật / Nội dung hợp tác *",
      specNotesPlaceholder:
        "Mô tả kích thước mong muốn, dải nhiệt độ, loại cánh Inox/Kính, khu vực hoạt động hoặc yêu cầu in logo OEM...",
      attachmentLabel: "Link bản vẽ kỹ thuật / Ảnh mẫu (Google Drive, PDF, CAD — tùy chọn)",
      attachmentPlaceholder: "https://drive.google.com/...",
      submitBtn: "Gửi thông tin hợp tác ngay",
      successTitle: "Đã tiếp nhận thông tin hợp tác!",
      successDesc:
        "Cảm ơn bạn đã kết nối với Nhà máy Điện Lạnh Nhật Phát. Chúng tôi đã gửi email xác nhận và sẽ phản hồi trực tiếp trong ngày làm việc.",
    },
    newsPage: {
      title: "Kiến Thức & Tin Tức Điện Lạnh Công Nghiệp",
      subtitle:
        "Cẩm nang kỹ thuật chọn tủ đông mát inox, tối ưu chi phí vận hành bếp F&B và cập nhật công nghệ làm lạnh R290 mới nhất.",
      readMore: "Đọc chi tiết",
      minRead: "phút đọc",
      backToNews: "Quay lại danh sách bài viết",
      relatedProductsTitle: "Thiết Bị Lạnh Đề Xuất",
    },
    contactPage: {
      title: "Liên Hệ Điện Lạnh Nhật Phát",
      subtitle:
        "Kết nối trực tiếp với nhà máy sản xuất tại An Khánh – Hà Nội để được tư vấn kỹ thuật, đặt lịch tham quan xưởng hoặc hỗ trợ bảo hành.",
      companyInfoTitle: "Thông Tin Pháp Lý & Nhà Máy",
      taxCodeLabel: "Mã số thuế",
      factoryLabel: "Địa chỉ nhà máy",
      hotlineLabel: "Hotline / Zalo Kinh doanh",
      emailLabel: "Email liên hệ",
      hoursLabel: "Giờ làm việc",
      zaloCta: "Nhắn tin Zalo trực tiếp",
      formTitle: "Gửi Yêu Cầu Liên Hệ Nhanh",
      formSubtitle: "Để lại thông tin, đội ngũ Nhật Phát sẽ liên hệ lại và gửi email xác nhận tự động.",
      submitBtn: "Gửi thông tin liên hệ",
    },
    footer: {
      aboutText:
        "Đơn vị trực tiếp sản xuất, gia công OEM và cung cấp giải pháp thiết bị lạnh công nghiệp & thương mại cho nhà hàng, khách sạn, bếp ăn công nghiệp và đại lý trên toàn quốc.",
      quickLinks: "Liên kết nhanh",
      productLines: "Dòng sản phẩm chính",
      contactTitle: "Thông tin nhà máy",
      warrantyBadge: "Bảo hành 24T thiết bị · 36T máy nén · Hỗ trợ kỹ thuật trọn đời",
      copyright: "Bản quyền thuộc về Công ty TNHH TM & SX Điện Lạnh Nhật Phát.",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      products: "Products",
      projects: "Projects",
      oemFactory: "Factory & OEM / Dealers",
      news: "News",
      contact: "Contact",
      search: "Search",
      admin: "Admin",
      hotlineLabel: "Hotline",
    },
    hero: {
      badge: "DIRECT COMMERCIAL REFRIGERATION FACTORY & OEM IN HANOI",
      titleLine1: "Industrial Stainless Refrigeration",
      titleHighlight: "Engineered for F&B Chains & Distributors",
      subtitle:
        "Direct manufacturer of upright stainless freezers & chillers, draft beer coolers & flash chillers, refrigerated prep counters, saladettes, and custom OEM units. Built for tropical commercial kitchens with eco-friendly R290 refrigerant and up to 36-month compressor warranty.",
      ctaCatalog: "Explore 50+ Commercial Models",
      ctaOem: "OEM & Dealer Partnership",
      stat1Val: "24 Months",
      stat1Label: "Full-unit warranty",
      stat2Val: "36 Months",
      stat2Label: "Compressor & copper coil warranty",
      stat3Val: "30 Days",
      stat3Label: "Factory defect technical replacement",
      stat4Val: "24 Hours",
      stat4Label: "Rapid technical support in Hanoi",
    },
    home: {
      categoriesKicker: "PRODUCT ECOSYSTEM",
      categoriesTitle: "Core Commercial Refrigeration Lines",
      categoriesSubtitle:
        "Engineered with nano-coated anti-fingerprint stainless steel, mirror-finish interior cavities, high-density PU insulation, and frost-free fan cooling.",
      viewCategory: "View category",
      featuredKicker: "FEATURED MODELS",
      featuredTitle: "Trusted by Restaurants, Hotels & F&B Chains",
      featuredSubtitle:
        "Transparent technical specs across every footprint and capacity, manufactured directly at Nhat Phat Refrigeration Factory in Hanoi.",
      viewAllProducts: "View all 52 products",
      videoKicker: "FACTORY & PRODUCT SHOWCASE VIDEO",
      videoTitle: "Inside Nhat Phat Factory & Core Commercial Refrigeration Lines",
      videoSubtitle:
        "Watch our 32-second overview covering stainless prep counters, draft beer flash chillers, upright freezers, and direct Hanoi manufacturing.",
      oemKicker: "MANUFACTURING & OEM CAPABILITY",
      oemTitle: "Direct Factory on Thang Long Blvd — Built for OEM & Custom Refrigeration",
      oemSubtitle:
        "Nhat Phat Refrigeration controls sheet-metal CNC fabrication, PU foaming, R290 cooling assembly, and 28–32°C ambient performance testing in-house for nationwide distributors and hospitality projects.",
      oemBullets: [
        "Private-label OEM manufacturing across 72L to 1,750L commercial footprints",
        "Custom dimensions, SUS304/201 stainless grades, heated Low-E glass, or dual-side sliding glass",
        "100% pull-down temperature tested under 28–32°C tropical ambient conditions before dispatch",
        "Complete technical documentation, stocked spare parts, and lifetime technical maintenance",
      ],
      oemCta: "Explore Factory & OEM Partnership",
      projectsKicker: "DEPLOYED PROJECTS",
      projectsTitle: "Powering Commercial Kitchens & Hospitality Projects",
      projectsSubtitle:
        "Delivering turnkey cold-chain equipment for central kitchens, hotels, coffee chains, and supermarkets across Vietnam.",
      newsKicker: "ENGINEERING & F&B KNOWLEDGE",
      newsTitle: "Technical Articles & Industry Guides",
      newsSubtitle:
        "Sizing guides for commercial freezers, condenser maintenance best practices, and R290 efficiency insights.",
      viewAllNews: "View all articles",
      ctaBandTitle: "Need Technical Consultation or a Factory Visit?",
      ctaBandSubtitle:
        "Our factory engineers are ready to advise on sizing, power loads, and custom OEM specifications tailored to your site.",
      ctaBandContact: "Contact Our Team",
      ctaBandZalo: "Chat via Zalo Now",
    },
    catalog: {
      title: "Commercial Refrigeration Catalog",
      subtitle:
        "Browse technical specifications by equipment line, temperature range, capacity, door count, door type, and cooling system.",
      searchPlaceholder: "Search by model code (e.g., NUF-4S128, NCR-2S126, NL900F.3M.S), dimensions...",
      filterTitle: "Technical Spec Filters",
      resetFilters: "Reset filters",
      category: "Equipment Line",
      allCategories: "All categories",
      tempMode: "Temperature Mode",
      allTempModes: "All modes",
      tempModes: {
        freezer: "Freezer (-18°C ~ 0°C)",
        chiller: "Chiller (0°C ~ 10°C)",
        dual: "Dual Freeze & Chill",
        specialty: "Specialty (Gelato / Wine / Medical)",
      },
      doorType: "Door Construction",
      allDoorTypes: "All door types",
      doorTypes: {
        inox: "Nano Stainless Steel Door",
        "glass-low-e": "Heated Low-E Glass Door",
        "sliding-glass": "Dual-Side Sliding Glass",
      },
      doorCount: "Door Count",
      allDoors: "Any",
      capacity: "Capacity (Liters)",
      allCapacities: "All capacities",
      capRanges: {
        under300: "Under 300L (Compact / Bar)",
        from300to600: "300L – 600L (Mid-size)",
        from600to1200: "600L – 1,200L (Restaurant / Hotel)",
        over1200: "Over 1,200L (Central Kitchen)",
      },
      coolingType: "Cooling System",
      allCooling: "All systems",
      coolingTypes: {
        fan: "Ventilated Fan Cooling (Frost-Free)",
        direct: "Direct Cooling",
      },
      showingCount: "Showing",
      noResults:
        "No models match your current filters. Try clearing some criteria or contact us for a custom OEM build.",
      factoryBadge: "Direct Factory Model",
      contactConsult: "Contact Us",
      viewSpecs: "View Specs",
      zaloQuick: "Zalo Chat",
    },
    productDetail: {
      breadcrumbProducts: "Products",
      modelCode: "Model Code",
      consultTitle: "Technical Consultation & Product Info",
      consultNote:
        "Our factory engineers advise on footprint sizing, cooling loads, and installation specs for restaurants, draft beer bars, and OEM partners.",
      contactBtn: "Send Inquiry",
      chatZalo: "Chat on Zalo",
      callHotline: "Call Hotline",
      specsTitle: "Technical Specifications",
      specLabels: {
        model: "Model Code",
        dimensions: "Dimensions (W x D x H)",
        capacity: "Net Capacity",
        weight: "Weight",
        tempRange: "Temperature Range",
        totalPower: "Total Power",
        compressor: "Compressor",
        refrigerant: "Refrigerant / Power",
        material: "Body & Cooling System",
        coolingType: "Cooling Technology",
        doorConfig: "Door Configuration",
        coolDown: "Pull-down Time (28–32°C)",
      },
      tabs: {
        design: "Structure & Design",
        operation: "Performance & Technology",
        policy: "Warranty & Support",
      },
      policySupportTitle: "Technical Support & Installation",
      policyWarrantyTitle: "Official Factory Warranty",
      advantagesTitle: "Key Advantages of Nhat Phat Refrigeration",
      advantagesSubtitle:
        "High-density polyurethane insulation is the foundation of a durable, energy-efficient commercial refrigerator.",
      advantagesItems: [
        {
          title: "1. High-Density PU Foam – Smooth Flat Exterior",
          points: [
            "Flat, distortion-free stainless steel panels without blistering or warping.",
            "Superior thermal retention prevents exterior condensation in humid kitchens.",
          ],
        },
        {
          title: "2. Standardized 40 – 60mm Insulation Thickness",
          points: [
            "Precision-calibrated wall thickness lowers compressor workload and power bills.",
            "Holds stable internal temperatures even in hot tropical kitchen environments.",
          ],
        },
        {
          title: "3. Fine, Uniform Micro-Cell Foam Structure",
          points: [
            "High-pressure foaming creates strong adhesion to stainless inner & outer skins.",
            "Eliminates air voids that cause cold loss over years of heavy commercial use.",
          ],
        },
        {
          title: "4. Rigid Mechanical Build – Tight Sealed Corners",
          points: [
            "Clean brushed stainless finish without ripples; tight, light-proof corner joints.",
            "Solid cabinet chassis ensures quiet, vibration-free daily operation.",
          ],
        },
      ],
      advantagesNote:
        "Nhat Phat Refrigeration delivers transparent factory specifications and long-term reliability.",
      relatedTitle: "Related Models in This Line",
      doorsSuffix: "doors",
      accessoriesTitle: "Matched Talos Dispensing Accessories (Optional)",
      accessoriesNote:
        "Matched Talos dispensing accessories can be configured to fit your bar setup. Contact our technical Hotline or Zalo for detailed configuration support.",
      accessoriesColItem: "Accessory Item",
      accessoriesColQty: "Std Qty",
      accessoriesColStatus: "Option",
      accessoriesOptionalBadge: "Optional kit",
      operationGuideTitle: "Installation, Operation & Maintenance Guide (4 Steps)",
    },
    contactForm: {
      nameLabel: "Full Name *",
      phoneLabel: "Phone / Zalo *",
      emailLabel: "Contact Email *",
      companyLabel: "Restaurant / Company / Organization",
      provinceLabel: "City / Province",
      notesLabel: "Inquiry Details *",
      notesPlaceholder:
        "e.g. Need technical sizing advice for a restaurant kitchen or OEM partnership details...",
      submitting: "Submitting...",
      refCode: "Reference Code",
      errorGeneric: "Failed to submit inquiry. Please retry or call our Hotline directly.",
    },
    oemPage: {
      kicker: "FACTORY · OEM MANUFACTURING · DEALER NETWORK",
      title: "Nhat Phat Factory — OEM Manufacturing & Nationwide Distribution",
      subtitle:
        "Located at Phuong Cach Stadium, Quoc Oai, Hanoi — vertically integrated from CNC stainless fabrication and high-density PU foaming to R290 refrigeration assembly and ambient QC testing.",
      capTitle: "In-House Production Capabilities",
      capCards: [
        {
          metric: "CNC Precision",
          title: "Nano-Coated SUS201 & SUS304 Fabrication",
          desc: "Laser cutting, CNC bending, and rounded hygienic corners built for heavy-duty commercial kitchens.",
        },
        {
          metric: "High-Density PU",
          title: "Thermal Insulation Foaming Line",
          desc: "Maintains stable -20°C deep freezing even in hot, humid Vietnamese kitchen environments.",
        },
        {
          metric: "R290 & Donper / Embraco",
          title: "Industrial Cooling & 28–32°C Load Test",
          desc: "Every cabinet undergoes pull-down testing, auto-defrost checks, and leak inspection before shipment.",
        },
        {
          metric: "Hanoi Factory",
          title: "24–36 Month Warranty & Direct Support",
          desc: "Stocked equipment and genuine spare parts directly at our Hanoi factory (Phuong Cach Stadium, Quoc Oai), with nationwide delivery & technical service.",
        },
      ],
      processTitle: "5-Step OEM & Custom Manufacturing Process",
      processSteps: [
        {
          step: "01",
          title: "Specification & Drawing Intake",
          desc: "Review kitchen layout or OEM requirements including dimensions, temperature range, SUS304/201 grade, and branding.",
        },
        {
          step: "02",
          title: "Engineering Design & Production Plan",
          desc: "2D/3D CAD blueprints, compressor thermal sizing, and tailored factory production scheduling.",
        },
        {
          step: "03",
          title: "Prototype & Thermal Validation",
          desc: "Build and test a physical prototype for OEM or custom projects to confirm finish and cooling speed.",
        },
        {
          step: "04",
          title: "Mass Production & 100% QC",
          desc: "Standardized assembly line production with 28–32°C chamber testing and serialized warranty tagging.",
        },
        {
          step: "05",
          title: "Commissioning & Lifetime Support",
          desc: "Nationwide delivery coordination and lifetime factory technical maintenance backing.",
        },
      ],
      dealerTitle: "Nationwide Distributor & Dealer Partnership",
      dealerBenefits: [
        "Direct factory partnership with dependable local production capacity and lead-time control.",
        "50+ standardized models stocked for rapid project fulfillment.",
        "Complete technical data sheets, photography, and pre-sales engineering consultation.",
        "Industry-leading warranty: 30-day factory defect replacement, 24-month unit, 36-month compressor & copper coil.",
        "Custom / OEM build flexibility for commercial kitchen integrators and chain contractors.",
      ],
      formSectionTitle: "Submit OEM / Dealer / Project Consultation Inquiry",
      formSectionSubtitle:
        "Select your partnership category below. Inquiries are routed directly to our Factory Engineering & Partnership leads.",
      inquiryTypes: {
        "oem-custom": "OEM Manufacturing / Custom Refrigeration",
        dealer: "Authorized Distributor / Dealer Partnership",
        project: "Restaurant / Hotel / Supermarket Project Consultation",
      },
      volumeLabel: "Estimated Volume / Project Scope",
      volumePlaceholder: "e.g., 15 units/month, or turnkey kitchen equipment for 4-star hotel",
      specNotesLabel: "Technical Requirements / Partnership Details *",
      specNotesPlaceholder:
        "Describe target dimensions, temperature range, stainless/glass doors, region, or private-label requirements...",
      attachmentLabel: "Technical Drawing / Reference Link (Google Drive, PDF, CAD — optional)",
      attachmentPlaceholder: "https://drive.google.com/...",
      submitBtn: "Submit Partnership Inquiry",
      successTitle: "Partnership Inquiry Received!",
      successDesc:
        "Thank you for connecting with Nhat Phat Refrigeration Factory. A confirmation email has been sent and our team will respond shortly.",
    },
    newsPage: {
      title: "Refrigeration Knowledge & Industry News",
      subtitle:
        "Engineering guides for choosing industrial freezers, condenser maintenance tips, and F&B cold-chain efficiency.",
      readMore: "Read article",
      minRead: "min read",
      backToNews: "Back to all articles",
      relatedProductsTitle: "Recommended Refrigeration Units",
    },
    contactPage: {
      title: "Contact Nhat Phat Refrigeration",
      subtitle:
        "Reach our manufacturing facility in An Khanh, Hanoi directly for technical consultation, factory visits, or warranty support.",
      companyInfoTitle: "Corporate & Factory Details",
      taxCodeLabel: "Tax Code (MST)",
      factoryLabel: "Factory Address",
      hotlineLabel: "Hotline / Zalo",
      emailLabel: "Contact Email",
      hoursLabel: "Business Hours",
      zaloCta: "Chat Directly on Zalo",
      formTitle: "Quick Contact Form",
      formSubtitle: "Leave your details — our team will reply promptly with an automatic email confirmation.",
      submitBtn: "Send Inquiry",
    },
    footer: {
      aboutText:
        "Direct manufacturer, OEM partner, and industrial refrigeration solutions provider for restaurants, hotels, central kitchens, and distributors nationwide.",
      quickLinks: "Quick Links",
      productLines: "Product Lines",
      contactTitle: "Factory & Contact",
      warrantyBadge: "24M Unit Warranty · 36M Compressor · Lifetime Technical Support",
      copyright: "All rights reserved by Nhat Phat Refrigeration Trading & Manufacturing Co., Ltd.",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] || dictionaries.vi;
}
