import type { Article, ProjectCase } from "@/types";

export const SEED_PROJECTS: ProjectCase[] = [
  {
    id: "prj-01",
    slug: "bep-trung-tam-chuoi-nha-hang-am-thuc-ha-noi",
    title_vi: "Hệ thống lạnh bếp trung tâm chuỗi nhà hàng ẩm thực tại Hà Nội",
    title_en: "Central Kitchen Cold-Chain Deployment for Restaurant Group in Hanoi",
    clientType_vi: "Chuỗi Nhà hàng & Bếp trung tâm",
    clientType_en: "Restaurant Chain & Central Kitchen",
    location_vi: "Cầu Giấy & Nam Từ Liêm, Hà Nội",
    location_en: "Cau Giay & Nam Tu Liem, Hanoi",
    summary_vi:
      "Cung cấp đồng bộ 14 thiết bị tủ đông đứng 4–6 cánh và bàn mát sơ chế inox cho khu bếp trung tâm phục vụ 1.500 suất ăn/ngày.",
    summary_en:
      "Turnkey supply of 14 upright 4–6 door freezers and stainless prep tables supporting 1,500 daily meals.",
    equipmentList_vi: [
      "04 Tủ đông đứng 6 cánh inox 1750L (NUF-6S188)",
      "04 Tủ đông mát đứng 4 cánh 1100L (NUFR-4S128)",
      "06 Tủ bàn mát 3 cánh inox 1800x750 (NCR-3S187)",
    ],
    equipmentList_en: [
      "04x 6-Door Upright Freezers 1750L (NUF-6S188)",
      "04x 4-Door Dual Upright Units 1100L (NUFR-4S128)",
      "06x 3-Door Stainless Prep Chillers 1800x750 (NCR-3S187)",
    ],
    image: "/images/factory/hero-industrial.jpg",
    year: "2026",
  },
  {
    id: "prj-02",
    slug: "quay-pha-che-chuoi-cafe-tra-sua-mien-bac",
    title_vi: "Combo bàn mát cánh kính Low-E & bàn Salad cho chuỗi 12 điểm bán F&B",
    title_en: "Low-E Glass Bar Chillers & Saladettes for 12-Store F&B Beverage Chain",
    clientType_vi: "Chuỗi Café & Trà sữa",
    clientType_en: "Coffee & Beverage Chain",
    location_vi: "Hà Nội · Hải Phòng · Quảng Ninh",
    location_en: "Hanoi · Hai Phong · Quang Ninh",
    summary_vi:
      "Gia công đồng bộ bàn mát 2 cánh kính sấy điện chống đọng sương và bàn salad topping cho 12 cửa hàng mở mới.",
    summary_en:
      "Standardized heated Low-E glass bar chillers and topping saladettes delivered across 12 newly launched stores.",
    equipmentList_vi: [
      "12 Tủ bàn mát 2 cánh kính 1200x600 (NCR-2G126)",
      "12 Tủ bàn salad 2 cánh 1200x750 (NSR-2S127)",
      "12 Tủ bàn đông 1 cánh 900x600 (NCF-1S096)",
    ],
    equipmentList_en: [
      "12x 2-Door Glass Chillers 1200x600 (NCR-2G126)",
      "12x 2-Door Saladettes 1200x750 (NSR-2S127)",
      "12x 1-Door Compact Freezers 900x600 (NCF-1S096)",
    ],
    image: "/images/products/nc-2g-1200-glass.jpg",
    year: "2026",
  },
  {
    id: "prj-03",
    slug: "thiet-bi-lanh-customize-khach-san-resort-da-nang",
    title_vi: "Thiết bị lạnh Inox 304 Customize cho khu bếp Âu & Lounge khách sạn 5 sao",
    title_en: "Custom SUS304 Wine Chillers & Pass-Through Cabinets for 5-Star Resort",
    clientType_vi: "Khách sạn & Resort 5 sao",
    clientType_en: "5-Star Hotel & Resort",
    location_vi: "Đà Nẵng",
    location_en: "Da Nang, Vietnam",
    summary_vi:
      "Thiết kế và sản xuất OEM tủ rượu vang Inox 304 cao 2m4 cùng hệ tủ mát kính lùa 2 mặt cho khu buffet quốc tế.",
    summary_en:
      "Custom-engineered 2.4m SUS304 wine display chillers and dual-side sliding glass buffet chillers.",
    equipmentList_vi: [
      "02 Tủ bảo quản rượu vang Inox 304 835L (OEM-WINE835)",
      "03 Tủ mát cánh kính lùa 2 mặt 800L (OEM-SL800)",
      "04 Tủ bàn salad 3 cánh 1800x750 (NSR-3S187)",
    ],
    equipmentList_en: [
      "02x Custom SUS304 Wine Chillers 835L (OEM-WINE835)",
      "03x Dual-Side Sliding Glass Chillers 800L (OEM-SL800)",
      "04x 3-Door Saladettes 1800x750 (NSR-3S187)",
    ],
    image: "/images/products/customize-oem.jpg",
    year: "2025",
  },
  {
    id: "prj-04",
    slug: "don-hang-oem-dai-ly-thiet-bi-bep-mien-nam",
    title_vi: "Hợp tác sản xuất OEM cho hệ thống đại lý thiết bị bếp công nghiệp TP.HCM",
    title_en: "OEM Production Partnership with Commercial Kitchen Distributors in HCMC",
    clientType_vi: "Đối tác OEM & Đại lý phân phối",
    clientType_en: "OEM Partner & Distributor",
    location_vi: "TP. Hồ Chí Minh & Bình Dương",
    location_en: "Ho Chi Minh City & Binh Duong",
    summary_vi:
      "Cung ứng định kỳ hàng tháng các dòng tủ đông đứng, bàn đông và bàn mát chuẩn hóa thông số cùng chính sách bảo hành 36 tháng máy nén.",
    summary_en:
      "Recurring monthly OEM shipments of upright freezers and prep tables backed by 36-month compressor warranty.",
    equipmentList_vi: [
      "30+ Tủ đông & tủ mát đứng 4 cánh 1100L/đợt",
      "40+ Bàn mát & bàn đông inox 1m2 – 1m8/đợt",
    ],
    equipmentList_en: [
      "30+ Upright 4-Door 1100L units per batch",
      "40+ Undercounter 1.2m–1.8m units per batch",
    ],
    image: "/images/factory/oem-factory.jpg",
    year: "2026",
  },
];

