import { CategoryBlockConfig, CategoryItem } from '../types';

export const CATEGORIES: CategoryItem[] = [
  // ===================== NHÓM 1: MÁY VĂN PHÒNG & GIẢI PHÁP IN ẤN =====================
  {
    id: 'may-photocopy',
    name: 'Máy Photocopy Chính Hãng',
    iconKey: 'copy',
    megaMenu: [
      {
        title: 'Máy Photocopy HP Managed',
        isNew: true,
        links: [
          { label: 'HP LaserJet Managed MFP E731dn (A3)', catId: 'may-photocopy', query: 'E731dn', isNew: true },
          { label: 'HP LaserJet Managed MFP E826dn (A3)', catId: 'may-photocopy', query: 'E826dn', isNew: true },
          { label: 'Tất cả Máy Photocopy HP', catId: 'may-photocopy', query: 'HP' },
        ],
      },
      {
        title: 'Máy Photocopy FujiFilm & Fuji Xerox',
        isNew: true,
        links: [
          { label: 'FujiFilm Apeos 5570 (55 trang/phút)', catId: 'may-photocopy', query: '5570', isNew: true },
          { label: 'Fuji Xerox DocuCentre S2520 CPS', catId: 'may-photocopy', query: 'S2520' },
          { label: 'Tất cả Máy Photocopy FujiFilm', catId: 'may-photocopy', query: 'Fujifilm' },
          { label: 'Tất cả Máy Photocopy Fuji Xerox', catId: 'may-photocopy', query: 'Fuji Xerox' },
        ],
      },
      {
        title: 'Dịch Vụ & Vật Tư Kèm Theo',
        links: [
          { label: 'Tất cả Máy Photocopy', catId: 'may-photocopy' },
          { label: 'Khay giấy & Vật tư Máy Photocopy', catId: 'vat-tu-may-photo' },
          { label: 'Cho thuê Máy Photocopy trọn gói', catId: 'cho-thue', isNew: true },
          { label: 'Bảo trì toàn phần & Sửa chữa ủy quyền', catId: 'dich-vu' },
        ],
      },
    ],
  },
  {
    id: 'may-in',
    name: 'Máy In Văn Phòng',
    iconKey: 'printer',
    megaMenu: [
      {
        title: 'Máy In Laser HP Chính Hãng',
        isNew: true,
        links: [
          { label: 'Máy in HP Laser 108w (WiFi + USB)', catId: 'may-in', query: '108w', isNew: true },
          { label: 'Máy in HP LaserJet M211dw (Duplex WiFi)', catId: 'may-in', query: 'M211dw' },
          { label: 'Máy in HP LaserJet M211d (In 2 mặt)', catId: 'may-in', query: 'M211d' },
          { label: 'Máy in đa năng HP MFP M236dw', catId: 'may-in', query: 'M236dw' },
          { label: 'Máy in HP LaserJet Pro 4003dn (40 ppm)', catId: 'may-in', query: '4003dn' },
          { label: 'Máy in HP Laser 42625dn (Khổ A3-A4)', catId: 'may-in', query: '42625' },
        ],
      },
      {
        title: 'Máy In Canon · Brother · Olivetti',
        links: [
          { label: 'Máy in Laser Canon LBP 2900', catId: 'may-in', query: '2900' },
          { label: 'Máy in phun màu A3 Canon PIXMA iX6770', catId: 'may-in', query: 'iX6770' },
          { label: 'Máy in đa năng Brother MFC-L2701D', catId: 'may-in', query: 'Brother' },
          { label: 'Máy in sổ chuyên dụng Olivetti PR2 Plus', catId: 'may-in', query: 'Olivetti', isNew: true },
        ],
      },
      {
        title: 'Phân Loại Nhanh',
        links: [
          { label: 'Tất cả Máy In Văn Phòng', catId: 'may-in' },
          { label: 'Máy in kết nối WiFi không dây', catId: 'may-in', query: 'WiFi' },
          { label: 'Máy in đảo mặt tự động (Duplex)', catId: 'may-in', query: 'Duplex' },
          { label: 'Máy in đa năng In - Scan - Copy', catId: 'may-in', query: 'đa năng' },
        ],
      },
    ],
  },
  {
    id: 'may-huy',
    name: 'Máy Hủy Tài Liệu',
    iconKey: 'scissors',
    megaMenu: [
      {
        title: 'Máy Hủy Tài Liệu Chính Hãng',
        isNew: true,
        links: [
          { label: 'Máy hủy tài liệu HP W23120CC (110 tờ · P-4)', catId: 'may-huy', query: 'W23120CC', isNew: true },
          { label: 'Máy hủy tài liệu công suất lớn EBA / Bonsaii', catId: 'may-huy', query: 'EBA' },
          { label: 'Tất cả Máy Hủy Tài Liệu', catId: 'may-huy' },
        ],
      },
      {
        title: 'Theo Nhu Cầu Bảo Mật',
        links: [
          { label: 'Hủy siêu vụn chuẩn DIN P-4', catId: 'may-huy', query: 'P-4' },
          { label: 'Hủy tài liệu cho Ngân hàng & Cơ quan', catId: 'may-huy' },
        ],
      },
    ],
  },
  {
    id: 'may-scan',
    name: 'Máy Scan Tài Liệu',
    iconKey: 'scan',
    megaMenu: [
      {
        title: 'Máy Scan Chuyên Dụng Văn Phòng',
        links: [
          { label: 'Máy scan 2 mặt Epson DS-530II', catId: 'may-scan', query: 'Epson' },
          { label: 'Tất cả Máy Scan Tài Liệu', catId: 'may-scan' },
        ],
      },
      {
        title: 'Giải Pháp Số Hóa Hồ Sơ',
        links: [
          { label: 'Máy Photocopy kiêm Scan 240 ipm', catId: 'may-photocopy' },
          { label: 'Máy in đa năng kèm Scan ADF', catId: 'may-in', query: 'Scan' },
        ],
      },
    ],
  },
  {
    id: 'may-dem-tien',
    name: 'Máy Đếm Tiền - UPS - Ngân Hàng',
    iconKey: 'banknote',
    megaMenu: [
      {
        title: 'Thiết Bị Kho Quỹ & Ngân Hàng',
        isNew: true,
        links: [
          { label: 'Máy đếm tiền & kiểm giả G&D / Uchida', catId: 'may-dem-tien', query: 'đếm tiền', isNew: true },
          { label: 'Máy in sổ ngân hàng Olivetti PR2 Plus', catId: 'may-in', query: 'Olivetti' },
        ],
      },
      {
        title: 'Bộ Lưu Điện (UPS) Văn Phòng',
        links: [
          { label: 'Bộ Lưu Điện UPS Santak C1K-LCD Online', catId: 'may-dem-tien', query: 'Santak' },
          { label: 'Tất cả Thiết bị Ngân hàng & UPS', catId: 'may-dem-tien' },
        ],
      },
    ],
  },
  {
    id: 'vat-tu-may-photo',
    name: 'Vật Tư, Mực In & Khay Giấy',
    iconKey: 'package',
    megaMenu: [
      {
        title: 'Linh Kiện & Phụ Kiện Máy Photocopy',
        links: [
          { label: 'Two Tray Module FujiXerox S2520 (EC102050)', catId: 'vat-tu-may-photo', query: 'EC102050', isNew: true },
          { label: 'Vật tư - Linh kiện FujiFilm, Xerox, Katun', catId: 'vat-tu-may-photo' },
        ],
      },
      {
        title: 'Mực In & Hỗ Trợ Kỹ Thuật',
        links: [
          { label: 'Tất cả Vật Tư & Linh Kiện', catId: 'vat-tu-may-photo' },
          { label: 'Bảo trì & Thay mực tận nơi 64 tỉnh', catId: 'dich-vu' },
        ],
      },
    ],
  },
  {
    id: 'cho-thue',
    name: 'Cho Thuê Máy Photocopy',
    iconKey: 'refresh',
    megaMenu: [
      {
        title: 'Dịch Vụ Cho Thuê Trọn Gói THH',
        isNew: true,
        links: [
          { label: 'Cho thuê Máy Photocopy màu & đen trắng (64 tỉnh)', catId: 'cho-thue', isNew: true },
          { label: 'Gói thuê cho Đại sứ quán, FDI & Doanh nghiệp', catId: 'cho-thue' },
          { label: 'Miễn phí 100% mực in & bảo trì định kỳ', catId: 'cho-thue' },
        ],
      },
    ],
  },
  {
    id: 'dich-vu',
    name: 'Bảo Trì & Sửa Chữa Ủy Quyền',
    iconKey: 'wrench',
    megaMenu: [
      {
        title: 'Dịch Vụ Kỹ Thuật Tận Tâm (50+ Kỹ Sư)',
        isNew: true,
        links: [
          { label: 'Bảo trì toàn phần & Sửa chữa ủy quyền', catId: 'dich-vu', isNew: true },
          { label: 'Bảo trì có hỗ trợ thiết bị thay thế', catId: 'dich-vu' },
          { label: 'Bảo hành ủy quyền Hà Nội · Đà Nẵng · TP.HCM', catId: 'dich-vu' },
        ],
      },
    ],
  },

  // ===================== NHÓM 2: LAPTOP & MÁY TÍNH DOANH NGHIỆP =====================
  {
    id: 'laptop-van-phong',
    name: 'Laptop Doanh Nghiệp - Văn Phòng',
    iconKey: 'laptop',
    megaMenu: [
      {
        title: 'Laptop Doanh Nghiệp Tân Hồng Hà',
        isNew: true,
        links: [
          { label: 'Dell Latitude 7450 (Ultra 7 | 32GB | BH 3 Năm)', catId: 'laptop-van-phong', query: 'Latitude 7450', isNew: true },
          { label: 'HP EliteBook Ultra 14 G1q AI Copilot+', catId: 'laptop-van-phong', query: 'Ultra 14 G1q', isNew: true },
          { label: 'HP EliteBook 640 G11 (Ultra 7 | DDR5)', catId: 'laptop-van-phong', query: '640 G11' },
          { label: 'HP OmniBook 5 Flip 14 Touch 360° + Pen', catId: 'laptop-van-phong', query: 'OmniBook' },
          { label: 'HP ProBook 440 G11 (Ultra 5 AI)', catId: 'laptop-van-phong', query: '440 G11' },
          { label: 'HP 240 G10 (Core i7 | 16GB | 512GB)', catId: 'laptop-van-phong', query: '240 G10' },
        ],
      },
      {
        title: 'Laptop Theo Hãng',
        links: [
          { label: 'Laptop HP Chính Hãng', catId: 'laptop-van-phong', query: 'HP' },
          { label: 'Laptop Dell Chính Hãng', catId: 'laptop-van-phong', query: 'Dell' },
          { label: 'Laptop ASUS Zenbook / Vivobook', catId: 'laptop-van-phong', query: 'ASUS' },
          { label: 'Laptop Lenovo ThinkPad / IdeaPad', catId: 'laptop-van-phong', query: 'Lenovo' },
          { label: 'Laptop Acer / MSI / LG Gram', catId: 'laptop-van-phong', query: 'Acer' },
        ],
      },
      {
        title: 'Phân Khúc & Nhu Cầu',
        links: [
          { label: 'Tất cả Laptop Doanh Nghiệp & Văn Phòng', catId: 'laptop-van-phong' },
          { label: 'Laptop AI Copilot+ PC 2026', catId: 'laptop-van-phong', query: 'AI', isNew: true },
          { label: 'Laptop Cảm Ứng Xoay Gập 360°', catId: 'laptop-van-phong', query: 'Touch' },
        ],
      },
    ],
  },
  {
    id: 'laptop-gaming',
    name: 'Laptop Gaming - Đồ Họa',
    iconKey: 'gamepad',
    megaMenu: [
      {
        title: 'Laptop Gaming & Đồ Họa Chuyên Nghiệp',
        links: [
          { label: 'ASUS TUF Gaming A16 RTX Series', catId: 'laptop-gaming', query: 'TUF' },
          { label: 'ASUS ProArt P16 Đồ Họa Chuyên Sâu', catId: 'laptop-gaming', query: 'ProArt', isNew: true },
          { label: 'MSI Prestige N16 Flip AI+', catId: 'laptop-gaming', query: 'MSI', isNew: true },
          { label: 'Tất cả Laptop Gaming - Đồ Họa', catId: 'laptop-gaming' },
        ],
      },
    ],
  },
  {
    id: 'apple',
    name: 'Apple (MacBook · iPhone)',
    iconKey: 'apple',
    megaMenu: [
      {
        title: 'MacBook Air · Pro · Neo',
        links: [
          { label: 'MacBook Air 13" M5 Chính Hãng', catId: 'apple', query: 'Air', isNew: true },
          { label: 'MacBook Pro 14" M5', catId: 'apple', query: 'Pro', isNew: true },
          { label: 'MacBook Neo 13" A18 Pro', catId: 'apple', query: 'Neo' },
        ],
      },
      {
        title: 'iPhone Chính Hãng VN/A',
        links: [
          { label: 'iPhone 17e Chính Hãng VN/A', catId: 'apple', query: 'iPhone', isNew: true },
          { label: 'Tất cả Sản phẩm Apple', catId: 'apple' },
        ],
      },
    ],
  },
  {
    id: 'pc-dong-bo',
    name: 'PC Đồng Bộ - Máy Chủ (Server)',
    iconKey: 'server',
    megaMenu: [
      {
        title: 'Hệ Thống Máy Tính Đồng Bộ & Server',
        isNew: true,
        links: [
          { label: 'Hệ thống PC & Server Đồng bộ Tân Hồng Hà', catId: 'pc-dong-bo', query: 'Tân Hồng Hà', isNew: true },
          { label: 'PC Đồng Bộ HP Pro Mini / Pro SFF / ProDesk', catId: 'pc-dong-bo', query: 'HP' },
          { label: 'PC Đồng Bộ Dell Tower / OptiPlex', catId: 'pc-dong-bo', query: 'Dell' },
          { label: 'Mini PC ASUS NUC 15 PRO / ExpertCenter', catId: 'pc-dong-bo', query: 'ASUS' },
        ],
      },
    ],
  },
  {
    id: 'pc-van-phong',
    name: 'PC Văn Phòng - Làm Việc',
    iconKey: 'briefcase',
    megaMenu: [
      {
        title: 'PC Văn Phòng Lắp Ráp Đồng Bộ',
        links: [
          { label: 'PC Văn Phòng EVO Office Core i5 / i3', catId: 'pc-van-phong', query: 'Intel' },
          { label: 'PC Văn Phòng EVO Office AMD Ryzen', catId: 'pc-van-phong', query: 'Ryzen' },
          { label: 'Mini PC Asus NUC Tiết Kiệm Không Gian', catId: 'pc-van-phong', query: 'Asus' },
          { label: 'Tất cả PC Văn Phòng', catId: 'pc-van-phong' },
        ],
      },
    ],
  },
  {
    id: 'pc-ai',
    name: 'PC AI Local - Trí Tuệ Nhân Tạo',
    iconKey: 'cpu',
    megaMenu: [
      {
        title: 'Workstation & Mini PC AI Chuyên Dụng',
        isNew: true,
        links: [
          { label: 'PC AI GIGABYTE AORUS PRIME / TOP 100', catId: 'pc-ai', query: 'GIGABYTE', isNew: true },
          { label: 'PC AI MSI EdgeXpert GB10 (128GB RAM)', catId: 'pc-ai', query: 'MSI', isNew: true },
          { label: 'Mini PC AI Asus Ascent GX10', catId: 'pc-ai', query: 'Asus', isNew: true },
          { label: 'Tất cả PC AI Local', catId: 'pc-ai' },
        ],
      },
    ],
  },
  {
    id: 'pc-gaming',
    name: 'PC Gaming - Đồ Họa & Render',
    iconKey: 'monitor-play',
    megaMenu: [
      {
        title: 'PC Gaming & Đồ Họa RTX Series',
        links: [
          { label: 'PC Gaming RTX 5060 / 5060 Ti', catId: 'pc-gaming', query: '5060', isNew: true },
          { label: 'PC Gaming RTX 5050 / RTX 3060', catId: 'pc-gaming', query: 'RTX' },
          { label: 'Tất cả PC Gaming - Đồ Họa', catId: 'pc-gaming' },
        ],
      },
    ],
  },

  // ===================== NHÓM 3: MÀN HÌNH, LINH KIỆN, HẠ TẦNG & PHẦN MỀM =====================
  {
    id: 'man-hinh',
    name: 'Màn Hình Máy Tính',
    iconKey: 'monitor',
    megaMenu: [
      {
        title: 'Màn Hình Văn Phòng & Đồ Họa 4K',
        links: [
          { label: 'Màn hình Samsung ViewFinity 4K / G3', catId: 'man-hinh', query: 'SAMSUNG' },
          { label: 'Màn hình Dell UltraSharp U2424H', catId: 'man-hinh', query: 'Dell' },
          { label: 'Màn hình Lenovo / MSI PRO Văn Phòng', catId: 'man-hinh', query: 'MSI' },
          { label: 'Màn hình Gaming AOC 2K 260Hz', catId: 'man-hinh', query: 'AOC', isNew: true },
        ],
      },
    ],
  },
  {
    id: 'linh-kien',
    name: 'Linh Kiện Máy Tính (CPU, VGA, RAM)',
    iconKey: 'circuit',
    megaMenu: [
      {
        title: 'Linh Kiện Chính Hãng Build PC',
        links: [
          { label: 'CPU Intel Core Ultra / AMD Ryzen', catId: 'linh-kien', query: 'CPU' },
          { label: 'VGA NVIDIA RTX 5090 / Radeon RX', catId: 'linh-kien', query: 'VGA', isNew: true },
          { label: 'RAM DDR5 Kingston Fury', catId: 'linh-kien', query: 'RAM' },
          { label: 'Ổ cứng SSD NVMe & Nguồn PSU', catId: 'linh-kien', query: 'SSD' },
        ],
      },
    ],
  },
  {
    id: 'gaming-gear',
    name: 'Bàn Phím, Chuột - Gaming Gear',
    iconKey: 'keyboard',
    megaMenu: [
      {
        title: 'Phụ Kiện & Thiết Bị Ngoại Vi',
        links: [
          { label: 'Bàn phím cơ ASUS ROG / TUF / ATK', catId: 'gaming-gear', query: 'Bàn phím' },
          { label: 'Chuột không dây ASUS ROG', catId: 'gaming-gear', query: 'Chuột' },
          { label: 'Tai nghe HyperX & Tay cầm FLYDIGI', catId: 'gaming-gear', query: 'Tai nghe' },
        ],
      },
    ],
  },
  {
    id: 'luu-tru',
    name: 'Thiết Bị Lưu Trữ, NAS, USB',
    iconKey: 'hard-drive',
    megaMenu: [
      {
        title: 'Lưu Trữ Doanh Nghiệp & Cá Nhân',
        links: [
          { label: 'Thiết bị lưu trữ NAS Synology DS1525+ / DS223', catId: 'luu-tru', query: 'Synology', isNew: true },
          { label: 'Ổ cứng di động WD Elements / My Book', catId: 'luu-tru', query: 'WD' },
          { label: 'USB & Thẻ nhớ Kingston Chính Hãng', catId: 'luu-tru', query: 'Kingston' },
        ],
      },
    ],
  },
  {
    id: 'cooling',
    name: 'Cooling, Tản Nhiệt PC',
    iconKey: 'fan',
    megaMenu: [
      {
        title: 'Hệ Thống Tản Nhiệt Máy Tính',
        links: [
          { label: 'Tản nhiệt nước AIO Cooler Master / ID-COOLING', catId: 'cooling', query: 'nước' },
          { label: 'Tản nhiệt khí MSI / KENOO & Fan Case', catId: 'cooling', query: 'khí' },
          { label: 'Kem tản nhiệt Thermal Grizzly', catId: 'cooling', query: 'Kem' },
        ],
      },
    ],
  },
  {
    id: 'mang-camera',
    name: 'Thiết Bị Mạng, WiFi & Camera',
    iconKey: 'wifi',
    megaMenu: [
      {
        title: 'Hạ Tầng Mạng & An Ninh Doanh Nghiệp',
        links: [
          { label: 'Bộ phát WiFi 6 & Card mạng ASUS / TP-Link', catId: 'mang-camera', query: 'WiFi' },
          { label: 'Switch chia mạng Dell Networking X1008', catId: 'mang-camera', query: 'Switch' },
          { label: 'Camera giám sát WiFi IMOU 5MP 360°', catId: 'mang-camera', query: 'Camera' },
        ],
      },
    ],
  },
  {
    id: 'phan-mem',
    name: 'Phần Mềm Bản Quyền',
    iconKey: 'grid',
    megaMenu: [
      {
        title: 'Phần Mềm Bản Quyền Doanh Nghiệp',
        isNew: true,
        links: [
          { label: 'Microsoft Office Home & Business 2024 FPP', catId: 'phan-mem', query: 'Office', isNew: true },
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
    subLinks: ['HP', 'Fujifilm', 'Fuji Xerox'],
  },
  {
    id: 'may-in',
    title: 'MÁY IN VĂN PHÒNG',
    categoryId: 'may-in',
    subLinks: ['HP', 'Canon', 'Brother', 'Olivetti'],
  },
  {
    id: 'thiet-bi-van-phong-chuyen-dung',
    title: 'MÁY HỦY · MÁY SCAN · ĐẾM TIỀN · VẬT TƯ & DỊCH VỤ',
    categoryId: 'thiet-bi-van-phong-khac',
    subLinks: ['Máy Hủy', 'Máy Scan', 'Máy Đếm Tiền & UPS', 'Vật Tư', 'Cho Thuê', 'Bảo Trì'],
  },
  {
    id: 'laptop',
    title: 'LAPTOP DOANH NGHIỆP & VĂN PHÒNG',
    categoryId: 'laptop-van-phong',
    subLinks: ['HP', 'Dell', 'ASUS', 'Lenovo', 'MSI', 'Acer', 'Laptop Gaming'],
  },
  {
    id: 'pc-dong-bo',
    title: 'PC ĐỒNG BỘ - MÁY CHỦ - MÁY TRẠM',
    categoryId: 'pc-dong-bo',
    subLinks: ['HP', 'Dell', 'ASUS'],
  },
  {
    id: 'pc-van-phong',
    title: 'PC VĂN PHÒNG - LÀM VIỆC',
    categoryId: 'pc-van-phong',
    subLinks: ['Intel', 'Ryzen', 'Asus'],
  },
  {
    id: 'pc-ai',
    title: 'PC AI LOCAL - TRÍ TUỆ NHÂN TẠO',
    categoryId: 'pc-ai',
    subLinks: [],
  },
  {
    id: 'pc-gaming',
    title: 'PC GAMING - ĐỒ HỌA',
    categoryId: 'pc-gaming',
    subLinks: [],
  },
  {
    id: 'man-hinh',
    title: 'MÀN HÌNH MÁY TÍNH',
    categoryId: 'man-hinh',
    subLinks: ['SAMSUNG', 'Dell', 'AOC', 'Lenovo', 'MSI'],
  },
  {
    id: 'linh-kien',
    title: 'LINH KIỆN MÁY TÍNH',
    categoryId: 'linh-kien',
    subLinks: ['CPU', 'VGA', 'RAM', 'SSD'],
  },
  {
    id: 'apple',
    title: 'APPLE CHÍNH HÃNG',
    categoryId: 'apple',
    subLinks: [],
  },
  {
    id: 'gaming-gear',
    title: 'BÀN PHÍM, CHUỘT - GAMING GEAR',
    categoryId: 'gaming-gear',
    subLinks: [],
  },
  {
    id: 'luu-tru',
    title: 'THIẾT BỊ LƯU TRỮ, NAS, USB',
    categoryId: 'luu-tru',
    subLinks: ['Synology', 'WD', 'Kingston'],
  },
  {
    id: 'cooling',
    title: 'COOLING, TẢN NHIỆT',
    categoryId: 'cooling',
    subLinks: [],
  },
  {
    id: 'mang-camera',
    title: 'THIẾT BỊ MẠNG, WIFI & CAMERA',
    categoryId: 'mang-camera',
    subLinks: ['ASUS', 'Dell', 'TP-Link', 'IMOU'],
  },
];

export const POPULAR_SEARCH_TAGS = [
  'Máy Photocopy HP',
  'HP Laser 108w',
  'Máy hủy HP W23120CC',
  'FujiFilm Apeos 5570',
  'Fuji Xerox S2520',
  'Dell Latitude 7450',
  'HP EliteBook 640 G11',
  'HP ProBook 440 G11',
  'HP LaserJet Pro 4003dn',
  'Canon LBP 2900',
  'Olivetti PR2 Plus',
  'Máy scan Epson DS-530II',
  'Máy đếm tiền ngân hàng',
  'Cho thuê máy photocopy',
  'Bảo trì toàn phần',
  'NAS Synology',
  'Microsoft Office 2024',
];

export const BESTSELLER_TABS: { id: string; label: string }[] = [
  { id: 'may-in-canon', label: 'Máy Photocopy & Máy In' },
  { id: 'laptop-gaming', label: 'Laptop Doanh Nghiệp & Gaming' },
  { id: 'pc-gaming', label: 'PC Gaming & Văn Phòng' },
  { id: 'man-hinh', label: 'Màn Hình & Linh Kiện' },
  { id: 'gaming-gear', label: 'Bàn Phím, Chuột & Phụ Kiện' },
];
