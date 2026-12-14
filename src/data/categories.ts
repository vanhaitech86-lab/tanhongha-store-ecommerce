import { CategoryBlockConfig, CategoryItem } from '../types';

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'laptop-gaming',
    name: 'Laptop Gaming - Đồ Họa',
    iconKey: 'gamepad',
    megaMenu: [
      {
        title: 'Laptop Gaming',
        links: [
          { label: 'Laptop Gaming Acer', query: 'Acer' },
          { label: 'Laptop Gaming ASUS', query: 'ASUS' },
          { label: 'Laptop Gaming Gigabyte', query: 'Gigabyte' },
          { label: 'Laptop Gaming Lenovo', query: 'Lenovo' },
          { label: 'Laptop Gaming MSI', query: 'MSI' },
          { label: 'Laptop Gaming HP', query: 'HP' },
          { label: 'Laptop Gaming Dell', query: 'Dell' },
          { label: 'Laptop Gaming Thunderobot', query: 'Thunderobot' },
        ],
      },
      {
        title: 'Laptop Đồ Họa',
        links: [
          { label: 'Laptop Đồ Họa Acer', query: 'Acer' },
          { label: 'Laptop Đồ Họa ASUS', query: 'ASUS' },
          { label: 'Laptop Đồ Họa Dell', query: 'Dell' },
          { label: 'Laptop Đồ Họa HP', query: 'HP' },
          { label: 'Laptop Đồ Họa Lenovo', query: 'Lenovo' },
          { label: 'Laptop Đồ Họa MSI', query: 'MSI' },
        ],
      },
      {
        title: 'Laptop Gaming Theo Cấu Hình',
        links: [
          { label: 'CPU Intel Core Ultra / Ryzen AI' },
          { label: 'VGA RTX 5000 / RTX 4000 / RTX 3000' },
          { label: 'RAM 16GB - 32GB - 64GB' },
          { label: 'Kích thước 14" / 15.6" / 16" / 18"' },
          { label: 'Độ phân giải FHD+ / 2K / 3K OLED' },
          { label: 'Tần số quét 144Hz / 165Hz / 240Hz' },
          { label: 'Dung lượng SSD 512GB / 1TB / 2TB' },
          { label: 'Hệ điều hành Windows 11 Bản Quyền' },
        ],
      },
      {
        title: 'Laptop Gaming Theo Giá',
        links: [
          { label: 'Dưới 20 Triệu' },
          { label: 'Từ 20 - 30 Triệu' },
          { label: 'Từ 30 - 45 Triệu' },
          { label: 'Từ 45 - 70 Triệu' },
          { label: 'Trên 70 Triệu' },
        ],
      },
      {
        title: 'Laptop Gaming AI',
        isNew: true,
        links: [
          { label: 'ASUS ROG / TUF AI Gaming', isNew: true },
          { label: 'MSI Prestige / Raider AI+', isNew: true },
          { label: 'Lenovo Legion / LOQ AI' },
        ],
      },
    ],
  },
  {
    id: 'laptop-van-phong',
    name: 'Laptop - Máy Tính Xách Tay',
    iconKey: 'laptop',
    megaMenu: [
      {
        title: 'Laptop Theo Hãng',
        links: [
          { label: 'Laptop ASUS', query: 'ASUS' },
          { label: 'Laptop Lenovo', query: 'Lenovo' },
          { label: 'Laptop HP', query: 'HP' },
          { label: 'Laptop Dell', query: 'Dell' },
          { label: 'Laptop Acer', query: 'Acer' },
          { label: 'Laptop MSI', query: 'MSI' },
          { label: 'Laptop Gigabyte', query: 'Gigabyte' },
          { label: 'Laptop LG Gram AI 2026', isNew: true },
        ],
      },
      {
        title: 'Laptop Theo Nhu Cầu',
        links: [
          { label: 'Laptop Doanh Nghiệp' },
          { label: 'Laptop Theo Ngành Nghề' },
          { label: 'Laptop Cảm Ứng' },
          { label: 'Laptop Nhỏ Gọn' },
          { label: 'Laptop Cao Cấp' },
          { label: 'Laptop Workstation' },
          { label: 'Laptop Pin Trâu' },
          { label: 'Laptop Học Tập - Sinh Viên' },
        ],
      },
      {
        title: 'Laptop Theo Giá',
        links: [
          { label: 'Dưới 10 Triệu' },
          { label: '10 - 15 Triệu' },
          { label: '15 - 20 Triệu' },
          { label: '20 - 25 Triệu' },
          { label: '25 - 30 Triệu' },
          { label: '30 - 35 Triệu' },
          { label: '35 - 40 Triệu' },
          { label: '40 - 45 Triệu' },
        ],
      },
      {
        title: 'Laptop Theo Cấu Hình',
        links: [
          { label: 'CPU' },
          { label: 'VGA' },
          { label: 'RAM' },
          { label: 'Kích thước màn hình' },
          { label: 'Độ phân giải màn hình' },
          { label: 'Tần số quét' },
          { label: 'Dung lượng SSD' },
          { label: 'Hệ điều hành' },
        ],
      },
      {
        title: 'Laptop AI',
        isNew: true,
        links: [
          { label: 'Laptop ASUS AI', isNew: true },
          { label: 'Laptop Lenovo AI', isNew: true },
          { label: 'Laptop Acer AI' },
          { label: 'Laptop MSI AI' },
          { label: 'Laptop HP AI' },
          { label: 'Laptop Dell AI' },
        ],
      },
    ],
  },
  {
    id: 'phu-kien',
    name: 'Phụ Kiện Laptop, PC, Khác',
    iconKey: 'cable',
    megaMenu: [
      {
        title: 'Balo - Túi Chống Sốc',
        links: [
          { label: 'Balo Laptop 14" - 16"' },
          { label: 'Balo Gaming ROG / TUF' },
          { label: 'Túi Chống Sốc Cao Cấp' },
        ],
      },
      {
        title: 'Cáp - Hub - Chuyển Đổi',
        links: [
          { label: 'Hub Type-C Đa Năng' },
          { label: 'Cáp HDMI / DisplayPort 2.1' },
          { label: 'Đế Tản Nhiệt & Giá Đỡ Laptop' },
          { label: 'Sạc Laptop Chính Hãng' },
        ],
      },
      {
        title: 'Phụ Kiện Văn Phòng',
        links: [
          { label: 'Ổ Cắm Chống Sét' },
          { label: 'Bộ Vệ Sinh Laptop / Màn Hình' },
          { label: 'Thảm Trải Bàn Deskmat' },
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
        title: 'PC AI Chuyên Dụng',
        isNew: true,
        links: [
          { label: 'PC AI GIGABYTE AORUS PRIME', isNew: true },
          { label: 'PC AI MSI EdgeXpert GB10', isNew: true },
          { label: 'Mini PC AI Asus Ascent GX10', isNew: true },
          { label: 'PC AI TOP 100 Z890 RTX 5090' },
        ],
      },
      {
        title: 'Cấu Hình Chạy LLM Local',
        links: [
          { label: 'Workstation 128GB Unified Memory' },
          { label: 'Dual GPU Training & Inference' },
          { label: 'Cáp Mạng QSFP112 400G AI Cluster' },
        ],
      },
      {
        title: 'Giải Pháp AI Doanh Nghiệp',
        links: [
          { label: 'Máy Chủ AI Rackmount' },
          { label: 'Tư Vấn Triển Khai OpenClaw / RAG' },
        ],
      },
    ],
  },
  {
    id: 'pc-gaming',
    name: 'PC Gaming',
    iconKey: 'monitor-play',
    megaMenu: [
      {
        title: 'PC Theo Nhu Cầu',
        links: [
          { label: 'PC Gaming Giá Rẻ' },
          { label: 'PC Gaming Tầm Trung' },
          { label: 'PC Gaming Cao Cấp' },
          { label: 'PC Gaming Windows 11' },
          { label: 'PC Gaming Intel' },
          { label: 'PC Gaming AMD' },
        ],
      },
      {
        title: 'PC Gaming Theo Giá',
        links: [
          { label: 'Dưới 10 triệu' },
          { label: '10 - 20 Triệu' },
          { label: '20 - 30 Triệu' },
          { label: '30 - 50 Triệu' },
          { label: '50 - 80 Triệu' },
          { label: '80 - 100 Triệu' },
          { label: 'Trên 100 Triệu' },
        ],
      },
      {
        title: 'PC Gaming Theo CPU',
        links: [
          { label: 'Intel Core i3 / Ryzen 3' },
          { label: 'Intel Core i5 / Ultra 5 / Ryzen 5' },
          { label: 'Intel Core i7 / Ultra 7 / Ryzen 7' },
          { label: 'Intel Core i9 / Ultra 9 / Ryzen 9' },
        ],
      },
      {
        title: 'PC Gaming Theo VGA',
        links: [
          { label: 'NVIDIA RTX 3000 Series' },
          { label: 'NVIDIA RTX 4000 Series' },
          { label: 'NVIDIA RTX 5000 Series', isNew: true },
          { label: 'AMD RX 7000 / 9000 Series' },
          { label: 'iGPU Graphics' },
        ],
      },
      {
        title: 'Combo & Theo Hãng',
        links: [
          { label: 'PC Gaming ASUS' },
          { label: 'PC Gaming MSI' },
          { label: 'PC Gaming GIGABYTE' },
          { label: 'Combo Khuyến Mại Build PC', isNew: true },
        ],
      },
    ],
  },
  {
    id: 'pc-do-hoa',
    name: 'PC Đồ Họa & Render',
    iconKey: 'layers',
    megaMenu: [
      {
        title: 'PC Thiết Kế 2D / 3D / Render',
        links: [
          { label: 'PC AutoCAD / Revit / 3Ds Max' },
          { label: 'PC Dựng Phim Premiere / DaVinci' },
          { label: 'PC Blender / Lumion / V-Ray' },
        ],
      },
      {
        title: 'Workstation Chuyên Nghiệp',
        links: [
          { label: 'Intel Core Ultra 9 / Xeon' },
          { label: 'AMD Ryzen 9 / Threadripper' },
          { label: 'NVIDIA RTX Pro / Quadro' },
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
        title: 'PC Văn Phòng Tân Hồng Hà',
        links: [
          { label: 'PC Văn Phòng EVO Office Core i3' },
          { label: 'PC Văn Phòng EVO Office Core i5' },
          { label: 'PC Văn Phòng AMD Ryzen 3 / Ryzen 5' },
          { label: 'PC Văn Phòng Kèm Windows 11 Bản Quyền' },
        ],
      },
      {
        title: 'Mini PC & Tiết Kiệm Không Gian',
        links: [
          { label: 'Asus NUC Pro / Tall Series', isNew: true },
          { label: 'HP Pro Mini / Dell Micro' },
          { label: 'Combo PC Văn Phòng + Màn Hình' },
        ],
      },
    ],
  },
  {
    id: 'pc-dong-bo',
    name: 'Máy Tính Đồng Bộ - Máy Chủ',
    iconKey: 'server',
    megaMenu: [
      {
        title: 'Máy Tính Đồng Bộ Hãng',
        links: [
          { label: 'PC Đồng Bộ Dell Tower / OptiPlex' },
          { label: 'PC Đồng Bộ HP Pro SFF / ProDesk' },
          { label: 'PC Đồng Bộ ASUS ExpertCenter' },
          { label: 'PC Đồng Bộ Lenovo ThinkCentre' },
        ],
      },
      {
        title: 'Máy Chủ - Workstation',
        links: [
          { label: 'Dell PowerEdge Server' },
          { label: 'HP ProLiant / Z-Workstation' },
          { label: 'Bộ Mini PC Asus NUC', isNew: true },
        ],
      },
    ],
  },
  {
    id: 'man-hinh',
    name: 'Màn Hình Máy Tính',
    iconKey: 'monitor',
    megaMenu: [
      {
        title: 'Màn Hình Theo Hãng',
        links: [
          { label: 'Màn Hình Asus', query: 'Asus' },
          { label: 'Màn Hình LG', query: 'LG' },
          { label: 'Màn Hình Dell', query: 'Dell' },
          { label: 'Màn Hình SAMSUNG', query: 'SAMSUNG' },
          { label: 'Màn Hình ViewSonic', query: 'ViewSonic' },
          { label: 'Màn Hình GIGABYTE', query: 'GIGABYTE' },
          { label: 'Màn Hình MSI', query: 'MSI' },
          { label: 'Màn Hình AOC / EDRA', query: 'AOC' },
        ],
      },
      {
        title: 'Màn Hình Theo Nhu Cầu',
        links: [
          { label: 'Màn Hình Gaming' },
          { label: 'Màn Hình Ultrawide' },
          { label: 'Màn Hình OLED', isNew: true },
          { label: 'Màn Hình Văn Phòng' },
          { label: 'Màn Hình Đồ Họa 4K' },
          { label: 'Màn Hình Thông Minh' },
          { label: 'Màn Hình Di Động' },
          { label: 'Màn Hình Cong' },
        ],
      },
      {
        title: 'Tần Số Quét & Độ Phân Giải',
        links: [
          { label: '60Hz - 120Hz Văn Phòng' },
          { label: '144Hz - 200Hz Gaming' },
          { label: '200Hz - 300Hz+ Esports', isNew: true },
          { label: 'Full HD (1920x1080)' },
          { label: '2K QHD (2560x1440)' },
          { label: '4K UHD (3840x2160)' },
        ],
      },
      {
        title: 'Phụ Kiện & Tấm Nền',
        links: [
          { label: 'Tấm nền IPS / VA / OLED' },
          { label: 'Giá Treo Màn Hình Humanmotion' },
          { label: 'Màn Hình Tương Tác Doanh Nghiệp' },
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
        title: 'Microsoft Bản Quyền',
        links: [
          { label: 'Windows 11 Home / Pro FPP & OEM' },
          { label: 'Microsoft Office Home & Business 2024', isNew: true },
          { label: 'Microsoft 365 Family / Business' },
        ],
      },
      {
        title: 'Phần Mềm Đồ Họa & Bảo Mật',
        links: [
          { label: 'AutoCAD / Autodesk Bản Quyền' },
          { label: 'Adobe Creative Cloud' },
          { label: 'Kaspersky / Bitdefender' },
        ],
      },
    ],
  },
  {
    id: 'linh-kien',
    name: 'Linh Kiện Máy Tính',
    iconKey: 'circuit',
    megaMenu: [
      {
        title: 'CPU - Bộ Vi Xử Lý',
        links: [
          { label: 'Nvidia RTX Spark' },
          { label: 'CPU INTEL Core Ultra / Core i' },
          { label: 'CPU AMD Ryzen 5000 / 7000 / 9000' },
          { label: 'CPU Giá Shock - Build PC', isNew: true },
        ],
      },
      {
        title: 'Mainboard - Bo Mạch Chủ',
        links: [
          { label: 'Mainboard cho CPU INTEL' },
          { label: 'Mainboard cho CPU AMD' },
          { label: 'ASUS / GIGABYTE / MSI / ASRock' },
        ],
      },
      {
        title: 'VGA - Card Màn Hình',
        links: [
          { label: 'VGA NVIDIA RTX 5090 / 5070 / 5060', isNew: true },
          { label: 'VGA AMD Radeon RX' },
          { label: 'VGA Chuyên AI', isNew: true },
          { label: 'VGA Giá Shock - Build PC', isNew: true },
        ],
      },
      {
        title: 'RAM & SSD',
        links: [
          { label: 'RAM DDR5 Kingston Fury / Corsair' },
          { label: 'RAM Giá Shock - Build PC', isNew: true },
          { label: 'SSD NVMe PCIe Gen 4.0 / Gen 5.0' },
          { label: 'SSD Giá Shock - Build PC', isNew: true },
        ],
      },
      {
        title: 'PSU - Case - Combo',
        links: [
          { label: 'Nguồn 80 Plus Bronze / Gold / Platinum' },
          { label: 'Vỏ Case Bể Cá / ATX / Mid-Tower' },
          { label: 'Combo Khuyến Mại Hot', isNew: true },
        ],
      },
    ],
  },
  {
    id: 'agent-computer',
    name: 'AGENT COMPUTER',
    iconKey: 'sparkles',
    megaMenu: [
      {
        title: 'Hệ Sinh Thái AI Powered by ASUS & HP',
        isNew: true,
        links: [
          { label: 'Copilot+ PC & AI Agent Workstation', isNew: true },
          { label: 'HP EliteBook Ultra & ProBook AI', isNew: true },
          { label: 'Giải Pháp CNTT Tân Hồng Hà' },
        ],
      },
    ],
  },
  {
    id: 'apple',
    name: 'Apple',
    iconKey: 'apple',
    megaMenu: [
      {
        title: 'MacBook Air & Neo',
        links: [
          { label: 'MacBook Air 13" / 15" (M5)', isNew: true },
          { label: 'MacBook Neo 13" A18 Pro', isNew: true },
        ],
      },
      {
        title: 'MacBook Pro & iMac',
        links: [
          { label: 'MacBook Pro 14" / 16" M5', isNew: true },
          { label: 'iMac 24 inch M4 / M5' },
          { label: 'Mac Mini / Mac Studio' },
        ],
      },
      {
        title: 'iPhone - iPad - Phụ Kiện',
        links: [
          { label: 'iPhone 17 Series / 17e', isNew: true },
          { label: 'iPad Air / iPad Pro' },
          { label: 'Phụ kiện Apple Chính Hãng' },
        ],
      },
    ],
  },
  {
    id: 'gaming-gear',
    name: 'Bàn phím, Chuột - Gaming Gear',
    iconKey: 'keyboard',
    megaMenu: [
      {
        title: 'Bàn Phím Cơ & Chuột',
        links: [
          { label: 'Bàn phím cơ ASUS ROG / TUF' },
          { label: 'Bàn phím cơ ATK / AULA / AKKO' },
          { label: 'Chuột Logitech / ASUS / Razer / ATK' },
          { label: 'Bộ Bàn Phím Chuột Văn Phòng' },
        ],
      },
      {
        title: 'Tai Nghe - Tay Cầm - Vô Lăng',
        links: [
          { label: 'Tai nghe HyperX / Logitech / ASUS' },
          { label: 'Tay cầm FLYDIGI / Xbox / PS5' },
          { label: 'Micro Stream & Bàn Di Chuột' },
        ],
      },
      {
        title: 'Ghế Gaming & Công Thái Học',
        links: [
          { label: 'Ghế Công Thái Học SIHOO / WARRIOR' },
          { label: 'Ghế Gaming ASUS / E-DRA / CORSAIR' },
          { label: 'Bàn Gaming Nâng Hạ Thông Minh' },
        ],
      },
    ],
  },
  {
    id: 'thiet-bi-van-phong',
    name: 'Thiết bị văn phòng',
    iconKey: 'printer',
    megaMenu: [
      {
        title: 'Máy Photocopy Chính Hãng',
        isNew: true,
        links: [
          { label: 'Tất cả Máy Photocopy', catId: 'may-photocopy', isNew: true },
          { label: 'Máy photocopy FujiFilm Apeos', catId: 'may-photocopy', query: 'Fujifilm' },
          { label: 'Máy photocopy Fuji Xerox', catId: 'may-photocopy', query: 'Fuji Xerox' },
          { label: 'Máy photocopy HP Managed MFP', catId: 'may-photocopy', query: 'HP' },
          { label: 'Máy photocopy Canon', catId: 'may-photocopy', query: 'Canon' },
          { label: 'Máy photocopy Ricoh / Sharp', catId: 'may-photocopy', query: 'Ricoh' },
        ],
      },
      {
        title: 'Máy In Doanh Nghiệp & Văn Phòng',
        links: [
          { label: 'Tất cả Máy In', catId: 'may-in', isNew: true },
          { label: 'Máy in HP LaserJet / MFP', catId: 'may-in', query: 'HP' },
          { label: 'Máy in Canon Chính Hãng', catId: 'may-in', query: 'Canon' },
          { label: 'Máy in sổ Olivetti PR2 Plus', catId: 'may-in', query: 'Olivetti' },
        ],
      },
      {
        title: 'Máy Scan, Hủy Tài Liệu & Đếm Tiền',
        links: [
          { label: 'Máy scan tài liệu Fujitsu / HP / Canon', catId: 'may-scan' },
          { label: 'Máy hủy tài liệu HP / EBA / Bonsaii', catId: 'may-huy' },
          { label: 'Máy đếm tiền chuyên dụng Ngân hàng', catId: 'thiet-bi-van-phong', query: 'đếm tiền' },
        ],
      },
      {
        title: 'Máy Quét Mã Vạch & Ngoại Vi',
        links: [
          { label: 'Tất cả Máy quét mã vạch', catId: 'ma-vach' },
          { label: 'Máy in mã vạch & thiết bị ngoại vi', catId: 'ma-vach' },
          { label: 'Máy tính khoa học & văn phòng', catId: 'thiet-bi-van-phong' },
        ],
      },
      {
        title: 'Vật Tư, Cho Thuê & Bảo Trì Toàn Phần',
        isNew: true,
        links: [
          { label: 'Mực in & Linh kiện Xerox, Panasonic, Katun', catId: 'vat-tu-may-photo' },
          { label: 'Vật tư - Linh kiện Máy in', catId: 'vat-tu-may-in' },
          { label: 'Cho thuê máy photocopy màu & đen trắng', catId: 'cho-thue', isNew: true },
          { label: 'Dịch vụ bảo trì toàn phần & sửa chữa tận nơi', catId: 'dich-vu', isNew: true },
        ],
      },
    ],
  },
  {
    id: 'luu-tru',
    name: 'Thiết bị lưu trữ, USB, thẻ nhớ',
    iconKey: 'hard-drive',
    megaMenu: [
      {
        title: 'Ổ Cứng Di Động & NAS',
        links: [
          { label: 'Ổ Cứng Di Động WD / Seagate / Samsung' },
          { label: 'Thiết Bị Lưu Trữ NAS Synology', isNew: true },
          { label: 'Ổ Cứng Mạng Doanh Nghiệp' },
        ],
      },
      {
        title: 'USB & Thẻ Nhớ',
        links: [
          { label: 'USB Kingston / SanDisk 64GB - 256GB' },
          { label: 'Thẻ Nhớ MicroSD / SDHC Tốc Độ Cao' },
          { label: 'Box Ổ Cứng SSD NVMe' },
        ],
      },
    ],
  },
  {
    id: 'am-thanh',
    name: 'Loa, Tai Nghe, Webcam, Tivi',
    iconKey: 'headphones',
    megaMenu: [
      {
        title: 'Loa & Tai Nghe',
        links: [
          { label: 'Loa Vi Tính Edifier / Microlab / JBL' },
          { label: 'Tai Nghe Bluetooth / Chụp Tai' },
        ],
      },
      {
        title: 'Webcam & Tivi',
        links: [
          { label: 'Webcam Logitech Full HD / 4K' },
          { label: 'Smart TV Samsung / LG Cho Phòng Họp' },
        ],
      },
    ],
  },
  {
    id: 'cooling',
    name: 'Cooling, Tản nhiệt',
    iconKey: 'fan',
    megaMenu: [
      {
        title: 'Tản Nhiệt Nước AIO',
        links: [
          { label: 'Cooler Master MasterLiquid 240 / 360' },
          { label: 'ID-COOLING / NZXT / ASUS ROG' },
        ],
      },
      {
        title: 'Tản Nhiệt Khí & Fan Case',
        links: [
          { label: 'Tản Khí MSI / Kenoo / Thermalright' },
          { label: 'Fan Case ARGB / Quạt Vô Cực' },
          { label: 'Kem Tản Nhiệt Thermal Grizzly' },
        ],
      },
    ],
  },
  {
    id: 'mang-camera',
    name: 'Thiết Bị Mạng, Camera',
    iconKey: 'wifi',
    megaMenu: [
      {
        title: 'Router & Card WiFi',
        links: [
          { label: 'Bộ Phát WiFi 6 / WiFi 7 ASUS / TP-Link' },
          { label: 'Card Mạng PCIe / USB WiFi' },
          { label: 'Switch Chia Mạng Dell / Cisco / TP-Link' },
        ],
      },
      {
        title: 'Camera An Ninh & Giám Sát',
        links: [
          { label: 'Camera Wifi IMOU / Ezviz 360' },
          { label: 'Đầu Ghi & Camera Hikvision / Dahua' },
        ],
      },
    ],
  },
  {
    id: 'gia-dung',
    name: 'Đồ Gia Dụng',
    iconKey: 'home',
    megaMenu: [
      {
        title: 'Máy Hút Ẩm - Lọc Không Khí (24 mẫu)',
        isNew: true,
        links: [
          { label: 'Tất cả Máy Hút Ẩm - Lọc Khí', catId: 'hut-am', isNew: true },
          { label: 'Máy hút ẩm Kosmen', catId: 'hut-am', query: 'Kosmen' },
          { label: 'Máy hút ẩm Kasami', catId: 'hut-am', query: 'Kasami' },
          { label: 'Máy hút ẩm FujiE', catId: 'hut-am', query: 'FujiE' },
          { label: 'Máy lọc không khí Coway', catId: 'hut-am', query: 'Coway' },
        ],
      },
    ],
  },
  {
    id: 'doanh-nghiep',
    name: 'Giải Pháp Doanh Nghiệp',
    iconKey: 'building',
    megaMenu: [
      {
        title: 'Cung Ứng Thiết Bị Cơ Quan & Dự Án',
        links: [
          { label: 'Hệ Thống Máy Tính Văn Phòng Đồng Bộ', catId: 'pc-dong-bo' },
          { label: 'Hệ Thống Máy Photocopy & In Ấn Doanh Nghiệp', catId: 'may-photocopy' },
          { label: 'Hạ Tầng Mạng LAN / Server / Camera', catId: 'mang-camera' },
          { label: 'Hợp Đồng Đầy Đủ CO, CQ & VAT', catId: 'doanh-nghiep' },
        ],
      },
    ],
  },
  {
    id: 'dich-vu',
    name: 'Dịch vụ sửa chữa, bảo trì',
    iconKey: 'wrench',
    megaMenu: [
      {
        title: 'Dịch Vụ Kỹ Thuật Tận Tâm THH',
        links: [
          { label: 'Cho Thuê Máy Photocopy Màu & Đen Trắng', catId: 'cho-thue', isNew: true },
          { label: 'Dịch Vụ Bảo Trì Toàn Phần & Khẩn Cấp', catId: 'dich-vu', isNew: true },
          { label: 'Vật Tư - Linh Kiện Xerox, Panasonic, Katun', catId: 'vat-tu-may-photo' },
          { label: 'Bảo Hành Ủy Quyền (Hà Nội · Đà Nẵng · TP.HCM)', catId: 'dich-vu' },
        ],
      },
    ],
  },
];

export const CATEGORY_BLOCKS: CategoryBlockConfig[] = [
  {
    id: 'laptop',
    title: 'LAPTOP',
    categoryId: 'laptop-van-phong',
    subLinks: ['Asus', 'Lenovo', 'HP', 'MSI', 'DELL', 'ACER', 'Laptop Gaming', 'Laptop Văn Phòng'],
  },
  {
    id: 'pc-ai',
    title: 'PC AI LOCAL - TRÍ TUỆ NHÂN TẠO',
    categoryId: 'pc-ai',
    subLinks: [],
  },
  {
    id: 'pc-gaming',
    title: 'PC GAMING',
    categoryId: 'pc-gaming',
    subLinks: [],
  },
  {
    id: 'pc-van-phong',
    title: 'PC VĂN PHÒNG - LÀM VIỆC',
    categoryId: 'pc-van-phong',
    subLinks: ['Máy tính đồng bộ', 'Máy tính văn phòng', 'Asus NUC'],
  },
  {
    id: 'pc-dong-bo',
    title: 'PC ĐỒNG BỘ - MÁY CHỦ - MÁY TRẠM',
    categoryId: 'pc-dong-bo',
    subLinks: [],
  },
  {
    id: 'man-hinh',
    title: 'MÀN HÌNH MÁY TÍNH',
    categoryId: 'man-hinh',
    subLinks: [],
  },
  {
    id: 'linh-kien',
    title: 'LINH KIỆN MÁY TÍNH',
    categoryId: 'linh-kien',
    subLinks: ['CPU', 'Mainboard', 'VGA', 'RAM', 'SSD', 'Vỏ Case', 'Nguồn'],
  },
  {
    id: 'apple',
    title: 'APPLE',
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
    id: 'thiet-bi-van-phong',
    title: 'THIẾT BỊ VĂN PHÒNG',
    categoryId: 'thiet-bi-van-phong',
    subLinks: [
      'Máy Photocopy',
      'Máy In',
      'Máy Scan',
      'Máy Hủy',
      'Mã Vạch',
      'Vật Tư In & Photo',
      'Cho Thuê',
    ],
  },
  {
    id: 'luu-tru',
    title: 'THIẾT BỊ LƯU TRỮ, USB, THẺ NHỚ',
    categoryId: 'luu-tru',
    subLinks: [],
  },
  {
    id: 'cooling',
    title: 'COOLING, TẢN NHIỆT',
    categoryId: 'cooling',
    subLinks: [],
  },
  {
    id: 'mang-camera',
    title: 'THIẾT BỊ MẠNG, CAMERA',
    categoryId: 'mang-camera',
    subLinks: [],
  },
  {
    id: 'gia-dung',
    title: 'ĐỒ GIA DỤNG - MÁY HÚT ẨM & LỌC KHÍ',
    categoryId: 'hut-am',
    subLinks: ['Kosmen', 'Kasami', 'FujiE', 'Coway'],
  },
];

export const POPULAR_SEARCH_TAGS = [
  'Dell Latitude 7450',
  'HP ProBook 440 G11',
  'HP EliteBook Ultra',
  'Máy photocopy FujiFilm',
  'Fuji Xerox S2520',
  'HP LaserJet Pro 4003dn',
  'HP MFP M236dw',
  'Máy in Canon LBP 2900',
  'Olivetti PR2 Plus',
  'Cho thuê máy photocopy',
  'Máy hủy tài liệu HP',
  'Bảo trì toàn phần THH',
];

export const BESTSELLER_TABS = [
  { id: 'may-in-canon', label: 'MÁY IN & PHOTOCOPY' },
  { id: 'laptop-gaming', label: 'LAPTOP & AI PC' },
  { id: 'pc-gaming', label: 'PC & WORKSTATION' },
  { id: 'macbook-apple', label: 'MACBOOK APPLE' },
  { id: 'man-hinh-may-tinh', label: 'MÀN HÌNH MÁY TÍNH' },
  { id: 'man-hinh-gaming', label: 'MÀN HÌNH GAMING' },
];
