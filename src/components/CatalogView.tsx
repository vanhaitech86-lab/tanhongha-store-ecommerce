import React, { useState, useMemo, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS, getProductsBySidebarCategory } from '../data/products';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import {
  SmartFilterPanel,
  FilterCriteria,
  DEFAULT_FILTER_CRITERIA,
  parseVndInput,
} from './SmartFilterPanel';

const OFFICE_SUBCATEGORIES = [
  { id: 'thiet-bi-van-phong', label: 'Tất cả Thiết Bị VP' },
  { id: 'may-photocopy', label: 'Máy Photocopy' },
  { id: 'may-in', label: 'Máy In Văn Phòng' },
  { id: 'may-huy', label: 'Máy Hủy Tài Liệu' },
  { id: 'may-scan', label: 'Máy Scan Tài Liệu' },
  { id: 'may-dem-tien', label: 'Máy In Olivetti - UPS' },
  { id: 'vat-tu-may-photo', label: 'Mực In & Khay Giấy' },
  { id: 'bo-luu-dien', label: 'Bộ Lưu Điện UPS' },
  { id: 'may-cham-cong', label: 'Máy Chấm Công' },
  { id: 'thiet-bi-vien-thong', label: 'Viễn Thông' },
  { id: 'cho-thue', label: 'Cho Thuê Máy Photo' },
  { id: 'giai-phap-van-phong', label: 'Giải Pháp Văn Phòng' },
];

const EXTRA_CATEGORY_NAMES: Record<string, string> = {
  'thiet-bi-van-phong': 'Thiết Bị Văn Phòng',
  'may-photocopy': 'Máy Photocopy Chính Hãng',
  'may-in': 'Máy In Văn Phòng',
  'may-scan': 'Máy Scan Tài Liệu',
  'may-huy': 'Máy Hủy Tài Liệu',
  'vat-tu-may-photo': 'Vật Tư, Mực In & Khay Giấy',
  'bo-luu-dien': 'Bộ Lưu Điện UPS',
  'may-cham-cong': 'Máy Chấm Công',
  'thiet-bi-vien-thong': 'Thiết Bị Viễn Thông',
  'may-dem-tien': 'Máy In Olivetti - UPS - Ngân Hàng',
  'cho-thue': 'Cho Thuê Máy Photocopy',
  'dich-vu': 'Bảo Trì & Sửa Chữa Ủy Quyền',
  'giai-phap-van-phong': 'Giải Pháp Văn Phòng (HP Advance · PaperCut)',
  'laptop-gaming': 'Laptop Gaming - Đồ Họa',
  'pc-van-phong': 'PC Văn Phòng - Làm Việc',
  'dien-thoai-tablet': 'Điện thoại, Tablet & Phụ kiện',
  'trinh-chieu': 'Thiết bị trình chiếu, Phụ kiện',
  'camera-smarthome': 'Camera & SmartHome',
  'ma-vach': 'Thiết bị siêu thị, mã vạch',
};

function matchesSpec(p: Product, key: keyof FilterCriteria, val: string): boolean {
  if (!val) return true;
  const hay = `${p.name} ${p.specSummary || ''} ${p.brand} ${(p.specs || []).join(' ')}`.toLowerCase();
  if (key === 'cpu') {
    if (val === 'ultra') return /ultra|i7|i9|xeon/i.test(hay);
    if (val === 'i5') return /i5|i3|celeron|pentium/i.test(hay);
    if (val === 'ryzen') return /ryzen|amd/i.test(hay);
    if (val === 'apple-m') return /m1|m2|m3|m4|apple|macbook/i.test(hay);
    if (val === 'highspeed') return /trang\/phút|ppm|tốc độ|photocopy|laser/i.test(hay);
  }
  if (key === 'vga') {
    if (val === 'rtx') return /rtx|geforce|nvidia|quadro|gtx/i.test(hay);
    if (val === 'radeon') return /radeon|rx\s?\d/i.test(hay);
    if (val === 'integrated') return /iris|uhd|arc|tích hợp|apple|graphics/i.test(hay);
  }
  if (key === 'ram') {
    if (val === '8gb') return /\b8\s?gb/i.test(hay);
    if (val === '16gb') return /\b16\s?gb/i.test(hay);
    if (val === '32gb') return /\b(32|64)\s?gb/i.test(hay);
  }
  if (key === 'ssd') {
    if (val === '256gb') return /256\s?gb/i.test(hay);
    if (val === '512gb') return /512\s?gb/i.test(hay);
    if (val === '1tb') return /(1|2|4)\s?tb/i.test(hay);
  }
  if (key === 'hdd') {
    if (val === '1tb') return /1\s?tb|hdd|ổ cứng/i.test(hay);
    if (val === '2tb') return /(2|4|8)\s?tb|nas/i.test(hay);
    if (val === 'tray') return /khay|a3|a4|duplex|2 mặt/i.test(hay);
  }
  if (key === 'os') {
    if (val === 'win11') return /win\s?11|windows/i.test(hay);
    if (val === 'macos') return /macos|macbook|imac|apple/i.test(hay);
    if (val === 'wifi') return /wifi|wi-fi|lan|mạng|không dây/i.test(hay);
  }
  return true;
}

