import { COMPANY } from '../data/company';
import { Product } from '../types';

export interface ProductTooltipMeta {
  warranty: string;
  description: string;
  specChips: string[];
  promos: string[];
}

export interface ProductDetailContent {
  cleanTitle: string;
  warranty: string;
  warrantyMonths: string;
  highlights: string[];
  rights: string[];
  promos: string[];
  introParagraphs: string[];
  specRows: { label: string; value: string }[];
  viewsCount: number;
}

export function getProductTooltipMeta(product: Product): ProductTooltipMeta {
  const parenMatch = product.name.match(/\(([^)]{6,})\)/);
  const rawTokens = product.specSummary
    ? product.specSummary
        .split(/\s*,\s*|\s*\|\s*/)
        .map((s) => s.trim())
        .filter((s) => s.length >= 2 && s.length <= 44)
    : parenMatch
      ? parenMatch[1]
          .split(/\s*\|\s*|\s+\/\s+|\s+-\s+/)
          .map((s) => s.trim())
          .filter((s) => s.length >= 2 && s.length <= 44)
      : [];

  const flashChips = product.flashSpecs
    ? product.flashSpecs.map((s) => `${s.label}: ${s.value}`)
    : [];

  const specChips =
    flashChips.length > 0 ? flashChips.slice(0, 6) : rawTokens.slice(0, 6);

  const brand = product.brand;
  let warranty = `12–24 Tháng chính hãng ${brand} · Hỗ trợ tận nơi`;
  if (product.categoryId === 'pc-gaming' || product.categoryId === 'pc-ai') {
    warranty = '36 Tháng theo từng linh kiện chính hãng · Hỗ trợ kỹ thuật 24/7';
  } else if (product.categoryId === 'laptop-gaming' || product.categoryId === 'laptop-van-phong') {
    warranty = `24 Tháng chính hãng ${brand} Việt Nam · Đổi mới 15 ngày đầu`;
  } else if (
    product.categoryId === 'thiet-bi-van-phong' ||
    product.categoryId === 'may-photocopy' ||
    product.categoryId === 'may-in' ||
    product.categoryId === 'may-scan' ||
    product.categoryId === 'may-huy' ||
    product.categoryId === 'hut-am' ||
    product.categoryId === 'ma-vach' ||
    product.categoryId === 'vat-tu-may-in' ||
    product.categoryId === 'vat-tu-may-photo'
  ) {
    warranty = `12 Tháng chính hãng ${brand || 'NSX'} · Bảo hành ủy quyền Tân Hồng Hà`;
  } else if (product.categoryId === 'cho-thue') {
    warranty = 'Bảo trì toàn phần suốt thời gian thuê · Miễn phí mực in & vật tư';
  } else if (product.categoryId === 'linh-kien' || product.categoryId === 'man-hinh') {
    warranty = `36 Tháng chính hãng ${brand} · Bảo hành theo tiêu chuẩn hãng`;
  }

  const cleanTitle = product.name.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
  const detailSummary = product.specSummary
    ? `${cleanTitle}: ${product.specSummary}. Phân phối chính hãng bởi Tập đoàn Tân Hồng Hà (${COMPANY.shortName}) với đầy đủ CO/CQ và hóa đơn VAT.`
    : specChips.length > 0
      ? `${cleanTitle} trang bị ${specChips.slice(0, 4).join(', ')}, vận hành bền bỉ, đáp ứng tối ưu nhu cầu doanh nghiệp và văn phòng.`
      : `${cleanTitle} phân phối chính hãng tại ${COMPANY.groupName} với hiệu năng ổn định, độ bền cao và dịch vụ kỹ thuật tận tâm.`;

  const defaultPromos: string[] = [];
  if (product.categoryId === 'laptop-gaming' || product.categoryId === 'laptop-van-phong' || product.categoryId === 'apple') {
    defaultPromos.push(`Ưu đãi doanh nghiệp & tặng phụ kiện chính hãng từ ${COMPANY.groupName}`);
  } else if (product.categoryId === 'pc-gaming' || product.categoryId === 'pc-ai' || product.categoryId === 'pc-van-phong') {
    defaultPromos.push('Tặng Combo Bàn phím + Chuột & Miễn phí cài đặt, test hệ thống');
  } else if (product.categoryId === 'thiet-bi-van-phong') {
    defaultPromos.push('Khảo sát, giao hàng & lắp đặt tận nơi tại Hà Nội – Đà Nẵng – TP.HCM');
  } else {
    defaultPromos.push('Ưu đãi giá đại lý & dự án tốt nhất · Hỗ trợ lắp đặt toàn quốc');
  }

  defaultPromos.push('Hỗ trợ trả góp 0% · Đổi mới trong 15 ngày đầu nếu có lỗi NSX');
  defaultPromos.push(`Đầy đủ CO/CQ, xuất hóa đơn VAT · Hotline/Zalo: ${COMPANY.primaryHotline}`);

  const promos =
    product.promos && product.promos.length > 0
      ? [...product.promos.slice(0, 2), `Đầy đủ CO/CQ, hóa đơn VAT · Hotline/Zalo: ${COMPANY.primaryHotline}`]
      : defaultPromos;

  return {
    warranty,
    description: detailSummary,
    specChips,
    promos,
  };
}

