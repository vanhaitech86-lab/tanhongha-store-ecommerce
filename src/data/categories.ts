import { CategoryBlockConfig, CategoryItem } from '../types';

export const CATEGORIES: CategoryItem[] = [
  // 1. Máy Photocopy Chính Hãng (Chia rõ 8 hãng theo yêu cầu)
  {
    id: 'may-photocopy',
    name: 'Máy Photocopy Chính Hãng',
    iconKey: 'copy',
    megaMenu: [
      {
        title: 'Máy Photocopy Theo Hãng',
        isNew: true,
        links: [
          { label: 'Máy Photocopy HP', catId: 'may-photocopy', query: 'HP', isNew: true },
          { label: 'Máy Photocopy Fujifilm', catId: 'may-photocopy', query: 'Fujifilm', isNew: true },
          { label: 'Máy Photocopy Ricoh', catId: 'may-photocopy', query: 'Ricoh', isNew: true },
          { label: 'Máy Photocopy Konica Minolta', catId: 'may-photocopy', query: 'Konica Minolta' },
          { label: 'Máy Photocopy Sharp', catId: 'may-photocopy', query: 'Sharp' },
          { label: 'Máy Photocopy Toshiba', catId: 'may-photocopy', query: 'Toshiba' },
          { label: 'Máy Photocopy Canon', catId: 'may-photocopy', query: 'Canon', isNew: true },
          { label: 'Máy Photocopy Xerox', catId: 'may-photocopy', query: 'Xerox' },
        ],
      },
      {
        title: 'Theo Nhu Cầu & Tốc Độ',
        links: [
          { label: 'Máy Photocopy Văn Phòng (20 – 35 trang/phút)', catId: 'may-photocopy' },
          { label: 'Máy Photocopy Công Suất Lớn (45 – 65 trang/phút)', catId: 'may-photocopy', query: '5570' },
          { label: 'Máy Photocopy Màu Doanh Nghiệp', catId: 'may-photocopy', query: 'C3226i' },
          { label: 'Tất cả Thiết Bị Văn Phòng', catId: 'thiet-bi-van-phong' },
        ],
      },
      {
        title: 'Vật Tư, Dịch Vụ & Giải Pháp',
        links: [
          { label: 'Mực & Khay Giấy Chính Hãng', catId: 'vat-tu-may-photo' },
          { label: 'Cho Thuê Máy Photocopy 64 Tỉnh Thành', catId: 'cho-thue', isNew: true },
          { label: 'Bảo Trì Toàn Phần & Bảo Hành Ủy Quyền', catId: 'dich-vu' },
          { label: 'Giải Pháp Văn Phòng (HP Advance · PaperCut)', catId: 'giai-phap-van-phong', isNew: true },
        ],
      },
    ],
  },
  // 2. Máy In Văn Phòng
  {
    id: 'may-in',
    name: 'Máy In Văn Phòng',
    iconKey: 'printer',
    megaMenu: [
      {
        title: 'Máy In Theo Nhu Cầu',
        links: [
          { label: 'Máy in laser đen trắng', catId: 'may-in', query: 'laser' },
          { label: 'Máy in đa năng (In · Scan · Copy)', catId: 'may-in', query: 'đa năng' },
          { label: 'Máy in đảo mặt tự động (Duplex)', catId: 'may-in', query: 'đảo mặt' },
          { label: 'Máy in WiFi không dây (HP 108w)', catId: 'may-in', query: 'WiFi', isNew: true },
          { label: 'Máy in doanh nghiệp, văn phòng', catId: 'may-in' },
        ],
      },
      {
        title: 'Máy In Theo Hãng',
        links: [
          { label: 'Máy in HP Chính Hãng', catId: 'may-in', query: 'HP', isNew: true },
          { label: 'Máy in Canon Chính Hãng', catId: 'may-in', query: 'Canon' },
          { label: 'Máy in Brother Chính Hãng', catId: 'may-in', query: 'Brother' },
          { label: 'Máy in kim Olivetti Italia', catId: 'may-dem-tien', query: 'Olivetti' },
        ],
      },
    ],
  },
  // 3. Máy Hủy Tài Liệu
  {
    id: 'may-huy',
    name: 'Máy Hủy Tài Liệu',
    iconKey: 'scissors',
    megaMenu: [
      {
        title: 'Máy Hủy Tài Liệu Chính Hãng',
        isNew: true,
        links: [
          { label: 'Máy hủy tài liệu HP W23120CC / W2010MC', catId: 'may-huy', query: 'HP', isNew: true },
          { label: 'Máy hủy tài liệu kiểu Vụn bảo mật', catId: 'may-huy', query: 'vụn' },
          { label: 'Máy hủy tài liệu kiểu Sợi', catId: 'may-huy', query: 'sợi' },
          { label: 'Máy hủy tài liệu Silicon / Magitech / EBA', catId: 'may-huy' },
        ],
      },
    ],
  },
  // 4. Máy Scan Tài Liệu
  {
    id: 'may-scan',
    name: 'Máy Scan Tài Liệu',
    iconKey: 'scan',
    megaMenu: [
      {
        title: 'Máy Quét - Máy Scan Văn Phòng',
        isNew: true,
        links: [
          { label: 'Máy Scan 2 mặt tự động (Duplex)', catId: 'may-scan', query: '2 mặt', isNew: true },
          { label: 'Máy Scan Canon Lide / DR Series', catId: 'may-scan', query: 'Canon' },
          { label: 'Máy Scan Epson Chính Hãng', catId: 'may-scan', query: 'Epson' },
          { label: 'Máy Scan Brother ADS WiFi', catId: 'may-scan', query: 'Brother' },
        ],
      },
    ],
  },
  // 5. Máy In Olivetti - UPS - Ngân Hàng
  {
    id: 'may-dem-tien',
    name: 'Máy In Olivetti - UPS - Ngân Hàng',
    iconKey: 'banknote',
    megaMenu: [
      {
        title: 'Máy In Olivetti & Thiết Bị Ngân Hàng',
        isNew: true,
        links: [
          { label: 'Máy in kim chuyên dụng Olivetti PR2 Plus', catId: 'may-dem-tien', query: 'Olivetti', isNew: true },
          { label: 'Thiết bị viễn thông & Điện thoại Panasonic', catId: 'thiet-bi-vien-thong' },
        ],
      },
      {
        title: 'Bộ Lưu Điện UPS & Máy Chấm Công',
        links: [
          { label: 'Bộ lưu điện Online (Santak C3K)', catId: 'bo-luu-dien', query: 'Online', isNew: true },
          { label: 'Bộ lưu điện Offline & Line Interactive (APC / Santak)', catId: 'bo-luu-dien' },
          { label: 'Máy chấm công Vân tay & Nhận diện khuôn mặt', catId: 'may-cham-cong' },
        ],
      },
    ],
  },
  // 6. Vật Tư, Mực In & Khay Giấy
  {
    id: 'vat-tu-may-photo',
    name: 'Vật Tư, Mực In & Khay Giấy',
    iconKey: 'package',
    megaMenu: [
      {
        title: 'Mực In & Phụ Kiện Chính Hãng',
        isNew: true,
        links: [
          { label: 'Mực máy in & máy photo HP Chính Hãng', catId: 'vat-tu-may-photo', query: 'HP' },
          { label: 'Mực máy photo Canon NPG', catId: 'vat-tu-may-photo', query: 'Canon' },
          { label: 'Mực máy in Brother TNB027', catId: 'vat-tu-may-photo', query: 'Brother' },
          { label: 'Mực & Khay giấy Fuji Xerox / Epson', catId: 'vat-tu-may-photo', query: 'Fuji Xerox' },
          { label: 'Giấy in A4 Double A & Mực đổ', catId: 'vat-tu-may-photo', query: 'Giấy' },
        ],
      },
    ],
  },
  // 7. Cho Thuê Máy Photocopy
  {
    id: 'cho-thue',
    name: 'Cho Thuê Máy Photocopy',
    iconKey: 'refresh',
    megaMenu: [
      {
        title: 'Dịch Vụ Cho Thuê Máy Photocopy 64 Tỉnh Thành',
        isNew: true,
        links: [
          { label: 'Cho thuê Máy Photocopy màu & đen trắng trọn gói', catId: 'cho-thue', isNew: true },
          { label: 'Miễn phí 100% mực in & vật tư thay thế', catId: 'cho-thue' },
          { label: 'Tư vấn gói thuê doanh nghiệp (0913 383 837)', catId: 'cho-thue' },
        ],
      },
    ],
  },
  // 8. Bảo Trì & Sửa Chữa Ủy Quyền
  {
    id: 'dich-vu',
    name: 'Bảo Trì & Sửa Chữa Ủy Quyền',
    iconKey: 'wrench',
    megaMenu: [
      {
        title: 'Trung Tâm Dịch Vụ Kỹ Thuật Tân Hồng Hà',
        isNew: true,
        links: [
          { label: 'Bảo trì toàn phần định kỳ (50+ kỹ sư hãng)', catId: 'dich-vu', isNew: true },
          { label: 'Bảo hành ủy quyền Canon · HP · Fujifilm · Olivetti', catId: 'dich-vu' },
          { label: 'Cung cấp máy thay thế dự phòng tận nơi', catId: 'dich-vu' },
        ],
      },
    ],
  },
  // 9. Giải Pháp Văn Phòng (HP Advance & PaperCut)
  {
    id: 'giai-phap-van-phong',
    name: 'Giải Pháp Văn Phòng',
    iconKey: 'layers',
    megaMenu: [
      {
        title: 'Phần Mềm Quản Lý In Ấn Doanh Nghiệp',
        isNew: true,
        links: [
          { label: 'Phần mềm HP Advance', catId: 'giai-phap-van-phong', query: 'HP Advance', isNew: true },
          { label: 'Phần mềm PaperCut (PaperCut MF / Hive)', catId: 'giai-phap-van-phong', query: 'PaperCut', isNew: true },
        ],
      },
      {
        title: 'Giải Pháp Số Hóa & Quản Trị Tài Liệu',
        links: [
          { label: 'Quản lý in ấn bảo mật Pull Print & Quẹt thẻ từ', catId: 'giai-phap-van-phong', query: 'HP Advance' },
          { label: 'Kiểm soát định mức & phân bổ chi phí phòng ban', catId: 'giai-phap-van-phong', query: 'PaperCut' },
          { label: 'Giải pháp MPS & Số hóa tài liệu OCR toàn diện', catId: 'giai-phap-van-phong', query: 'MPS' },
        ],
      },
    ],
  },
  // 9. Laptop Doanh Nghiệp - Văn Phòng
  {
    id: 'laptop-van-phong',
    name: 'Laptop Doanh Nghiệp - Văn Phòng',
    iconKey: 'laptop',
    megaMenu: [
      {
        title: 'Laptop Doanh Nghiệp Tân Hồng Hà',
        isNew: true,
        links: [
          { label: 'Dell Latitude 7450 (Ultra 7 · 32GB · BH 3 Năm)', catId: 'laptop-van-phong', query: 'Latitude', isNew: true },
          { label: 'HP EliteBook Ultra 14 G1q AI / 640 G11', catId: 'laptop-van-phong', query: 'EliteBook', isNew: true },
          { label: 'HP ProBook 440 G11 / OmniBook 5 Flip / 240 G10', catId: 'laptop-van-phong', query: 'HP' },
          { label: 'Laptop ASUS / Lenovo / Acer Chính Hãng', catId: 'laptop-van-phong' },
        ],
      },
    ],
  },
  // 10. Laptop Gaming - Đồ Họa
  {
    id: 'laptop-gaming',
    name: 'Laptop Gaming - Đồ Họa',
    iconKey: 'gamepad',
    megaMenu: [
      {
        title: 'Laptop Hiệu Năng Cao · Đồ Họa · Gaming',
        isNew: true,
        links: [
          { label: 'Tất cả Laptop Gaming & Đồ họa', catId: 'laptop-gaming', isNew: true },
          { label: 'Laptop Core Ultra / RTX chuyên thiết kế', catId: 'laptop-van-phong' },
        ],
      },
    ],
  },
  // 11. Apple (MacBook · iPhone)
  {
    id: 'apple',
    name: 'Apple (MacBook · iPhone)',
    iconKey: 'apple',
    megaMenu: [
      {
        title: 'Hệ Sinh Thái Apple Chính Hãng VN/A',
        isNew: true,
        links: [
          { label: 'MacBook Air · MacBook Pro Chính Hãng', catId: 'apple', query: 'MacBook', isNew: true },
          { label: 'iPhone · iPad · Phụ kiện Apple', catId: 'apple' },
          { label: 'Điện thoại, Tablet & Phụ kiện khác', catId: 'dien-thoai-tablet' },
        ],
      },
    ],
  },
  // 12. PC Đồng Bộ - Máy Chủ (Server)
  {
    id: 'pc-dong-bo',
    name: 'PC Đồng Bộ - Máy Chủ (Server)',
    iconKey: 'server',
    megaMenu: [
      {
        title: 'Máy Tính Đồng Bộ & Máy Chủ Doanh Nghiệp',
        isNew: true,
        links: [
          { label: 'Hệ thống PC & Server Đồng bộ Tân Hồng Hà', catId: 'pc-dong-bo', query: 'Tân Hồng Hà', isNew: true },
          { label: 'PC Đồng Bộ Dell / HP / Lenovo / ASUS', catId: 'pc-dong-bo' },
        ],
      },
    ],
  },
  // 13. PC Văn Phòng - Làm Việc
  {
    id: 'pc-van-phong',
    name: 'PC Văn Phòng - Làm Việc',
    iconKey: 'briefcase',
    megaMenu: [
      {
        title: 'Máy Tính Để Bàn Văn Phòng & Doanh Nghiệp',
        links: [
          { label: 'Tất cả PC Văn Phòng - Làm Việc', catId: 'pc-van-phong' },
          { label: 'PC Đồng Bộ HP / Dell / Lenovo', catId: 'pc-dong-bo' },
        ],
      },
    ],
  },
  // 14. PC AI Local - Trí Tuệ Nhân Tạo
  {
    id: 'pc-ai',
    name: 'PC AI Local - Trí Tuệ Nhân Tạo',
    iconKey: 'cpu',
    megaMenu: [
      {
        title: 'Máy Tính & Workstation AI Chuyên Dụng',
        isNew: true,
        links: [
          { label: 'Tất cả PC AI Local - Trí Tuệ Nhân Tạo', catId: 'pc-ai', isNew: true },
        ],
      },
    ],
  },
  // 15. PC Gaming - Đồ Họa & Render
  {
    id: 'pc-gaming',
    name: 'PC Gaming - Đồ Họa & Render',
    iconKey: 'monitor-play',
    megaMenu: [
      {
        title: 'PC Gaming · Đồ Họa · Render Chuyên Nghiệp',
        links: [
          { label: 'Tất cả PC Gaming - Đồ Họa & Render', catId: 'pc-gaming' },
        ],
      },
    ],
  },
  // 16. Màn Hình Máy Tính
  {
    id: 'man-hinh',
    name: 'Màn Hình Máy Tính',
    iconKey: 'monitor',
    megaMenu: [
      {
        title: 'Màn Hình Văn Phòng · Đồ Họa · Gaming',
        links: [
          { label: 'Tất cả Màn Hình Máy Tính', catId: 'man-hinh' },
          { label: 'Thiết Bị Trình Chiếu & Máy Chiếu', catId: 'trinh-chieu' },
        ],
      },
    ],
  },
  // 17. Linh Kiện Máy Tính (CPU, VGA, RAM)
  {
    id: 'linh-kien',
    name: 'Linh Kiện Máy Tính (CPU, VGA, RAM)',
    iconKey: 'circuit',
    megaMenu: [
      {
        title: 'CPU · Mainboard · RAM · SSD · VGA',
        links: [
          { label: 'Tất cả Linh Kiện Máy Tính', catId: 'linh-kien' },
        ],
      },
    ],
  },
  // 18. Bàn Phím, Chuột - Gaming Gear
  {
    id: 'gaming-gear',
    name: 'Bàn Phím, Chuột - Gaming Gear',
    iconKey: 'keyboard',
    megaMenu: [
      {
        title: 'Bàn Phím · Chuột · Phụ Kiện Chính Hãng',
        links: [
          { label: 'Tất cả Bàn Phím, Chuột - Gaming Gear', catId: 'gaming-gear' },
          { label: 'Phụ kiện Laptop, PC, nghe nhìn', catId: 'phu-kien' },
          { label: 'Thiết bị siêu thị, mã vạch', catId: 'ma-vach' },
        ],
      },
    ],
  },
  // 19. Thiết Bị Lưu Trữ, NAS, USB
  {
    id: 'luu-tru',
    name: 'Thiết Bị Lưu Trữ, NAS, USB',
    iconKey: 'hard-drive',
    megaMenu: [
      {
        title: 'Ổ Cứng Di Động · NAS · USB · Thẻ Nhớ',
        links: [
          { label: 'Tất cả Thiết Bị Lưu Trữ, NAS, USB', catId: 'luu-tru' },
        ],
      },
    ],
  },
  // 20. Thiết Bị Mạng, WiFi & Camera
  {
    id: 'mang-camera',
    name: 'Thiết Bị Mạng, WiFi & Camera',
    iconKey: 'wifi',
    megaMenu: [
      {
        title: 'Router WiFi · Switch · Camera Giám Sát',
        links: [
          { label: 'Thiết Bị Mạng & WiFi Doanh Nghiệp', catId: 'mang-camera' },
          { label: 'Camera Giám Sát & SmartHome', catId: 'camera-smarthome' },
        ],
      },
    ],
  },
  // 21. Phần Mềm Bản Quyền
  {
    id: 'phan-mem',
    name: 'Phần Mềm Bản Quyền',
    iconKey: 'grid',
    megaMenu: [
      {
        title: 'Windows · Office · Bảo Mật Bản Quyền',
        links: [
          { label: 'Tất cả Phần Mềm Bản Quyền', catId: 'phan-mem' },
        ],
      },
    ],
  },
];

