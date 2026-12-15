import { CategoryBlockConfig, CategoryItem } from '../types';

export const CATEGORIES: CategoryItem[] = [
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
          { label: 'Máy in HP LaserJet M211dw (Duplex WiFi)', catId: 'may-in', query: 'M211dw' },
          { label: 'Máy in đa năng HP MFP M236dw', catId: 'may-in', query: 'M236dw' },
          { label: 'Máy in HP LaserJet Pro 4003dn (40 ppm)', catId: 'may-in', query: '4003dn' },
          { label: 'Máy in HP Laser 42625dn (Khổ A3-A4)', catId: 'may-in', query: '42625' },
        ],
      },
      {
        title: 'Máy In Canon · Brother · Olivetti',
        links: [
          { label: 'Canon LBP 2900 / LBP6030 / LBP121DN II', catId: 'may-in', query: 'Canon' },
          { label: 'Brother HL-L2321D / HL-L2366DW / HL-B2180DW', catId: 'may-in', query: 'Brother' },
          { label: 'Brother đa năng DCP-B7640DW', catId: 'may-in', query: 'DCP-B7640DW' },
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
          { label: 'Máy Scan Canon Lide 300 / Lide 400 / DR-S150', catId: 'may-scan', query: 'Canon', isNew: true },
          { label: 'Máy Scan Epson V39II / DS-C330 / ES-C320W / DS-530II', catId: 'may-scan', query: 'Epson' },
          { label: 'Máy Scan Brother ADS-1800W WiFi', catId: 'may-scan', query: 'Brother' },
          { label: 'Tất cả Máy Quét - Máy Scan', catId: 'may-scan' },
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
          { label: 'UPS Online (Santak C3K-LCD)', catId: 'bo-luu-dien', query: 'Online', isNew: true },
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
          { label: 'Điện thoại cao cấp Panasonic KX-TS880', catId: 'thiet-bi-vien-thong', query: 'TS880' },
          { label: 'Tất cả Thiết Bị Viễn Thông', catId: 'thiet-bi-vien-thong' },
        ],
      },
    ],
  },
  {
    id: 'may-dem-tien',
    name: 'Máy Đếm Tiền - Ngân Hàng',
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
    ],
  },
  {
    id: 'laptop-van-phong',
    name: 'Laptop Doanh Nghiệp (HP · Dell)',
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
    ],
  },
  {
    id: 'pc-dong-bo',
    name: 'PC Đồng Bộ · Cho Thuê & Bảo Trì',
    iconKey: 'server',
    megaMenu: [
      {
        title: 'Giải Pháp Hạ Tầng & Dịch Vụ Tận Tâm',
        isNew: true,
        links: [
          { label: 'Hệ thống PC & Server Đồng bộ Dell / HP', catId: 'pc-dong-bo', query: 'Đồng bộ', isNew: true },
          { label: 'Cho thuê Máy Photocopy trọn gói 64 tỉnh', catId: 'cho-thue', isNew: true },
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
    title: 'MÁY IN VĂN PHÒNG',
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
    title: 'LAPTOP DOANH NGHIỆP (HP · DELL)',
    categoryId: 'laptop-van-phong',
    subLinks: ['HP', 'Dell', 'AI'],
  },
  {
    id: 'cho-thue',
    title: 'DỊCH VỤ CHO THUÊ · BẢO TRÌ · MÁY ĐẾM TIỀN & PC ĐỒNG BỘ',
    categoryId: 'cho-thue',
    subLinks: ['Cho Thuê', 'Bảo Trì'],
  },
];

export const POPULAR_SEARCH_TAGS = [
  'Máy Photocopy HP',
  'Máy Photocopy Canon',
  'FujiFilm Apeos 5570',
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
  { id: 'laptop-gaming', label: 'Laptop Doanh Nghiệp HP · Dell' },
  { id: 'may-huy', label: 'Máy Hủy & Máy Scan' },
  { id: 'ups', label: 'UPS & Máy Chấm Công' },
];
