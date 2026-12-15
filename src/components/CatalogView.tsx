import React, { useState, useMemo, useEffect } from 'react';
import { ArrowLeft, SlidersHorizontal } from 'lucide-react';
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
}) => {
  const [selectedBrand, setSelectedBrand] = useState<string>('Tất cả');
  const [priceRange, setPriceRange] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');

  useEffect(() => {
    setSelectedBrand('Tất cả');
  }, [activeCategoryId, subQuery]);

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
    const set = new Set<string>(baseProducts.map((p) => p.brand));
    return ['Tất cả', ...Array.from(set)];
  }, [baseProducts]);

  const filtered = useMemo(() => {
    let list = [...baseProducts];
    if (selectedBrand !== 'Tất cả') {
      list = list.filter((p) => p.brand === selectedBrand);
    }
    if (priceRange === 'under5') list = list.filter((p) => p.price > 0 && p.price < 5000000);
    if (priceRange === '5to15')
      list = list.filter((p) => p.price >= 5000000 && p.price <= 15000000);
    if (priceRange === '15to30')
      list = list.filter((p) => p.price > 15000000 && p.price <= 30000000);
    if (priceRange === 'over30') list = list.filter((p) => p.price > 30000000);

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'discount')
      list.sort((a, b) => (b.discount || 0) - (a.discount || 0));

    return list;
  }, [baseProducts, selectedBrand, priceRange, sortBy]);

  const activeCategoryName = activeCategoryId
    ? EXTRA_CATEGORY_NAMES[activeCategoryId] ||
      CATEGORIES.find((c) => c.id === activeCategoryId)?.name ||
      'Danh mục sản phẩm'
    : 'Kết quả tìm kiếm';

  return (
    <section className="catalog-page-box">
      <div className="catalog-toolbar">
        <div>
          <button
            type="button"
            onClick={onGoHome}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: 'var(--ql-red-light)',
              color: 'var(--ql-red)',
              border: '1px solid #FECACA',
              borderRadius: 6,
              padding: '5px 12px',
              fontWeight: 700,
              fontSize: 12.5,
              marginBottom: 8,
            }}
          >
            <ArrowLeft size={14} />
            Quay lại Trang chủ
          </button>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 900, color: 'var(--ql-ink)' }}>
            {activeCategoryName}
            {subQuery ? ` · ${subQuery}` : ''}
            {searchQuery ? ` · Từ khóa: "${searchQuery}"` : ''}
          </h1>
          <div style={{ fontSize: 12.5, color: 'var(--ql-muted)', marginTop: 3 }}>
            Tìm thấy <strong>{filtered.length}</strong> sản phẩm chính hãng tại Tân Hồng Hà Group
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <SlidersHorizontal size={15} color="#64748B" />
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            style={{
              height: 34,
              borderRadius: 6,
              border: '1px solid var(--ql-line)',
              padding: '0 8px',
              fontSize: 12.5,
              whiteSpace: 'nowrap',
            }}
          >
            <option value="all">Tất cả mức giá</option>
            <option value="under5">Dưới 5 triệu</option>
            <option value="5to15">5 triệu – 15 triệu</option>
            <option value="15to30">15 triệu – 30 triệu</option>
            <option value="over30">Trên 30 triệu</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              height: 34,
              borderRadius: 6,
              border: '1px solid var(--ql-line)',
              padding: '0 8px',
              fontSize: 12.5,
              whiteSpace: 'nowrap',
            }}
          >
            <option value="featured">Sắp xếp: Nổi bật nhất</option>
            <option value="price-asc">Giá: Thấp đến Cao</option>
            <option value="price-desc">Giá: Cao đến Thấp</option>
            <option value="discount">Giảm giá nhiều nhất</option>
          </select>
        </div>
      </div>

      {isOfficeContext && (
        <div className="catalog-filter-chips" style={{ marginBottom: 10 }}>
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

      <div className="catalog-filter-chips">
        {brands.map((brand) => (
          <button
            key={brand}
            type="button"
            className={`filter-chip ${selectedBrand === brand ? 'active' : ''}`}
            onClick={() => setSelectedBrand(brand)}
          >
            {brand}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px 16px', color: 'var(--ql-muted)' }}>
          Không tìm thấy sản phẩm phù hợp. Vui lòng thử từ khóa khác hoặc liên hệ Hotline / Zalo{' '}
          <strong style={{ color: 'var(--ql-red)' }}>{'0913 383 837'}</strong>.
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
