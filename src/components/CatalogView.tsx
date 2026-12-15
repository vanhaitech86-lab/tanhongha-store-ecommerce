import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  SlidersHorizontal,
  MapPin,
  ArrowUpNarrowWide,
  ArrowDownWideNarrow,
  Percent,
  Sparkles,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS, getProductsBySidebarCategory } from '../data/products';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

const OFFICE_SUBCATEGORIES = [
  { id: 'thiet-bi-van-phong', label: 'Thiết Bị Văn Phòng' },
  { id: 'may-photocopy', label: 'Máy Photocopy' },
  { id: 'may-in', label: 'Máy In Văn Phòng' },
  { id: 'may-dem-tien', label: 'Máy In Olivetti' },
  { id: 'may-scan', label: 'Máy Quét - Scan' },
  { id: 'may-huy', label: 'Máy Hủy Tài Liệu' },
  { id: 'vat-tu-may-photo', label: 'Mực In & Phụ Kiện' },
  { id: 'bo-luu-dien', label: 'Bộ Lưu Điện UPS' },
  { id: 'may-cham-cong', label: 'Máy Chấm Công' },
  { id: 'thiet-bi-vien-thong', label: 'Thiết Bị Viễn Thông' },
  { id: 'cho-thue', label: 'Cho Thuê & Bảo Trì' },
];

const EXTRA_CATEGORY_NAMES: Record<string, string> = {
  'thiet-bi-van-phong': 'Thiết Bị Văn Phòng',
  'may-photocopy': 'Máy Photocopy & Phụ Kiện',
  'may-in': 'Máy In Văn Phòng',
  'may-scan': 'Máy Quét - Máy Scan',
  'may-huy': 'Máy Hủy Tài Liệu',
  'vat-tu-may-photo': 'Mực In & Phụ Kiện Chính Hãng',
  'bo-luu-dien': 'Bộ Lưu Điện UPS',
  'may-cham-cong': 'Máy Chấm Công',
  'thiet-bi-vien-thong': 'Thiết Bị Viễn Thông',
  'may-dem-tien': 'Máy In Olivetti',
  'cho-thue': 'Cho Thuê & Bảo Trì Máy Văn Phòng',
  'dich-vu': 'Bảo Trì & Sửa Chữa Ủy Quyền',
  'dien-thoai-tablet': 'Điện thoại, Tablet & Phụ kiện',
  'trinh-chieu': 'Thiết bị trình chiếu, Phụ kiện',
  'camera-smarthome': 'Camera & SmartHome',
  'ma-vach': 'Thiết bị siêu thị, mã vạch',
};

const BRANCH_OPTIONS = [
  'Tất cả chi nhánh Tân Hồng Hà',
  'Trụ sở Hà Nội · Số 10 Hồ Xuân Hương',
  'Chi nhánh Đà Nẵng · 89 Trần Cao Vân',
  'Chi nhánh TP.HCM · 198 Nguyễn Văn Kỉnh',
];

const PRICE_BUCKETS = [
  { id: 'all', label: 'Tất cả mức giá' },
  { id: 'under2', label: 'Dưới 2 triệu' },
  { id: '2to5', label: '2 triệu – 5 triệu' },
  { id: '5to15', label: '5 triệu – 15 triệu' },
  { id: '15to30', label: '15 triệu – 30 triệu' },
  { id: 'over30', label: 'Trên 30 triệu' },
];