export function getDetailedProductContent(product: Product): ProductDetailContent {
  const meta = getProductTooltipMeta(product);
  const cleanTitle = product.name.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
  const summaryText = product.specSummary || meta.specChips.join(' · ') || cleanTitle;

  const isPhotocopy = product.categoryId === 'may-photocopy' || product.categoryId === 'cho-thue';
  const isPrinter = product.categoryId === 'may-in';
  const isScanner = product.categoryId === 'may-scan';
  const isShredder = product.categoryId === 'may-huy';
  const isDehumidifier = product.categoryId === 'hut-am';
  const isBarcode = product.categoryId === 'ma-vach';
  const isOffice =
    isPhotocopy ||
    isPrinter ||
    isScanner ||
    isShredder ||
    isDehumidifier ||
    isBarcode ||
    product.categoryId === 'bo-luu-dien' ||
    product.categoryId === 'may-cham-cong' ||
    product.categoryId === 'thiet-bi-vien-thong' ||
    product.categoryId === 'may-dem-tien' ||
    product.categoryId === 'vat-tu-may-in' ||
    product.categoryId === 'vat-tu-may-photo' ||
    product.categoryId === 'thiet-bi-van-phong';

  const warrantyMonths =
    product.categoryId === 'pc-gaming' ||
    product.categoryId === 'pc-ai' ||
    product.categoryId === 'linh-kien' ||
    product.categoryId === 'man-hinh'
      ? '36 tháng'
      : product.categoryId === 'laptop-gaming' || product.categoryId === 'laptop-van-phong'
        ? '24 tháng'
        : '12 tháng';

  const highlights: string[] = [];
  if (product.specSummary) {
    highlights.push(`Chức năng / Thông số chuẩn: ${product.specSummary}`);
  } else if (meta.specChips.length > 0) {
    highlights.push(`Cấu hình nổi bật: ${meta.specChips.slice(0, 4).join(' | ')}`);
  }
  if (isPhotocopy || isPrinter) {
    highlights.push('Khả năng vận hành bền bỉ, hỗ trợ in mạng LAN / đảo mặt tối ưu');
  } else if (product.categoryId === 'laptop-gaming' || product.categoryId === 'laptop-van-phong') {
    highlights.push('Bảo hành chính hãng · Hỗ trợ đổi mới trong 15 ngày đầu');
  } else {
    highlights.push('Sản phẩm chính hãng 100%, đầy đủ CO/CQ & hóa đơn GTGT (VAT)');
  }

  const rights = [
    'Hàng chính hãng 100%, đầy đủ chứng nhận xuất xứ & chất lượng (CO/CQ)',
    `Bảo hành ủy quyền ${warrantyMonths} theo tiêu chuẩn NSX, bảo trì tận nơi toàn quốc`,
    'Hỗ trợ giao hàng & cài đặt bởi hơn 50 kỹ sư Tân Hồng Hà tại Hà Nội · Đà Nẵng · TP.HCM',
  ];

  const promos =
    product.promos && product.promos.length > 0
      ? product.promos
      : isPhotocopy || isPrinter
        ? [
            'Giảm ngay 5% vật tư mực in chính hãng khi mua kèm thiết bị',
            'Miễn phí khảo sát, lắp đặt & cài đặt in/scan mạng tận nơi',
            'Cung cấp gói bảo trì định kỳ, bảo trì khẩn cấp & thiết bị thay thế',
            'Đầy đủ CO/CQ, chứng từ xuất xứ & hóa đơn GTGT (VAT)',
          ]
        : meta.promos;

  const introParagraphs = isOffice
    ? [
        `${cleanTitle} là giải pháp thiết bị văn phòng chuyên nghiệp được phân phối chính thức bởi Tập đoàn Đầu tư Tân Hồng Hà (${COMPANY.shortName}). Sản phẩm nổi bật với ${summaryText}, giúp doanh nghiệp tối ưu hóa hiệu suất và chi phí vận hành.`,
        `Với thiết kế hiện đại, độ bền cao cùng khả năng kết nối mạng linh hoạt, ${cleanTitle} đáp ứng xuất sắc nhu cầu của văn phòng doanh nghiệp, cơ quan Nhà nước, trường học, ngân hàng và tổ chức lớn.`,
        `Hơn 30 năm kinh nghiệm từ 1996 (Top 500 FAST500 · Giải thưởng Sao Sáng ngành Máy Văn Phòng), Tân Hồng Hà cam kết hàng chính hãng 100%, đầy đủ CO/CQ, hóa đơn VAT và dịch vụ kỹ thuật tận tâm trên 64 tỉnh thành.`,
      ]
    : [
        `${cleanTitle} mang đến hiệu năng mạnh mẽ và độ ổn định vượt trội, tích hợp các thông số nổi bật: ${summaryText}. Đây là lựa chọn lý tưởng cho doanh nghiệp, chuyên gia, kỹ sư CNTT và người dùng hiện đại.`,
        `Toàn bộ cấu hình được kiểm định nghiêm ngặt theo tiêu chuẩn nhà sản xuất ${product.brand}, đảm bảo khả năng vận hành bền bỉ và bảo mật dữ liệu lâu dài.`,
        `Sản phẩm được phân phối chính thức bởi ${COMPANY.titleCaseName} (Hotline/Zalo ${COMPANY.primaryHotline} · Email ${COMPANY.email}) với chế độ bảo hành ${warrantyMonths}, trả góp 0% và hỗ trợ kỹ thuật tại 3 trụ sở Hà Nội, Đà Nẵng, TP.HCM.`,
      ];

  // Build detailed spec table rows tailored to the product
  const specRows: { label: string; value: string }[] = [
    {
      label: 'Loại sản phẩm',
      value: isPhotocopy
        ? 'Máy photocopy đa chức năng'
        : isPrinter
          ? 'Máy in văn phòng chính hãng'
          : isScanner
            ? 'Máy scan tài liệu chuyên dụng'
            : isShredder
              ? 'Máy hủy tài liệu bảo mật'
              : isDehumidifier
                ? 'Máy hút ẩm / Lọc không khí'
                : isBarcode
                  ? 'Đầu đọc / Máy quét mã vạch'
                  : product.categoryId === 'pc-gaming' || product.categoryId === 'pc-ai'
                    ? 'Máy tính để bàn hiệu năng cao'
                    : product.categoryId === 'man-hinh'
                      ? 'Màn hình hiển thị chuyên dụng'
                      : product.categoryId.startsWith('laptop') || product.categoryId === 'apple'
                        ? 'Máy tính xách tay chính hãng'
                        : 'Thiết bị công nghệ chính hãng',
    },
    { label: 'Thương hiệu', value: product.brand },
    { label: 'Mã sản phẩm (SKU)', value: product.sku },
    { label: 'Chức năng / Cấu hình chuẩn', value: summaryText },
  ];

  // Parse additional specs from parentheses or flashSpecs
  if (product.flashSpecs && product.flashSpecs.length > 0) {
    product.flashSpecs.forEach((sp) => {
      specRows.push({ label: sp.label, value: sp.value });
    });
  } else {
    const parenMatch = product.name.match(/\(([^)]{6,})\)/);
    if (parenMatch) {
      const parts = parenMatch[1]
        .split(/\s*\|\s*|\s*,\s*/)
        .map((s) => s.trim())
        .filter(Boolean);
      const labels = isPhotocopy || isPrinter
        ? ['Chuẩn kết nối / Khổ giấy', 'Tốc độ & Hiệu năng', 'Tính năng mở rộng', 'Thông số bổ sung']
        : ['Bộ vi xử lý / Chuẩn', 'Đồ họa / Bộ nhớ', 'Lưu trữ / Màn hình', 'Hệ điều hành / Màu sắc'];
      parts.slice(0, 4).forEach((val, idx) => {
        specRows.push({
          label: labels[idx] || `Thông số ${idx + 1}`,
          value: val,
        });
      });
    }
  }

  specRows.push(
    { label: 'Xuất xứ', value: product.origin || 'Chính hãng theo tiêu chuẩn NSX' },
    { label: 'Tình trạng kho', value: product.stock },
    { label: 'Chế độ bảo hành', value: meta.warranty },
    { label: 'Chứng từ đi kèm', value: 'Đầy đủ CO, CQ & Hóa đơn GTGT (VAT)' },
  );

  // Deterministic realistic view count per SKU
  let hash = 0;
  for (let i = 0; i < product.sku.length; i++) {
    hash = (hash * 31 + product.sku.charCodeAt(i)) % 1900;
  }
  const viewsCount = 450 + hash;

  return {
    cleanTitle,
    warranty: meta.warranty,
    warrantyMonths,
    highlights,
    rights,
    promos,
    introParagraphs,
    specRows,
    viewsCount,
  };
}