export const CATEGORY_BLOCKS: CategoryBlockConfig[] = [
  {
    id: 'may-photocopy',
    title: 'MÁY PHOTOCOPY CHÍNH HÃNG',
    categoryId: 'may-photocopy',
    subLinks: ['HP', 'Fujifilm', 'Ricoh', 'Konica Minolta', 'Sharp', 'Toshiba', 'Canon', 'Xerox'],
  },
  {
    id: 'giai-phap-van-phong',
    title: 'GIẢI PHÁP VĂN PHÒNG (HP ADVANCE · PAPERCUT)',
    categoryId: 'giai-phap-van-phong',
    subLinks: ['HP Advance', 'PaperCut', 'MPS'],
  },
  {
    id: 'may-in',
    title: 'MÁY IN VĂN PHÒNG & MÁY IN OLIVETTI',
    categoryId: 'may-in',
    subLinks: ['HP', 'Canon', 'Brother', 'Olivetti'],
  },
  {
    id: 'may-scan',
    title: 'MÁY QUÉT - MÁY SCAN',
    categoryId: 'may-scan',
    subLinks: ['Canon', 'Epson', 'Brother'],
  },
  {
    id: 'may-huy',
    title: 'MÁY HỦY TÀI LIỆU',
    categoryId: 'may-huy',
    subLinks: ['HP', 'Silicon', 'Magitech', 'EBA', 'Hủy vụn', 'Hủy sợi'],
  },
  {
    id: 'vat-tu-may-photo',
    title: 'MỰC IN & PHỤ KIỆN CHÍNH HÃNG',
    categoryId: 'vat-tu-may-photo',
    subLinks: ['HP', 'Canon', 'Brother', 'Epson', 'Fuji Xerox'],
  },
  {
    id: 'bo-luu-dien',
    title: 'BỘ LƯU ĐIỆN UPS',
    categoryId: 'bo-luu-dien',
    subLinks: ['Santak', 'APC', 'Prolink', 'Online', 'Offline', 'Line Interactive'],
  },
  {
    id: 'may-cham-cong',
    title: 'MÁY CHẤM CÔNG',
    categoryId: 'may-cham-cong',
    subLinks: ['ZKTeco', 'Ronald Jack', 'Khuôn mặt', 'Vân tay'],
  },
  {
    id: 'thiet-bi-vien-thong',
    title: 'THIẾT BỊ VIỄN THÔNG',
    categoryId: 'thiet-bi-vien-thong',
    subLinks: ['Panasonic'],
  },
  {
    id: 'laptop',
    title: 'LAPTOP - MÁY TÍNH XÁCH TAY',
    categoryId: 'laptop-van-phong',
    subLinks: ['HP', 'Dell', 'ASUS', 'Lenovo', 'AI'],
  },
  {
    id: 'pc-dong-bo',
    title: 'PC ĐỒNG BỘ · WORKSTATION · SERVER',
    categoryId: 'pc-dong-bo',
    subLinks: ['Dell', 'HP', 'ASUS', 'Lenovo'],
  },
  {
    id: 'apple',
    title: 'SẢN PHẨM APPLE CHÍNH HÃNG',
    categoryId: 'apple',
    subLinks: ['MacBook', 'iPhone', 'iPad'],
  },
  {
    id: 'man-hinh',
    title: 'MÀN HÌNH MÁY TÍNH & GIÁ TREO',
    categoryId: 'man-hinh',
    subLinks: [],
  },
  {
    id: 'trinh-chieu',
    title: 'THIẾT BỊ TRÌNH CHIẾU & SIÊU THỊ MÃ VẠCH',
    categoryId: 'trinh-chieu',
    subLinks: [],
  },
  {
    id: 'luu-tru',
    title: 'THIẾT BỊ LƯU TRỮ · MẠNG & CAMERA',
    categoryId: 'luu-tru',
    subLinks: [],
  },
];

export const POPULAR_SEARCH_TAGS = [
  'Máy Photocopy HP',
  'Máy Photocopy Fujifilm',
  'Máy Photocopy Ricoh',
  'Máy Photocopy Konica Minolta',
  'Máy Photocopy Sharp',
  'Máy Photocopy Toshiba',
  'Máy Photocopy Canon',
  'Máy Photocopy Xerox',
  'Phần mềm HP Advance',
  'Phần mềm PaperCut',
  'Máy In Olivetti PR2 Plus',
  'HP Laser 108w',
  'Máy hủy HP W23120CC',
  'Bộ lưu điện Santak',
  'Máy chấm công ZKTeco',
  'Dell Latitude 7450',
  'Cho thuê máy photocopy',
];

export const BESTSELLER_TABS: { id: string; label: string }[] = [
  { id: 'may-in-canon', label: 'Máy Photocopy & Máy In' },
  { id: 'laptop-gaming', label: 'Laptop Doanh Nghiệp & Văn Phòng' },
  { id: 'may-huy', label: 'Máy Hủy & Máy Scan' },
  { id: 'ups', label: 'UPS & Máy Chấm Công' },
];
