import { CategoryBlockConfig, CategoryItem } from '../types';

export const CATEGORIES: CategoryItem[] = [
  // 1. Thiết bị văn phòng (Full 8-column Mega Menu)
  {
    id: 'thiet-bi-van-phong',
    name: 'Thiết Bị Văn Phòng',
    iconKey: 'printer',
    megaMenu: [
      {
        title: 'Máy in theo nhu cầu',
        links: [
          { label: 'Máy in laser đen trắng', catId: 'may-in', query: 'laser' },
          { label: 'Máy in đa năng (In · Scan · Copy)', catId: 'may-in', query: 'đa năng' },
          { label: 'Máy in đảo mặt tự động (Duplex)', catId: 'may-in', query: 'đảo mặt' },
          { label: 'Máy in WiFi không dây', catId: 'may-in', query: 'WiFi' },
          { label: 'Máy in kim / Máy in Olivetti', catId: 'may-dem-tien', isNew: true },
          { label: 'Máy in doanh nghiệp, văn phòng', catId: 'may-in' },
        ],
      },
      {
        title: 'Máy in theo hãng',
        links: [
          { label: 'Máy in HP Chính Hãng', catId: 'may-in', query: 'HP' },
          { label: 'Máy in Canon Chính Hãng', catId: 'may-in', query: 'Canon' },
          { label: 'Máy in Brother Chính Hãng', catId: 'may-in', query: 'Brother' },
          { label: 'Máy in Olivetti Italia', catId: 'may-dem-tien' },
        ],
      },
      {
        title: 'Máy quét - Máy scan',
        isNew: true,
        links: [
          { label: 'Máy Scan 2 mặt tự động', catId: 'may-scan', query: '2 mặt', isNew: true },
          { label: 'Máy Scan Canon Lide / DR', catId: 'may-scan', query: 'Canon' },
          { label: 'Máy Scan Epson Chính Hãng', catId: 'may-scan', query: 'Epson' },
          { label: 'Máy Scan Brother ADS WiFi', catId: 'may-scan', query: 'Brother' },
        ],
      },
      {
        title: 'Mực in & Phụ kiện chính hãng',
        links: [
          { label: 'Mực máy in HP Chính Hãng', catId: 'vat-tu-may-photo', query: 'HP' },
          { label: 'Mực máy photo Canon NPG', catId: 'vat-tu-may-photo', query: 'Canon' },
          { label: 'Mực máy in Brother TNB027', catId: 'vat-tu-may-photo', query: 'Brother' },
          { label: 'Mực máy in Epson Chính Hãng', catId: 'vat-tu-may-photo', query: 'Epson' },
          { label: 'Mực & Khay giấy Fuji Xerox', catId: 'vat-tu-may-photo', query: 'Fuji Xerox' },
          { label: 'Giấy in A4 Double A & Mực đổ', catId: 'vat-tu-may-photo', query: 'Giấy' },
        ],
      },
      {
        title: 'Máy hủy tài liệu',
        isNew: true,
        links: [
          { label: 'Máy hủy tài liệu HP W23120CC / W2010MC', catId: 'may-huy', query: 'HP', isNew: true },
          { label: 'Máy hủy tài liệu kiểu Vụn bảo mật', catId: 'may-huy', query: 'vụn' },
          { label: 'Máy hủy tài liệu kiểu Sợi', catId: 'may-huy', query: 'sợi' },
          { label: 'Máy hủy tài liệu Silicon / Magitech / EBA', catId: 'may-huy' },
        ],
      },
      {
        title: 'Máy Photocopy & Phụ kiện',
        isNew: true,
        links: [
          { label: 'Máy Photocopy HP Managed MFP', catId: 'may-photocopy', query: 'HP', isNew: true },
          { label: 'Máy Photocopy Canon iR Series', catId: 'may-photocopy', query: 'Canon', isNew: true },
          { label: 'Máy Photocopy FujiFilm Apeos', catId: 'may-photocopy', query: 'Fujifilm' },
          { label: 'Máy Photocopy Fuji Xerox', catId: 'may-photocopy', query: 'Fuji Xerox' },
          { label: 'Cho thuê & Bảo trì Máy Photocopy', catId: 'cho-thue' },
        ],
      },
      {
        title: 'Bộ lưu điện UPS',
        isNew: true,
        links: [
          { label: 'Bộ lưu điện Online (Santak C3K)', catId: 'bo-luu-dien', query: 'Online', isNew: true },
          { label: 'Bộ lưu điện Offline (Santak TG)', catId: 'bo-luu-dien', query: 'Offline' },
          { label: 'Bộ lưu điện Line Interactive (APC / Prolink)', catId: 'bo-luu-dien', query: 'Line Interactive' },
        ],
      },
      {
        title: 'Máy chấm công & Viễn thông',
        isNew: true,
        links: [
          { label: 'Máy chấm công Vân tay & Thẻ từ', catId: 'may-cham-cong', query: 'Vân tay', isNew: true },
          { label: 'Máy chấm công Nhận diện khuôn mặt', catId: 'may-cham-cong', query: 'Khuôn mặt', isNew: true },
          { label: 'Điện thoại cố định Panasonic', catId: 'thiet-bi-vien-thong' },
          { label: 'Máy In Olivetti & Thiết bị Ngân hàng', catId: 'may-dem-tien' },
        ],
      },
    ],
  },
  // 2. Máy Photocopy Chính Hãng
  {
    id: 'may-photocopy',
    name: 'Máy Photocopy & Phụ Kiện',
    iconKey: 'copy',
    megaMenu: [
      {
        title: 'Máy Photocopy Chính Hãng',
        isNew: true,
        links: [
          { label: 'HP Managed MFP E731dn / E826dn', catId: 'may-photocopy', query: 'HP', isNew: true },
          { label: 'Canon IR2224N / IR2425 / IR2925i / C3226i', catId: 'may-photocopy', query: 'Canon', isNew: true },
          { label: 'FujiFilm Apeos 5570 (55 trang/phút)', catId: 'may-photocopy', query: '5570' },
          { label: 'Fuji Xerox DocuCentre S2520 CPS', catId: 'may-photocopy', query: 'S2520' },
        ],
      },
      {
        title: 'Vật Tư & Cho Thuê Trọn Gói',
        links: [
          { label: 'Mực & Khay giấy Máy Photocopy', catId: 'vat-tu-may-photo' },
          { label: 'Cho thuê Máy Photocopy 64 tỉnh thành', catId: 'cho-thue', isNew: true },
          { label: 'Bảo trì toàn phần & Bảo hành ủy quyền', catId: 'dich-vu' },
        ],
      },
    ],
  },
  // 3. Máy In Olivetti (Renamed per Image 3)
  {
    id: 'may-dem-tien',
    name: 'Máy In Olivetti',
    iconKey: 'printer',
    megaMenu: [
      {
        title: 'Máy In Sổ & Thiết Bị Ngân Hàng Olivetti',
        isNew: true,
        links: [
          { label: 'Máy in kim chuyên dụng Olivetti PR2 Plus', catId: 'may-dem-tien', query: 'Olivetti', isNew: true },
          { label: 'Máy đếm tiền & kiểm giả Ngân hàng (G&D / Uchida)', catId: 'may-dem-tien', query: 'đếm tiền' },
          { label: 'Tất cả Máy In Văn Phòng HP · Canon · Brother', catId: 'may-in' },
        ],
      },
    ],
  },
  // 4. Laptop - Máy tính xách tay
  {
    id: 'laptop-van-phong',
    name: 'Laptop - Máy tính xách tay',
    iconKey: 'laptop',
    megaMenu: [
      {
        title: 'Laptop Doanh Nghiệp Tân Hồng Hà',
        isNew: true,
        links: [
          { label: 'Dell Latitude 7450 (Ultra 7 · 32GB · BH 3 Năm)', catId: 'laptop-van-phong', query: 'Latitude', isNew: true },
          { label: 'HP EliteBook Ultra 14 G1q AI / 640 G11', catId: 'laptop-van-phong', query: 'EliteBook', isNew: true },
          { label: 'HP ProBook 440 G11 / OmniBook 5 Flip / 240 G10', catId: 'laptop-van-phong', query: 'HP' },
        ],
      },
      {
        title: 'Laptop Theo Hãng',
        links: [
          { label: 'Laptop Dell Chính Hãng', catId: 'laptop-van-phong', query: 'Dell' },
          { label: 'Laptop HP Chính Hãng', catId: 'laptop-van-phong', query: 'HP' },
          { label: 'Laptop ASUS / Lenovo / Acer / MSI', catId: 'laptop-van-phong' },
        ],
      },
    ],
  },
  // 5. Điện thoại, Tablet & Phụ kiện
  {
    id: 'dien-thoai-tablet',
    name: 'Điện thoại, Tablet & Phụ kiện',
    iconKey: 'smartphone',
    megaMenu: [
      {
        title: 'Điện Thoại & Máy Tính Bảng Chính Hãng',
        links: [
          { label: 'Tất cả Điện thoại & Tablet', catId: 'dien-thoai-tablet' },
          { label: 'Samsung / Xiaomi / Lenovo Tablet', catId: 'dien-thoai-tablet' },
        ],
      },
    ],
  },
  // 6. Sản phẩm Apple
  {
    id: 'apple',
    name: 'Sản phẩm Apple',
    iconKey: 'apple',
    megaMenu: [
      {
        title: 'Hệ Sinh Thái Apple Chính Hãng VN/A',
        isNew: true,
        links: [
          { label: 'MacBook Air · MacBook Pro', catId: 'apple', query: 'MacBook', isNew: true },
          { label: 'iPhone · iPad · Phụ kiện Apple', catId: 'apple' },
        ],
      },
    ],
  },
  // 7. PC AI - Trí tuệ nhân tạo
  {
    id: 'pc-ai',
    name: 'PC AI - Trí tuệ nhân tạo',
    iconKey: 'cpu',
    megaMenu: [
      {
        title: 'Máy Tính & Workstation AI Chuyên Dụng',
        isNew: true,
        links: [
          { label: 'Tất cả PC AI - Trí tuệ nhân tạo', catId: 'pc-ai', isNew: true },
        ],
      },
    ],
  },
  // 8. PC Gaming, Đồ họa, Học tập
  {
    id: 'pc-gaming',
    name: 'PC Gaming, Đồ họa, Học tập',
    iconKey: 'monitor-play',
    megaMenu: [
      {
        title: 'PC Gaming · Đồ Họa · Học Tập',
        links: [
          { label: 'Tất cả PC Gaming & Đồ họa', catId: 'pc-gaming' },
        ],
      },
    ],
  },
  // 9. Linh kiện máy tính
  {
    id: 'linh-kien',
    name: 'Linh kiện máy tính',
    iconKey: 'circuit',
    megaMenu: [
      {
        title: 'CPU · Mainboard · RAM · SSD · VGA',
        links: [
          { label: 'Tất cả Linh kiện máy tính', catId: 'linh-kien' },
        ],
      },
    ],
  },
  // 10. Màn hình máy tính, giá treo
  {
    id: 'man-hinh',
    name: 'Màn hình máy tính, giá treo',
    iconKey: 'monitor',
    megaMenu: [
      {
        title: 'Màn Hình Văn Phòng · Đồ Họa · Gaming',
        links: [
          { label: 'Tất cả Màn hình máy tính', catId: 'man-hinh' },
        ],
      },
    ],
  },
  // 11. Gaming Gear, Bàn phím, Chuột
  {
    id: 'gaming-gear',
    name: 'Gaming Gear, Bàn phím, Chuột',
    iconKey: 'keyboard',
    megaMenu: [
      {
        title: 'Bàn Phím · Chuột · Tai Nghe Chính Hãng',
        links: [
          { label: 'Tất cả Bàn phím, Chuột & Gear', catId: 'gaming-gear' },
        ],
      },
    ],
  },
  // 12. PC đồng bộ, Workstation, Server
  {
    id: 'pc-dong-bo',
    name: 'PC đồng bộ, Workstation, Server',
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
  // 13. Phần mềm bản quyền
  {
    id: 'phan-mem',
    name: 'Phần mềm bản quyền',
    iconKey: 'grid',
    megaMenu: [
      {
        title: 'Windows · Office · Bảo Mật Bản Quyền',
        links: [
          { label: 'Tất cả Phần mềm bản quyền', catId: 'phan-mem' },
        ],
      },
    ],
  },
  // 14. Phụ kiện Laptop, PC, nghe nhìn
  {
    id: 'phu-kien',
    name: 'Phụ kiện Laptop, PC, nghe nhìn',
    iconKey: 'cable',
    megaMenu: [
      {
        title: 'Balo · Cáp · Hub · Phụ Kiện Văn Phòng',
        links: [
          { label: 'Tất cả Phụ kiện Laptop & PC', catId: 'phu-kien' },
        ],
      },
    ],
  },
  // 15. Thiết bị trình chiếu, Phụ kiện
  {
    id: 'trinh-chieu',
    name: 'Thiết bị trình chiếu, Phụ kiện',
    iconKey: 'projector',
    megaMenu: [
      {
        title: 'Máy Chiếu · Màn Chiếu · Bút Trình Chiếu',
        links: [
          { label: 'Tất cả Thiết bị trình chiếu', catId: 'trinh-chieu' },
        ],
      },
    ],
  },
  // 16. Thiết bị lưu trữ & Kỹ thuật số
  {
    id: 'luu-tru',
    name: 'Thiết bị lưu trữ & Kỹ thuật số',
    iconKey: 'hard-drive',
    megaMenu: [
      {
        title: 'Ổ Cứng Di Động · NAS · USB · Thẻ Nhớ',
        links: [
          { label: 'Tất cả Thiết bị lưu trữ', catId: 'luu-tru' },
        ],
      },
    ],
  },
  // 17. Thiết bị mạng
  {
    id: 'mang-camera',
    name: 'Thiết bị mạng',
    iconKey: 'wifi',
    megaMenu: [
      {
        title: 'Router WiFi · Switch · Access Point',
        links: [
          { label: 'Tất cả Thiết bị mạng', catId: 'mang-camera' },
        ],
      },
    ],
  },
  // 18. Camera & SmartHome
  {
    id: 'camera-smarthome',
    name: 'Camera & SmartHome',
    iconKey: 'camera',
    megaMenu: [
      {
        title: 'Camera Giám Sát & Nhà Thông Minh',
        links: [
          { label: 'Tất cả Camera & SmartHome', catId: 'camera-smarthome' },
        ],
      },
    ],
  },
  // 19. Thiết bị siêu thị, mã vạch
  {
    id: 'ma-vach',
    name: 'Thiết bị siêu thị, mã vạch',
    iconKey: 'barcode',
    megaMenu: [
      {
        title: 'Máy Quét Mã Vạch · Máy In Hóa Đơn · Két Thu Ngân',
        links: [
          { label: 'Tất cả Thiết bị siêu thị & mã vạch', catId: 'ma-vach' },
        ],
      },
    ],
  },
  // 20. Cho thuê & Bảo trì Máy Photocopy
  {
    id: 'cho-thue',
    name: 'Cho thuê & Bảo trì Máy VP',
    iconKey: 'wrench',
    megaMenu: [
      {
        title: 'Dịch Vụ Tận Tâm Tân Hồng Hà (64 Tỉnh Thành)',
        isNew: true,
        links: [
          { label: 'Cho thuê Máy Photocopy màu & đen trắng', catId: 'cho-thue', isNew: true },
          { label: 'Bảo trì toàn phần & Bảo hành ủy quyền (50+ kỹ sư)', catId: 'dich-vu', isNew: true },
        ],
      },
    ],
  },
];

export const CATEGORY_BLOCKS: CategoryBlockConfig[] = [
  {
    id: 'may-photocopy',
    title: 'MÁY PHOTOCOPY & PHỤ KIỆN',
    categoryId: 'may-photocopy',
    subLinks: ['HP', 'Canon', 'Fujifilm', 'Fuji Xerox'],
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
  'Máy Photocopy Canon',
  'Máy In Olivetti PR2 Plus',
  'HP Laser 108w',
  'Brother HL-L2321D',
  'Máy hủy HP W23120CC',
  'Máy Scan Canon Lide 300',
  'Bộ lưu điện Santak',
  'Máy chấm công ZKTeco',
  'Điện thoại Panasonic',
  'Dell Latitude 7450',
  'HP EliteBook 640 G11',
  'MacBook',
  'Máy chiếu',
  'Camera Wifi',
  'Phần mềm bản quyền',
  'Cho thuê máy photocopy',
];

export const BESTSELLER_TABS: { id: string; label: string }[] = [
  { id: 'may-in-canon', label: 'Máy Photocopy & Máy In' },
  { id: 'laptop-gaming', label: 'Laptop Doanh Nghiệp & Văn Phòng' },
  { id: 'may-huy', label: 'Máy Hủy & Máy Scan' },
  { id: 'ups', label: 'UPS & Máy Chấm Công' },
];