export const SEED_ARTICLES: Article[] = [
  {
    id: "art-01",
    slug: "huong-dan-chon-tu-dong-dung-2-4-6-canh-cho-nha-hang",
    category_vi: "Cẩm nang chọn thiết bị",
    category_en: "Equipment Sizing Guide",
    title_vi: "Hướng dẫn chọn tủ đông đứng inox 2 cánh, 4 cánh hay 6 cánh cho bếp nhà hàng",
    title_en: "How to Choose Between 2-Door, 4-Door & 6-Door Upright Freezers for Your Kitchen",
    excerpt_vi:
      "Phân tích chi tiết dung tích 600L – 1100L – 1750L, công suất điện và cách bố trí luồng di chuyển giúp tối ưu chi phí đầu tư bếp F&B.",
    excerpt_en:
      "Compare 600L, 1100L, and 1750L footprints, power loads, and kitchen ergonomics to optimize your cold-storage investment.",
    content_vi: `### 1. Xác định công suất phục vụ & tần suất nhập hàng
Khi thiết kế bếp nhà hàng, việc chọn sai dung tích tủ đông thường dẫn đến hai rủi ro lớn: tủ quá nhỏ phải nhồi nhét làm tắc luồng khí lạnh quạt gió, hoặc tủ quá lớn gây lãng phí điện năng và chiếm diện tích thao tác.

- **Tủ đông đứng 2 cánh 600L (700x830x2050mm · 575L · NUF-2S078):** Phù hợp quán ăn, quán café, bếp quy mô dưới 80 khách/lượt hoặc khu vực bếp nhỏ cần tận dụng chiều cao.
- **Tủ đông đứng 4 cánh 1100L (1200x830x2050mm · 1055L · NUF-4S128):** Là chuẩn vàng cho phần lớn nhà hàng 100 – 250 khách, khách sạn vừa và chuỗi F&B nhờ sự cân bằng giữa sức chứa và tiết kiệm điện (1137W).
- **Tủ đông đứng 6 cánh 1750L (1800x830x2050mm · 1630L · NUF-6S188):** Tối ưu cho bếp trung tâm, nhà hàng tiệc cưới, căng-tin công nghiệp có nhu cầu trữ đông khối lượng lớn.

### 2. Khi nào nên chọn Tủ Đông – Mát kết hợp?
Nếu diện tích mặt bằng hạn chế nhưng cần đồng thời cả ngăn đông (-18°C ~ 0°C) và ngăn mát (0°C ~ 10°C), dòng **NUFR-4S128 (4 cánh 1100L với 2 chế độ độc lập)** là giải pháp kinh tế nhất. Bạn có thể bảo quản riêng biệt thực phẩm đông và tươi mà không lẫn mùi.

### 3. Lưu ý về môi trường lắp đặt tại Việt Nam
Khí hậu nóng ẩm và nhiệt độ bếp nấu thường lên tới 32–38°C. Hãy luôn chọn tủ sử dụng **Foam cách nhiệt PU mật độ cao**, **môi chất lạnh R290** và **làm lạnh bằng quạt gió xả đá tự động** như tiêu chuẩn sản xuất tại nhà máy Điện Lạnh Nhật Phát để tủ hạ nhiệt nhanh và bền máy nén.`,
    content_en: `### 1. Match Cabinet Volume to Daily Covers & Delivery Cycles
Under-sizing a commercial freezer forces overpacking that blocks ventilated airflow, while over-sizing wastes floor space and energy.

- **2-Door 600L (700x830x2050mm · 575L · NUF-2S078):** Ideal for cafés, boutique restaurants (<80 covers), or narrow back-of-house footprints.
- **4-Door 1100L (1200x830x2050mm · 1055L · NUF-4S128):** The industry sweet spot for 100–250 seat restaurants and F&B chains (1137W).
- **6-Door 1750L (1800x830x2050mm · 1630L · NUF-6S188):** Engineered for central kitchens, banquet halls, and large hotels managing bulk frozen stock.

### 2. When to Choose a Dual Freeze-Chill Upright
When floor space is limited, our **NUFR-4S128 (4-door 1100L dual-zone model)** provides segregated freezing (-18°C ~ 0°C) and chilling (0°C ~ 10°C) in a single stainless footprint.

### 3. Tropical Commercial Kitchen Readiness
Hot, humid kitchens demand high-density PU foam insulation, eco-friendly R290 refrigerant, and frost-free fan cooling—every Nhat Phat unit is load-tested under 28–32°C ambient conditions prior to factory release.`,
    coverImage: "/images/products/nuf-4s-1100.jpg",
    publishedAt: "2026-10-18",
    readTimeMinutes: 5,
    featured: true,
  },
  {
    id: "art-02",
    slug: "uu-diem-moi-chat-lanh-r290-va-inox-phu-nano-trong-thiet-bi-lanh",
    category_vi: "Công nghệ điện lạnh",
    category_en: "Cooling Technology",
    title_vi: "Vì sao gas lạnh R290 và vỏ Inox phủ Nano trở thành tiêu chuẩn mới của tủ lạnh công nghiệp?",
    title_en: "Why R290 Refrigerant & Nano-Coated Stainless Steel Are the New Commercial Standard",
    excerpt_vi:
      "Tìm hiểu hiệu suất truyền nhiệt vượt trội của gas R290 giúp giảm hóa đơn điện hàng tháng và ưu điểm vệ sinh của bề mặt Inox phủ Nano.",
    excerpt_en:
      "Discover how R290 hydrocarbon refrigerant cuts utility bills while nano-coated stainless steel elevates kitchen hygiene.",
    content_vi: `### 1. Hiệu suất làm lạnh vượt trội của môi chất R290
Gas R290 (Propane tinh khiết cấp điện lạnh) sở hữu hệ số truyền nhiệt cao hơn đáng kể so với các dòng gas cũ như R134a hay R404a. Điều này giúp tủ đông và bàn mát Nhật Phát đạt mức nhiệt tiêu chuẩn nhanh hơn (chỉ 25–35 phút ở ngăn mát), giảm thời gian chạy tải của máy nén và tiết kiệm 15–25% điện năng hàng tháng.

### 2. An toàn & thân thiện môi trường
R290 có chỉ số phá hủy tầng Ozone bằng 0 (ODP = 0) và chỉ số làm nóng toàn cầu cực thấp (GWP = 3), đáp ứng tiêu chuẩn xanh khắt khe của các chuỗi khách sạn và tập đoàn F&B quốc tế.

### 3. Bề mặt Inox xước phủ Nano + Lòng tủ bóng gương
- **Bên ngoài:** Lớp phủ Nano chống bám dầu mỡ, hạn chế dấu vân tay và trầy xước nhẹ, giữ gian bếp luôn sáng mới sau nhiều năm sử dụng.
- **Bên trong:** Lòng tủ inox bóng gương kết hợp bo tròn góc cạnh giúp nhân viên dễ nhận diện vết bẩn và lau sạch chỉ trong vài phút cuối ca.`,
    content_en: `### 1. Superior Thermodynamic Efficiency of R290
Refrigeration-grade R290 delivers significantly higher heat-transfer efficiency than legacy R134a or R404a systems—cutting pull-down times to 25–35 minutes on chillers and trimming monthly energy bills by 15–25%.

### 2. Eco-Compliant Cold Chain
With zero ozone depletion (ODP = 0) and ultra-low global warming potential (GWP = 3), R290 satisfies ESG standards required by international hospitality groups.

### 3. Nano-Coated Exterior & Mirror-Finish Interior
Our anti-fingerprint nano-coated exterior resists kitchen grease and smudges, while rounded mirror-finish stainless interiors make end-of-shift sanitation fast and thorough.`,
    coverImage: "/images/factory/oem-factory.jpg",
    publishedAt: "2026-10-25",
    readTimeMinutes: 4,
    featured: true,
  },
  {
    id: "art-03",
    slug: "bi-quyet-bao-tri-dan-nong-tu-ban-mat-keo-dai-tuoi-tho-may-nen",
    category_vi: "Hướng dẫn bảo trì",
    category_en: "Maintenance Guide",
    title_vi: "5 bước vệ sinh dàn nóng cụm kéo trên tủ bàn lạnh giúp máy nén bền bỉ trên 10 năm",
    title_en: "5-Step Slide-Out Condenser Maintenance Routine to Extend Compressor Life",
    excerpt_vi:
      "Bụi dầu mỡ bám kín phin tản nhiệt là nguyên nhân hàng đầu khiến tủ lạnh bếp ăn kém lạnh. Xem ngay quy trình vệ sinh nhanh trong 10 phút.",
    excerpt_en:
      "Grease-clogged condenser fins are the #1 cause of commercial cooling loss. Follow this 10-minute preventive checklist.",
    content_vi: `### Tại sao cần vệ sinh dàn nóng định kỳ 1–2 tháng/lần?
Trong môi trường bếp ăn có nhiều hơi dầu mỡ và bụi mịn, nếu phin tản nhiệt bị bít kín, nhiệt độ ngưng tụ tăng vọt khiến máy nén phải chạy liên tục không ngắt, tiêu tốn điện năng và nhanh giảm tuổi thọ.

### Quy trình 5 bước đơn giản trên bàn lạnh Nhật Phát
1. **Ngắt nguồn điện 220V** để đảm bảo an toàn tuyệt đối trước khi thao tác.
2. **Mở cửa lưới tản nhiệt bên trái** của tủ bàn đông/bàn mát hoặc bàn salad.
3. **Kéo cụm máy nén dạng trượt linh hoạt** ra ngoài (thiết kế độc quyền tối ưu cho kỹ thuật viên & chủ quán tự bảo trì).
4. **Dùng chổi mềm hoặc máy xịt khí nén** thổi sạch bụi dọc theo khe phin tản nhiệt thép mạ đồng (không bẻ cong lá tản nhiệt).
5. **Kiểm tra gioăng cửa từ tính**, lau sạch bằng nước ấm rồi đẩy cụm máy vào vị trí cũ và cấp điện lại.

Thực hiện đều đặn giúp thiết bị luôn hạ nhiệt nhanh đúng chuẩn và phát huy tối đa chế độ bảo hành máy nén **36 tháng** từ Điện Lạnh Nhật Phát.`,
    content_en: `### Why Clean Condensers Every 30–60 Days?
Airborne kitchen grease quickly clogs condenser fins, driving head pressure up, spiking electricity bills, and risking premature compressor failure.

### 5-Step Quick Routine on Nhat Phat Prep Counters
1. **Disconnect 220V power** safely before opening the louver panel.
2. **Open the left-side service grille** on your worktop freezer, chiller, or saladette.
3. **Slide out the modular compressor cassette** for unrestricted access.
4. **Brush or air-blow dust vertically** along the wide-spaced powder-coated condenser fins.
5. **Wipe magnetic door gaskets** with warm water, slide the cassette back, and restore power.`,
    coverImage: "/images/products/ncr-2s-1500-inox.jpg",
    publishedAt: "2026-11-02",
    readTimeMinutes: 4,
    featured: true,
  },
  {
    id: "art-04",
    slug: "so-sanh-ban-mat-canh-inox-va-canh-kinh-low-e-cho-quay-bar",
    category_vi: "Tư vấn setup F&B",
    category_en: "F&B Setup Advice",
    title_vi: "So sánh tủ bàn mát cánh Inox và cánh kính Low-E sấy điện: Chọn loại nào cho quầy Bar & Café?",
    title_en: "Stainless Door vs. Heated Low-E Glass Undercounter Chillers for Bars & Cafés",
    excerpt_vi:
      "Phân tích ưu nhược điểm về độ giữ nhiệt, hiệu ứng trưng bày, chống đọng sương mùa nồm ẩm và mức tiêu thụ điện giữa hai dòng bàn mát.",
    excerpt_en:
      "Compare thermal retention, merchandising visibility, anti-fog performance, and wattage for bar counter setups.",
    content_vi: `### 1. Khi nào nên chọn Bàn mát cánh Inox phủ Nano?
- Khu vực bếp nấu kín, nhiệt độ môi trường cao, tần suất mở tủ liên tục.
- Cần ưu tiên khả năng cách nhiệt tối đa và tiết kiệm điện nhất (chỉ 303W – 459W).
- Bảo quản nguyên liệu sơ chế, thực phẩm tươi sống không cần trưng bày ra ngoài.

### 2. Khi nào nên chọn Bàn mát cánh kính Low-E tích hợp trở sấy?
- Quầy pha chế mở (Open Bar), quán café, trà sữa, pub cần khách hàng và nhân viên quan sát trực quan đồ uống, sữa tươi, trái cây bên trong.
- Giảm thời gian mở cửa tìm đồ trong giờ cao điểm.
- Cánh kính Low-E 2 lớp tại Nhật Phát tích hợp **trở sấy điện có công tắc bật/tắt độc lập** — bật khi trời nồm ẩm để kính luôn trong suốt, và tắt vào ngày khô ráo để tiết kiệm điện.`,
    content_en: `### 1. When to Choose Nano Stainless Doors
Ideal for enclosed hot cook-lines prioritizing maximum thermal retention, minimal wattage (303W–459W), and heavy-duty impact resistance.

### 2. When to Choose Heated Low-E Glass Doors
Best for open bars, cafés, and beverage counters where instant visual stock checks speed up peak-hour service. Nhat Phat's independent glass-heater switch keeps doors crystal clear during humid seasons while saving energy on dry days.`,
    coverImage: "/images/products/nc-2g-1200-glass.jpg",
    publishedAt: "2026-11-08",
    readTimeMinutes: 3,
    featured: false,
  },
  {
    id: "art-05",
    slug: "tu-van-bo-tri-tu-ban-salad-cho-nha-hang-au-va-pizza",
    category_vi: "Tư vấn setup F&B",
    category_en: "F&B Setup Advice",
    title_vi: "Cách bố trí tủ bàn mát Salad khay topping giúp tăng gấp đôi tốc độ ra món giờ cao điểm",
    title_en: "How Saladette Prep Counters Double Service Speed During Peak Dinner Rush",
    excerpt_vi:
      "Tối ưu quy trình 1 chạm từ khoang trữ mát phía dưới lên khay GN topping phía trên với các dòng bàn salad 1m2, 1m5 và 1m8.",
    excerpt_en:
      "Streamline one-reach cold prep workflows with 1.2m, 1.5m, and 1.8m GN topping saladette tables.",
    content_vi: `### Giảm 50% bước chân di chuyển của đầu bếp
Thay vì phải mở tủ đứng lấy từng khay rau, sốt, phô mai rồi quay lại bàn thao tác, tủ bàn mát Salad tích hợp trực tiếp **khay topping GN inox được làm lạnh bằng quạt gió tuần hoàn** ngay tầm tay đầu bếp.

### Chọn kích thước bàn Salad phù hợp
- **900x750mm (220L – NSR-1S097):** Thiết kế 1 cánh nhỏ gọn cho quán café, quầy topping trà sữa diện tích hẹp.
- **1200x750mm (340L – NSR-2S127):** Phù hợp tiệm bánh mì, quán salad, quầy topping 1–2 nhân viên thao tác.
- **1500x750mm (450L – NSR-2S157):** Lý tưởng cho nhà hàng Pizza, bếp Âu quy mô vừa (2 nhân viên đứng line).
- **1800x750mm (570L – NSR-3S187):** Dành cho khu buffet khách sạn và nhà hàng phục vụ đồng thời nhiều thực đơn nguội.`,
    content_en: `### Cut Kitchen Steps in Half
By keeping chilled GN topping pans directly above refrigerated bulk storage, line chefs assemble salads, pizzas, and cold starters in one seamless reach.

### Choosing the Right Saladette Footprint
- **900x750mm (220L – NSR-1S097):** Ultra-compact 1-door unit for cafés and tea topping bars.
- **1200x750mm (340L – NSR-2S127):** Single-operator bistros, sandwich shops, and salad lines.
- **1500x750mm (450L – NSR-2S157):** Mid-size pizzerias and Western cook-lines.
- **1800x750mm (570L – NSR-3S187):** High-volume hotel buffets and multi-chef stations.`,
    coverImage: "/images/products/nsr-2s-1200.jpg",
    publishedAt: "2026-11-12",
    readTimeMinutes: 3,
    featured: false,
  },
  {
    id: "art-06",
    slug: "loi-the-dat-san-xuat-oem-thiet-bi-lanh-tai-nha-may-trong-nuoc",
    category_vi: "OEM & Đại lý",
    category_en: "OEM & Distribution",
    title_vi: "4 lợi thế vượt trội khi đặt gia công OEM & nhập hàng từ nhà máy điện lạnh trong nước",
    title_en: "4 Strategic Advantages of Partnering with a Domestic OEM Refrigeration Factory",
    excerpt_vi:
      "Chủ động tiến độ dự án, tùy biến kích thước theo bản vẽ, sẵn linh kiện thay thế và bảo hành máy nén 36 tháng không phải chờ nhập khẩu.",
    excerpt_en:
      "Eliminate import lead times, customize footprints to exact architectural plans, and secure 36-month local warranty backing.",
    content_vi: `### 1. Tối ưu riêng cho điều kiện khí hậu nóng ẩm Việt Nam
Thiết bị nhập khẩu từ vùng ôn đới thường gặp tình trạng đổ mồ hôi vỏ tủ hoặc hạ nhiệt chậm khi đặt trong bếp nóng 35°C tại Việt Nam. Sản phẩm của Điện Lạnh Nhật Phát được tính toán công suất máy nén, dàn nóng và lớp foam PU chuyên biệt cho môi trường nhiệt đới.

### 2. Chủ động sản xuất Customize & OEM theo dự án
Từ tủ rượu vang Inox 304 cao 2m4, tủ kem tươi kiosk cho đến tủ mát kính lùa 2 mặt — nhà máy tại Sân Bóng Phượng Cách, Quốc Oai, Hà Nội đáp ứng linh hoạt cả đơn lẻ customize lẫn đơn hàng OEM số lượng lớn cho đại lý.

### 3. Sẵn hàng giao 24h & không gián đoạn kinh doanh
Với gần 40 model tiêu chuẩn sẵn kho cùng trung tâm kỹ thuật trực tiếp tại nhà máy Hà Nội (Quốc Oai – Hà Nội), đại lý và chủ chuỗi F&B luôn được bảo vệ tối đa về tiến độ khai trương và hậu mãi trọn đời trên toàn quốc.`,
    content_en: `### 1. Engineered for Vietnam's Tropical Kitchen Climate
Units imported from temperate regions frequently suffer cabinet sweating and sluggish pull-down in 35°C humid kitchens. Nhat Phat calibrates compressors, condensers, and PU insulation specifically for local conditions.

### 2. Agile OEM & Custom Fabrication
From 2.4m SUS304 wine cabinets to dual-side sliding glass chillers, our Hanoi factory delivers both bespoke one-off builds and high-volume private-label distributor runs.

### 3. 24-Hour Stock Dispatch & Lifetime Spare Parts
With stocked standard models and direct spare parts inventory at our Hanoi factory (Phuong Cach Stadium, Quoc Oai), distributors and chains protect opening deadlines and nationwide uptime.`,
    coverImage: "/images/factory/oem-factory.jpg",
    publishedAt: "2026-11-18",
    readTimeMinutes: 4,
    featured: false,
  },
];