interface CatalogViewProps {
  activeCategoryId: string | null;
  searchQuery: string;
  subQuery: string;
  compareIds: string[];
  onGoHome: () => void;
  onSelectCategory: (catId: string, sub?: string) => void;
  onOpenDetail: (p: Product) => void;
  onRequestQuote: (p: Product) => void;
  onAddToCart: (p: Product) => void;
  onToggleCompare: (p: Product) => void;
  initialSort?: string;
  initialInStock?: boolean;
  initialBranch?: string;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  activeCategoryId,
  searchQuery,
  subQuery,
  compareIds,
  onGoHome,
  onSelectCategory,
  onOpenDetail,
  onRequestQuote,
  onAddToCart,
  onToggleCompare,
  initialSort = 'featured',
  initialInStock = false,
  initialBranch = BRANCH_OPTIONS[0],
}) => {
  const [selectedBrand, setSelectedBrand] = useState<string>('Tất cả');
  const [priceRange, setPriceRange] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>(initialSort);
  const [onlyInStock, setOnlyInStock] = useState<boolean>(initialInStock);
  const [onlyDiscount, setOnlyDiscount] = useState<boolean>(false);
  const [selectedBranch, setSelectedBranch] = useState<string>(initialBranch);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    category: true,
    brand: true,
    price: true,
    status: true,
  });
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setSelectedBrand('Tất cả');
  }, [activeCategoryId, subQuery]);

  useEffect(() => {
    setSortBy(initialSort);
  }, [initialSort]);

  useEffect(() => {
    setOnlyInStock(initialInStock);
  }, [initialInStock]);

  useEffect(() => {
    setSelectedBranch(initialBranch);
  }, [initialBranch]);

  const toggleGroup = (key: string) =>
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));

  const isOfficeContext =
    activeCategoryId !== null &&
    (activeCategoryId === 'dich-vu' ||
      OFFICE_SUBCATEGORIES.some((s) => s.id === activeCategoryId));

  const baseProducts = useMemo(() => {
    let list = activeCategoryId
      ? getProductsBySidebarCategory(activeCategoryId)
      : [...PRODUCTS];

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          (p.subCategory && p.subCategory.toLowerCase().includes(q)) ||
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
  }, [activeCategoryId, searchQuery, subQuery]);

  const brands = useMemo(() => {
    const counts = new Map<string, number>();
    baseProducts.forEach((p) => {
      counts.set(p.brand, (counts.get(p.brand) || 0) + 1);
    });
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [baseProducts]);

  const filtered = useMemo(() => {
    let list = [...baseProducts];
    if (selectedBrand !== 'Tất cả') {
      list = list.filter((p) => p.brand === selectedBrand);
    }
    if (onlyInStock) {
      list = list.filter((p) => p.stock === 'Còn hàng');
    }
    if (onlyDiscount) {
      list = list.filter((p) => (p.discount || 0) > 0);
    }
    if (priceRange === 'under2') list = list.filter((p) => p.price > 0 && p.price < 2000000);
    if (priceRange === '2to5')
      list = list.filter((p) => p.price >= 2000000 && p.price <= 5000000);
    if (priceRange === '5to15')
      list = list.filter((p) => p.price > 5000000 && p.price <= 15000000);
    if (priceRange === '15to30')
      list = list.filter((p) => p.price > 15000000 && p.price <= 30000000);
    if (priceRange === 'over30') list = list.filter((p) => p.price > 30000000);

    if (sortBy === 'price-asc') {
      list.sort((a, b) => (a.price || Number.MAX_SAFE_INTEGER) - (b.price || Number.MAX_SAFE_INTEGER));
    }
    if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'discount') {
      list.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    }

    return list;
  }, [baseProducts, selectedBrand, onlyInStock, onlyDiscount, priceRange, sortBy]);

  const activeCategoryName = activeCategoryId
    ? EXTRA_CATEGORY_NAMES[activeCategoryId] ||
      CATEGORIES.find((c) => c.id === activeCategoryId)?.name ||
      'Danh mục sản phẩm'
    : 'Tất cả sản phẩm & Kết quả tìm kiếm';

  const hasActiveFilters =
    selectedBrand !== 'Tất cả' ||
    priceRange !== 'all' ||
    onlyInStock ||
    onlyDiscount ||
    sortBy !== 'featured';

  const resetFilters = () => {
    setSelectedBrand('Tất cả');
    setPriceRange('all');
    setOnlyInStock(false);
    setOnlyDiscount(false);
    setSortBy('featured');
    setSelectedBranch(BRANCH_OPTIONS[0]);
  };

  return (
    <section className="catalog-filter-layout">
      {/* Breadcrumb + Heading */}
      <div className="catalog-top-header">
        <button type="button" className="pd-back-btn" onClick={onGoHome}>
          <ArrowLeft size={14} />
          Quay lại Trang chủ
        </button>
        <div className="catalog-title-row">
          <h1>
            {activeCategoryName}
            {subQuery ? ` · ${subQuery}` : ''}
            {searchQuery ? ` · Từ khóa: "${searchQuery}"` : ''}
          </h1>
          <button
            type="button"
            className="mobile-filter-toggle-btn"
            onClick={() => setMobileFilterOpen((v) => !v)}
          >
            <SlidersHorizontal size={15} />
            Bộ lọc tìm kiếm
          </button>
        </div>
      </div>

      {/* Image 3 Style: 2-Column Sidebar Filter + Main Sort Toolbar & Grid */}
      <div className="filter-2col-grid">
        {/* LEFT SIDEBAR: Bộ lọc tìm kiếm */}
        <aside className={`filter-sidebar-card ${mobileFilterOpen ? 'open' : ''}`}>
          <div className="filter-sidebar-head">
            <div className="filter-sidebar-title">
              <SlidersHorizontal size={16} color="#B60000" />
              <span>Bộ lọc tìm kiếm</span>
            </div>
            {hasActiveFilters && (
              <button type="button" className="filter-reset-btn" onClick={resetFilters}>
                <RotateCcw size={12} />
                Đặt lại
              </button>
            )}
          </div>

          {/* Group 1: Danh mục */}
          <div className="filter-acc-group">
            <button
              type="button"
              className="filter-acc-trigger"
              onClick={() => toggleGroup('category')}
            >
              <span>Danh mục</span>
              {openGroups.category ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
            {openGroups.category && (
              <div className="filter-acc-body filter-cat-scroll">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`filter-cat-option ${activeCategoryId === cat.id ? 'active' : ''}`}
                    onClick={() => onSelectCategory(cat.id)}
                  >
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Group 2: Khoảng giá */}
          <div className="filter-acc-group">
            <button
              type="button"
              className="filter-acc-trigger"
              onClick={() => toggleGroup('price')}
            >
              <span>Khoảng giá</span>
              {openGroups.price ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
            {openGroups.price && (
              <div className="filter-acc-body">
                {PRICE_BUCKETS.map((b) => (
                  <label key={b.id} className="filter-check-row">
                    <input
                      type="radio"
                      name="priceBucket"
                      checked={priceRange === b.id}
                      onChange={() => setPriceRange(b.id)}
                    />
                    <span>{b.label}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Group 3: Hãng sản xuất */}
          <div className="filter-acc-group">
            <button
              type="button"
              className="filter-acc-trigger"
              onClick={() => toggleGroup('brand')}
            >
              <span>Thương hiệu ({brands.length})</span>
              {openGroups.brand ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
            {openGroups.brand && (
              <div className="filter-acc-body filter-brand-pills">
                <button
                  type="button"
                  className={`filter-mini-chip ${selectedBrand === 'Tất cả' ? 'active' : ''}`}
                  onClick={() => setSelectedBrand('Tất cả')}
                >
                  Tất cả
                </button>
                {brands.map(([brand, count]) => (
                  <button
                    key={brand}
                    type="button"
                    className={`filter-mini-chip ${selectedBrand === brand ? 'active' : ''}`}
                    onClick={() => setSelectedBrand(brand)}
                  >
                    {brand} <small>({count})</small>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Group 4: Tình trạng & Ưu đãi */}
          <div className="filter-acc-group">
            <button
              type="button"
              className="filter-acc-trigger"
              onClick={() => toggleGroup('status')}
            >
              <span>Tình trạng &amp; Ưu đãi</span>
              {openGroups.status ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
            {openGroups.status && (
              <div className="filter-acc-body">
                <label className="filter-check-row">
                  <input
                    type="checkbox"
                    checked={onlyInStock}
                    onChange={(e) => setOnlyInStock(e.target.checked)}
                  />
                  <span>Chỉ hiện sản phẩm Sẵn hàng</span>
                </label>
                <label className="filter-check-row">
                  <input
                    type="checkbox"
                    checked={onlyDiscount}
                    onChange={(e) => setOnlyDiscount(e.target.checked)}
                  />
                  <span>Đang khuyến mãi / Giảm giá</span>
                </label>
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT MAIN AREA: Image 3 Filter Toolbar + Subcategory Chips + Product Grid */}
        <div className="filter-main-col">
          {/* Image 3 Style Rounded White Filter Bar */}
          <div className="smart-filter-bar">
            <div className="smart-filter-left">
              <span className="smart-filter-count">
                Tìm thấy <strong>{filtered.length}</strong> kết quả
              </span>

              <span className="smart-filter-sep" aria-hidden="true" />

              <label className="smart-toggle-wrap">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                />
                <span className="smart-toggle-track" aria-hidden="true">
                  <span className="smart-toggle-thumb" />
                </span>
                <span>Sẵn hàng</span>
              </label>

              <div className="smart-branch-select-wrap">
                <MapPin size={14} color="#DC2626" />
                <select
                  aria-label="Chọn chi nhánh Tân Hồng Hà"
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                >
                  {BRANCH_OPTIONS.map((br) => (
                    <option key={br} value={br}>
                      {br}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="smart-filter-sort">
              <button
                type="button"
                className={`smart-sort-btn ${sortBy === 'price-asc' ? 'active' : ''}`}
                onClick={() => setSortBy(sortBy === 'price-asc' ? 'featured' : 'price-asc')}
              >
                <ArrowUpNarrowWide size={14} />
                Giá thấp - cao
              </button>
              <button
                type="button"
                className={`smart-sort-btn ${sortBy === 'price-desc' ? 'active' : ''}`}
                onClick={() => setSortBy(sortBy === 'price-desc' ? 'featured' : 'price-desc')}
              >
                <ArrowDownWideNarrow size={14} />
                Giá cao - thấp
              </button>
              <button
                type="button"
                className={`smart-sort-btn ${sortBy === 'discount' ? 'active' : ''}`}
                onClick={() => setSortBy(sortBy === 'discount' ? 'featured' : 'discount')}
              >
                <Percent size={13} />
                Giảm sâu
              </button>
              <button
                type="button"
                className={`smart-sort-btn ${sortBy === 'featured' ? 'active' : ''}`}
                onClick={() => setSortBy('featured')}
              >
                <Sparkles size={13} />
                Nổi bật
              </button>
            </div>
          </div>

          {isOfficeContext && (
            <div className="catalog-filter-chips" style={{ marginBottom: 12 }}>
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
              <button type="button" className="filter-inline-reset" onClick={resetFilters}>
                Đặt lại bộ lọc
              </button>{' '}
              hoặc liên hệ Hotline / Zalo{' '}
              <strong style={{ color: 'var(--ql-red)' }}>0913 383 837</strong>.
            </div>
          ) : (
            <div className="products-catalog-grid filter-products-grid">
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
        </div>
      </div>
    </section>
  );
};
