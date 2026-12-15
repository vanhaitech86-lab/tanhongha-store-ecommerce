import { CategoryBlockConfig, CategoryItem } from '../types';

export const CATEGORIES: CategoryItem[] = [
  // ===================== NHÓM 1: THIẾT BỊ VĂN PHÒNG CHUYÊN SÂU =====================
  {
    id: 'thiet-bi-van-phong',
    name: 'Thiết Bị Văn Phòng (Tổng Hợp)',
    iconKey: 'printer',
    megaMenu: [
      {
        title: 'Máy in theo nhu cầu',
        links: [
          { label: 'Máy in laser đen trắng', catId: 'may-in', query: 'laser' },
          { label: 'Máy in phun màu A3 / A4', catId: 'may-in', query: 'phun màu' },
          { label: 'Máy in đa năng (In · Scan · Copy)', catId: 'may-in', query: 'đa năng' },
          { label: 'Máy in đảo mặt tự động (Duplex)', catId: 'may-in', query: 'đảo mặt' },
          { label: 'Máy in WiFi không dây', catId: 'may-in', query: 'WiFi' },
          { label: 'Máy in kim / in sổ Olivetti', catId: 'may-in', query: 'Olivetti' },
          { label: 'Máy in doanh nghiệp, văn phòng', catId: 'may-in' },
        ],
      },
      {
        title: 'Máy in theo hãng',
        links: [
          { label: 'Máy in HP Chính Hãng', catId: 'may-in', query: 'HP' },
          { label: 'Máy in Canon Chính Hãng', catId: 'may-in', query: 'Canon' },
          { label: 'Máy in Brother Chính Hãng', catId: 'may-in', query: 'Brother' },
          { label: 'Máy in kim Olivetti Italia', catId: 'may-in', query: 'Olivetti' },
          { label: 'Tất cả Máy In Văn Phòng', catId: 'may-in' },
        ],
      },
      {
        title: 'Máy quét - Máy scan',
        isNew: true,
        links: [
          { label: 'Máy Scan 2 mặt tự động', catId: 'may-scan', query: '2 mặt', isNew: true },
          { label: 'Máy Scan Canon Lide / DR', catId: 'may-scan', query: 'Canon' },
          { label: 'Máy Scan Epson Chính Hãng', catId: 'may-scan', query: 'Epson' },
          { label: 'Máy Scan HP / Plustek / Fujitsu', catId: 'may-scan' },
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
          { label: 'Bộ lưu điện Online (Santak C1K / C3K)', catId: 'bo-luu-dien', query: 'Online', isNew: true },
          { label: 'Bộ lưu điện Offline (Santak TG)', catId: 'bo-luu-dien', query: 'Offline' },
          { label: 'Bộ lưu điện Line Interactive (APC / Prolink)', catId: 'bo-luu-dien', query: 'Line Interactive' },
          { label: 'Tất cả Bộ Lưu Điện UPS', catId: 'bo-luu-dien' },
        ],
      },
      {
        title: 'Máy chấm công & Viễn thông',
        isNew: true,
        links: [
          { label: 'Máy chấm công Vân tay & Thẻ từ', catId: 'may-cham-cong', query: 'Vân tay', isNew: true },
          { label: 'Máy chấm công Nhận diện khuôn mặt', catId: 'may-cham-cong', query: 'Khuôn mặt', isNew: true },
          { label: 'Máy chấm công WiFi ZKTeco / Ronald Jack', catId: 'may-cham-cong', query: 'Không dây' },
          { label: 'Điện thoại cố định Panasonic', catId: 'thiet-bi-vien-thong' },
          { label: 'Máy đếm tiền & Kiểm giả Ngân hàng', catId: 'may-dem-tien' },
        ],
      },
    ],
  },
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
        title: 'Máy Photocopy Canon iR',
        isNew: true,
        links: [
          { label: 'Canon IR2224N + Mực + Chân kê', catId: 'may-photocopy', query: 'IR2224N', isNew: true },
          { label: 'Canon IR 2425 (A3/A4 · WiFi · ADF)', catId: 'may-photocopy', query: '2425' },
          { label: 'Canon IR 2925i Doanh Nghiệp', catId: 'may-photocopy', query: '2925' },
          { label: 'Canon IR C3226i Photocopy Màu A3', catId: 'may-photocopy', query: 'C3226i', isNew: true },
        ],
      },
      {
        title: 'FujiFilm · Fuji Xerox · Cho Thuê',
        links: [
          { label: 'FujiFilm Apeos 5570 (55 trang/phút)', catId: 'may-photocopy', query: '5570', isNew: true },
          { label: 'Fuji Xerox DocuCentre S2520 CPS', catId: 'may-photocopy', query: 'S2520' },
          { label: 'Mực & Khay giấy Máy Photocopy', catId: 'vat-tu-may-photo' },
          { label: 'Cho thuê Máy Photocopy trọn gói', catId: 'cho-thue', isNew: true },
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
          { label: 'Máy in HP LaserJet M211dw / M211d', catId: 'may-in', query: 'M211' },
          { label: 'Máy in đa năng HP MFP M236dw', catId: 'may-in', query: 'M236dw' },
          { label: 'Máy in HP LaserJet Pro 4003dn (40 ppm)', catId: 'may-in', query: '4003dn' },
          { label: 'Máy in HP Laser 42625dn (Khổ A3-A4)', catId: 'may-in', query: '42625' },
        ],
      },
      {
        title: 'Máy In Canon · Brother · Olivetti',
        links: [
          { label: 'Canon LBP 2900 / LBP6030 / LBP121DN II', catId: 'may-in', query: 'Canon' },
          { label: 'Canon PIXMA iX6770 (In phun màu A3)', catId: 'may-in', query: 'iX6770' },
          { label: 'Brother HL-L2321D / HL-L2366DW / HL-B2180DW', catId: 'may-in', query: 'Brother' },
          { label: 'Brother đa năng DCP-B7640DW / MFC-L2701D', catId: 'may-in', query: 'Brother' },
          { label: 'Máy in sổ chuyên dụng Olivetti PR2 Plus', catId: 'may-in', query: 'Olivetti', isNew: true },
        ],
      },
      {
        title: 'Máy In Theo Nhu Cầu',
        links: [
          { label: 'Tất cả Máy In Văn Phòng', catId: 'may-in' },
          { label: 'Máy in kết nối WiFi không dây', catId: 'may-in', query: 'WiFi' },
          { label: 'Máy in đảo mặt tự động (Duplex)', catId: 'may-in', query: 'đảo mặt' },
          { label: 'Máy in đa năng In - Scan - Copy', catId: 'may-in', query: 'đa năng' },
        ],
      },
    ],
  },
  {
    id: 'may-scan',
    name: 'Máy Quét - Máy Scan',
    iconKey: 'scan',
    megaMenu: [
      {
        title: 'Máy Scan Chính Hãng',
        isNew: true,
        links: [
          { label: 'Máy Scan Canon Lide 300 / Lide 400', catId: 'may-scan', query: 'Canon', isNew: true },
          { label: 'Máy Scan Epson DS-530II / V39II', catId: 'may-scan', query: 'Epson' },
          { label: 'Máy Scan HP / Plustek / Fujitsu', catId: 'may-scan' },
          { label: 'Tất cả Máy Quét - Máy Scan', catId: 'may-scan' },
        ],
      },
      {
        title: 'Theo Nhu Cầu Số Hóa',
        links: [
          { label: 'Máy Scan 2 mặt tự động ADF', catId: 'may-scan', query: '2 mặt' },
          { label: 'Máy Scan tài liệu A4 / A5 để bàn', catId: 'may-scan', query: 'A4' },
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
        title: 'Máy Hủy Tài Liệu Theo Hãng',
        isNew: true,
        links: [
          { label: 'Máy hủy HP W23120CC (110 tờ · P-4)', catId: 'may-huy', query: 'W23120CC', isNew: true },
          { label: 'Máy hủy HP W2010MC / W1508CC', catId: 'may-huy', query: 'HP' },
          { label: 'Máy hủy Silicon PS-910LCD / PS-8900C / PS-620C', catId: 'may-huy', query: 'Silicon' },
          { label: 'Máy hủy Magitech DM-120C / EBA', catId: 'may-huy', query: 'Magitech' },
        ],
      },
      {
        title: 'Phân Loại Kiểu Hủy',
        links: [
          { label: 'Máy hủy tài liệu kiểu Vụn bảo mật', catId: 'may-huy', query: 'vụn' },
          { label: 'Máy hủy tài liệu kiểu Sợi', catId: 'may-huy', query: 'sợi' },
          { label: 'Tất cả Máy Hủy Tài Liệu', catId: 'may-huy' },
        ],
      },
    ],
  },
  {
    id: 'vat-tu-may-photo',
    name: 'Mực In & Phụ Kiện Chính Hãng',
    iconKey: 'package',
    megaMenu: [
      {
        title: 'Mực In Chính Hãng Theo Hãng',
        isNew: true,
        links: [
          { label: 'Mực in phun HP GT52 (Yellow / Magenta / Cyan)', catId: 'vat-tu-may-photo', query: 'HP' },
          { label: 'Mực in laser Brother TNB027', catId: 'vat-tu-may-photo', query: 'Brother' },
          { label: 'Mực in phun Epson 003 / 057', catId: 'vat-tu-may-photo', query: 'Epson' },
          { label: 'Mực đổ laser XP Pro & Giấy in Double A A4', catId: 'vat-tu-may-photo', query: 'Giấy' },
        ],
      },
      {
        title: 'Mực & Linh Kiện Máy Photocopy',
        links: [
          { label: 'Mực máy photo Canon NPG-51', catId: 'vat-tu-may-photo', query: 'Canon' },
          { label: 'Mực máy photo Fuji Xerox CT202384 / CT202507 / CT202508', catId: 'vat-tu-may-photo', query: 'Fuji Xerox' },
          { label: 'Two Tray Module FujiXerox S2520 (EC102050)', catId: 'vat-tu-may-photo', query: 'EC102050', isNew: true },
          { label: 'Tất cả Mực In & Phụ Kiện', catId: 'vat-tu-may-photo' },
        ],
      },
    ],
  },
  {
    id: 'bo-luu-dien',
    name: 'Bộ Lưu Điện UPS',
    iconKey: 'battery',
    megaMenu: [
      {
        title: 'Bộ Lưu Điện Theo Công Nghệ',
        isNew: true,
        links: [
          { label: 'UPS Online (Santak C1K-LCD / C3K-LCD)', catId: 'bo-luu-dien', query: 'Online', isNew: true },
          { label: 'UPS Line Interactive (APC / Prolink / Blazer)', catId: 'bo-luu-dien', query: 'Line Interactive' },
          { label: 'UPS Offline (Santak TG750-PRO / TG1250-PRO)', catId: 'bo-luu-dien', query: 'Offline' },
        ],
      },
      {
        title: 'Bộ Lưu Điện Theo Hãng',
        links: [
          { label: 'Bộ lưu điện Santak Chính Hãng', catId: 'bo-luu-dien', query: 'Santak' },
          { label: 'Bộ lưu điện APC (Schneider Electric)', catId: 'bo-luu-dien', query: 'APC' },
          { label: 'Bộ lưu điện Prolink', catId: 'bo-luu-dien', query: 'Prolink' },
          { label: 'Tất cả Bộ Lưu Điện UPS', catId: 'bo-luu-dien' },
        ],
      },
    ],
  },
  {
    id: 'may-cham-cong',
    name: 'Máy Chấm Công',
    iconKey: 'fingerprint',
    megaMenu: [
      {
        title: 'Máy Chấm Công Theo Tính Năng',
        isNew: true,
        links: [
          { label: 'Nhận diện Khuôn mặt + Vân tay + Thẻ', catId: 'may-cham-cong', query: 'Khuôn mặt', isNew: true },
          { label: 'Chấm công Vân tay & Thẻ từ', catId: 'may-cham-cong', query: 'Vân tay' },
          { label: 'Máy chấm công WiFi không dây', catId: 'may-cham-cong', query: 'Không dây' },
        ],
      },
      {
        title: 'Thương Hiệu Hàng Đầu',
        links: [
          { label: 'Máy chấm công ZKTeco (LX35, MB160, MB40-VL, UA890)', catId: 'may-cham-cong', query: 'ZKTeco' },
          { label: 'Máy chấm công Ronald Jack (MB23VL-W, X8000PRO, 9300Pro)', catId: 'may-cham-cong', query: 'Ronald Jack' },
          { label: 'Tất cả Máy Chấm Công', catId: 'may-cham-cong' },
        ],
      },
    ],
  },
  {
    id: 'thiet-bi-vien-thong',
    name: 'Thiết Bị Viễn Thông',
    iconKey: 'phone-call',
    megaMenu: [
      {
        title: 'Điện Thoại Bàn & Tổng Đài Văn Phòng',
        links: [
          { label: 'Điện thoại cố định Panasonic KX-TS500', catId: 'thiet-bi-vien-thong', query: 'KXTS500' },
          { label: 'Điện thoại có màn hình LCD Panasonic KX-TSC11', catId: 'thiet-bi-vien-thong', query: 'KXTSC11' },
          { label: 'Điện thoại cao cấp Panasonic KX-TS880 / TS580', catId: 'thiet-bi-vien-thong', query: 'TS880' },
          { label: 'Tất cả Thiết Bị Viễn Thông', catId: 'thiet-bi-vien-thong' },
        ],
      },
    ],
  },
  {
    id: 'cho-thue',
    name: 'Cho Thuê, Bảo Trì & Đếm Tiền',
    iconKey: 'refresh',
    megaMenu: [
      {
        title: 'Dịch Vụ Tận Tâm Tân Hồng Hà',
        isNew: true,
        links: [
          { label: 'Cho thuê Máy Photocopy trọn gói 64 tỉnh', catId: 'cho-thue', isNew: true },
          { label: 'Bảo trì toàn phần & Bảo hành ủy quyền (50+ kỹ sư)', catId: 'dich-vu', isNew: true },
          { label: 'Máy đếm tiền & Kiểm giả Ngân hàng (G&D / Uchida)', catId: 'may-dem-tien' },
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
        title: 'MacBook Air · Pro · Neo & iPhone',
        links: [
          { label: 'MacBook Air 13" M5 Chính Hãng', catId: 'apple', query: 'Air', isNew: true },
          { label: 'MacBook Pro 14" M5', catId: 'apple', query: 'Pro', isNew: true },
          { label: 'MacBook Neo 13" A18 Pro', catId: 'apple', query: 'Neo' },
          { label: 'iPhone 17e Chính Hãng VN/A', catId: 'apple', query: 'iPhone', isNew: true },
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
    title: 'MÁY PHOTOCOPY & PHỤ KIỆN',
    categoryId: 'may-photocopy',
    subLinks: ['HP', 'Canon', 'Fujifilm', 'Fuji Xerox'],
  },
  {
    id: 'may-in',
    title: 'MÁY IN VĂN PHÒNG',
    categoryId: 'may-in',
    subLinks: ['HP', 'Canon', 'Brother', 'Olivetti'],
  },
  {
    id: 'may-scan',
    title: 'MÁY QUÉT - MÁY SCAN',
    categoryId: 'may-scan',
    subLinks: ['Canon', 'Epson', 'HP'],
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
  'Máy Photocopy Canon',
  'HP Laser 108w',
  'Brother HL-L2321D',
  'Máy hủy HP W23120CC',
  'Máy hủy Silicon',
  'Máy Scan Canon Lide 300',
  'Bộ lưu điện Santak',
  'Bộ lưu điện APC',
  'Máy chấm công ZKTeco',
  'Ronald Jack',
  'Điện thoại Panasonic',
  'Mực in HP GT52',
  'Mực Fuji Xerox',
  'Dell Latitude 7450',
  'HP EliteBook 640 G11',
  'Cho thuê máy photocopy',
];

export const BESTSELLER_TABS: { id: string; label: string }[] = [
  { id: 'may-in-canon', label: 'Máy Photocopy & Máy In' },
  { id: 'laptop-gaming', label: 'Laptop Doanh Nghiệp & Gaming' },
  { id: 'pc-gaming', label: 'PC Gaming & Văn Phòng' },
  { id: 'man-hinh', label: 'Màn Hình & Linh Kiện' },
  { id: 'gaming-gear', label: 'Bàn Phím, Chuột & Phụ Kiện' },
];