interface CatalogViewProps {
  products?: Product[];
  activeCategoryId: string | null;
  searchQuery: string;
  subQuery: string;
  compareIds: string[];
  initialCriteria?: FilterCriteria;
  onGoHome: () => void;
  onSelectCategory: (catId: string, sub?: string) => void;
  onOpenDetail: (p: Product) => void;
  onRequestQuote: (p: Product) => void;
  onAddToCart: (p: Product) => void;
  onToggleCompare: (p: Product) => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  products = PRODUCTS,
  activeCategoryId,
  searchQuery,
  subQuery,
  compareIds,
  initialCriteria,
  onGoHome,
  onSelectCategory,
  onOpenDetail,
  onRequestQuote,
  onAddToCart,
  onToggleCompare,
}) => {
  const [criteria, setCriteria] = useState<FilterCriteria>(
    initialCriteria || DEFAULT_FILTER_CRITERIA,
  );

  useEffect(() => {
    if (initialCriteria) {
      setCriteria(initialCriteria);
    }
  }, [initialCriteria]);

  useEffect(() => {
    setCriteria((prev) => ({ ...prev, brand: '' }));
  }, [activeCategoryId, subQuery]);

  const isOfficeContext =
    activeCategoryId !== null &&
    (activeCategoryId === 'dich-vu' ||
      OFFICE_SUBCATEGORIES.some((s) => s.id === activeCategoryId));

  const baseProducts = useMemo(() => {
    let list = activeCategoryId
      ? getProductsBySidebarCategory(activeCategoryId, products)
      : [...products];

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          (p.specSummary && p.specSummary.toLowerCase().includes(q)),
      );
    }

    if (subQuery.trim()) {
      const sq = subQuery.trim().toLowerCase();
      const subMatched = list.filter((p) => {
        if (sq === 'máy photocopy') return p.categoryId === 'may-photocopy';
        if (sq === 'máy in') return p.categoryId === 'may-in';
        if (sq === 'máy scan') return p.categoryId === 'may-scan';
        if (sq === 'máy hủy') return p.categoryId === 'may-huy';
        if (sq === 'vật tư') return p.categoryId === 'vat-tu-may-photo';
        if (sq === 'cho thuê') return p.categoryId === 'cho-thue';
        if (sq === 'bảo trì') return p.categoryId === 'dich-vu';
        return (
          p.name.toLowerCase().includes(sq) ||
          p.brand.toLowerCase().includes(sq) ||
          (p.subCategory && p.subCategory.toLowerCase().includes(sq)) ||
          (p.specSummary && p.specSummary.toLowerCase().includes(sq))
        );
      });
      if (subMatched.length > 0) list = subMatched;
    }

    return list;
  }, [activeCategoryId, searchQuery, subQuery, products]);

  const brands = useMemo(() => {
    const counts = new Map<string, number>();
    baseProducts.forEach((p) => {
      counts.set(p.brand, (counts.get(p.brand) || 0) + 1);
    });
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [baseProducts]);

  const filtered = useMemo(() => {
    let list = [...baseProducts];

    if (criteria.brand) {
      list = list.filter((p) => p.brand === criteria.brand);
    }
    if (criteria.inStock) {
      list = list.filter((p) => p.stock === 'Còn hàng');
    }

    // Price bucket filter
    if (criteria.priceBucket === 'under2')
      list = list.filter((p) => p.price > 0 && p.price < 2000000);
    if (criteria.priceBucket === '2to5')
      list = list.filter((p) => p.price >= 2000000 && p.price <= 5000000);
    if (criteria.priceBucket === '5to15')
      list = list.filter((p) => p.price > 5000000 && p.price <= 15000000);
    if (criteria.priceBucket === '15to30')
      list = list.filter((p) => p.price > 15000000 && p.price <= 30000000);
    if (criteria.priceBucket === 'over30')
      list = list.filter((p) => p.price > 30000000);

    // Custom Min / Max price filter (Image 3 right-side inputs)
    const minVal = parseVndInput(criteria.minPrice);
    const maxVal = parseVndInput(criteria.maxPrice);
    if (minVal !== null) {
      list = list.filter((p) => p.price >= minVal);
    }
    if (maxVal !== null) {
      list = list.filter((p) => p.price > 0 && p.price <= maxVal);
    }

    // Technical spec dropdowns (CPU, VGA, RAM, SSD, HDD, OS)
    list = list.filter(
      (p) =>
        matchesSpec(p, 'cpu', criteria.cpu) &&
        matchesSpec(p, 'vga', criteria.vga) &&
        matchesSpec(p, 'ram', criteria.ram) &&
        matchesSpec(p, 'ssd', criteria.ssd) &&
        matchesSpec(p, 'hdd', criteria.hdd) &&
        matchesSpec(p, 'os', criteria.os),
    );

    if (criteria.sortBy === 'price-asc') {
      list.sort((a, b) => (a.price || 9e12) - (b.price || 9e12));
    } else if (criteria.sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (criteria.sortBy === 'discount') {
      list.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    } else if (criteria.sortBy === 'newest') {
      list.reverse();
    }
    return list;
  }, [baseProducts, criteria]);

  const activeCategoryName = activeCategoryId
    ? CATEGORIES.find((c) => c.id === activeCategoryId)?.name ||
      EXTRA_CATEGORY_NAMES[activeCategoryId] ||
      'Danh mục sản phẩm'
    : searchQuery
      ? `Kết quả cho "${searchQuery}"`
      : 'Sản phẩm Tân Hồng Hà';

  return (
    <section className="catalog-filter-layout">
      <div className="catalog-top-header">
        <div className="catalog-title-row">
          <button
            type="button"
            onClick={onGoHome}
            className="pd-back-btn"
            style={{ cursor: 'pointer' }}
          >
            <ArrowLeft size={15} />
            Trang chủ
          </button>
          <span className="catalog-breadcrumb-trail">
            Trang chủ / <strong>{activeCategoryName}</strong>
            {subQuery ? ` / ${subQuery}` : ''}
          </span>
        </div>
      </div>

      {/* Image 3 Style Full-Width Horizontal BỘ LỌC + Sort & Min/Max Price Bar */}
      <SmartFilterPanel
        title={activeCategoryName}
        resultCount={filtered.length}
        brands={brands}
        criteria={criteria}
        onChange={setCriteria}
        onReset={() => setCriteria(DEFAULT_FILTER_CRITERIA)}
      />

      {isOfficeContext && (
        <div className="catalog-filter-chips" style={{ marginBottom: 14 }}>
          {OFFICE_SUBCATEGORIES.map((sub) => (
            <button
              key={sub.id}
              type="button"
              className={`filter-chip ${activeCategoryId === sub.id ? 'active' : ''}`}
              onClick={() => onSelectCategory(sub.id)}
            >
              {sub.label}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="filter-empty-box">
          Không tìm thấy sản phẩm phù hợp với bộ lọc hiện tại. Vui lòng bấm{' '}
          <button
            type="button"
            className="filter-inline-reset"
            onClick={() => setCriteria(DEFAULT_FILTER_CRITERIA)}
          >
            Xóa bộ lọc
          </button>{' '}
          hoặc liên hệ Hotline / Zalo{' '}
          <strong style={{ color: 'var(--ql-red)' }}>0913 383 837</strong>.
        </div>
      ) : (
        <div className="products-catalog-grid">
          {filtered.map((p) => (
            <ProductCard
              key={`cat-${p.id}`}
              product={p}
              isCompared={compareIds.includes(p.id)}
              onOpenDetail={onOpenDetail}
              onRequestQuote={onRequestQuote}
              onAddToCart={onAddToCart}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      )}
    </section>
  );
};
