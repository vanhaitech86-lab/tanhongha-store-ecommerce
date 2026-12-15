import React, { useState, useMemo } from 'react';
import {
  SlidersHorizontal,
  MapPin,
  ArrowUpNarrowWide,
  ArrowDownWideNarrow,
  Percent,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';

const HOME_BRANCHES = [
  'Tất cả chi nhánh Tân Hồng Hà',
  'Trụ sở Hà Nội · Số 10 Hồ Xuân Hương',
  'Chi nhánh Đà Nẵng · 89 Trần Cao Vân',
  'Chi nhánh TP.HCM · 198 Nguyễn Văn Kỉnh',
];

const QUICK_FILTER_CATS = [
  { id: 'all', label: 'Tất cả sản phẩm' },
  { id: 'thiet-bi-van-phong', label: 'Thiết bị văn phòng' },
  { id: 'may-photocopy', label: 'Máy Photocopy' },
  { id: 'may-in', label: 'Máy In Văn Phòng' },
  { id: 'may-huy', label: 'Máy Hủy Tài Liệu' },
  { id: 'may-scan', label: 'Máy Scan' },
  { id: 'may-dem-tien', label: 'Máy In Olivetti' },
  { id: 'laptop-van-phong', label: 'Laptop' },
  { id: 'man-hinh', label: 'Màn Hình' },
];

interface HomeFilterBarProps {
  onApplyFilter: (opts: {
    categoryId?: string | null;
    sort?: string;
    inStock?: boolean;
    branch?: string;
  }) => void;
}

export const HomeFilterBar: React.FC<HomeFilterBarProps> = ({ onApplyFilter }) => {
  const [inStock, setInStock] = useState(false);
  const [branch, setBranch] = useState(HOME_BRANCHES[0]);
  const [activeSort, setActiveSort] = useState<string>('featured');

  const matchingCount = useMemo(() => {
    return inStock ? PRODUCTS.filter((p) => p.stock === 'Còn hàng').length : PRODUCTS.length;
  }, [inStock]);

  const trigger = (overrides?: {
    categoryId?: string | null;
    sort?: string;
    inStock?: boolean;
    branch?: string;
  }) => {
    const nextSort = overrides?.sort ?? activeSort;
    const nextStock = overrides?.inStock ?? inStock;
    const nextBranch = overrides?.branch ?? branch;
    onApplyFilter({
      categoryId: overrides?.categoryId !== undefined ? overrides.categoryId : null,
      sort: nextSort,
      inStock: nextStock,
      branch: nextBranch,
    });
  };

  return (
    <section className="home-filter-strip" aria-label="Bộ lọc tìm kiếm nhanh sản phẩm">
      <div className="home-filter-top-row">
        {/* Left: Bộ lọc tìm kiếm button (matches Image 3 left panel header) */}
        <button
          type="button"
          className="home-filter-open-btn"
          onClick={() => trigger({ categoryId: null })}
        >
          <SlidersHorizontal size={16} />
          <span>Bộ lọc tìm kiếm</span>
          <ChevronRight size={15} className="home-filter-open-arrow" />
        </button>

        {/* Right: Image 3 rounded filter & sort toolbar */}
        <div className="smart-filter-bar home-smart-bar">
          <div className="smart-filter-left">
            <span className="smart-filter-count">
              Tìm thấy <strong>{matchingCount}</strong> kết quả
            </span>
            <span className="smart-filter-sep" aria-hidden="true" />

            <label className="smart-toggle-wrap">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => {
                  const next = e.target.checked;
                  setInStock(next);
                  trigger({ inStock: next });
                }}
              />
              <span className={`smart-toggle-track ${inStock ? 'on' : ''}`}>
                <span className="smart-toggle-thumb" />
              </span>
              <span className="smart-toggle-label">Sẵn hàng</span>
            </label>

            <div className="smart-branch-select-wrap">
              <MapPin size={15} color="#D10A0A" />
              <select
                aria-label="Chọn chi nhánh Tân Hồng Hà"
                value={branch}
                onChange={(e) => {
                  const next = e.target.value;
                  setBranch(next);
                  trigger({ branch: next });
                }}
              >
                {HOME_BRANCHES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="smart-filter-sort">
            <button
              type="button"
              className={`smart-sort-btn ${activeSort === 'price-asc' ? 'active' : ''}`}
              onClick={() => {
                setActiveSort('price-asc');
                trigger({ sort: 'price-asc' });
              }}
            >
              <ArrowUpNarrowWide size={14} />
              <span>Giá thấp - cao</span>
            </button>
            <button
              type="button"
              className={`smart-sort-btn ${activeSort === 'price-desc' ? 'active' : ''}`}
              onClick={() => {
                setActiveSort('price-desc');
                trigger({ sort: 'price-desc' });
              }}
            >
              <ArrowDownWideNarrow size={14} />
              <span>Giá cao - thấp</span>
            </button>
            <button
              type="button"
              className={`smart-sort-btn ${activeSort === 'discount' ? 'active' : ''}`}
              onClick={() => {
                setActiveSort('discount');
                trigger({ sort: 'discount' });
              }}
            >
              <Percent size={14} />
              <span>Giảm sâu</span>
            </button>
            <button
              type="button"
              className={`smart-sort-btn ${activeSort === 'featured' ? 'active' : ''}`}
              onClick={() => {
                setActiveSort('featured');
                trigger({ sort: 'featured' });
              }}
            >
              <Sparkles size={14} />
              <span>Nổi bật</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Category Chips underneath for 1-click filtered catalog browsing */}
      <div className="home-filter-quick-cats">
        <span className="home-filter-quick-label">Lọc nhanh danh mục:</span>
        <div className="home-filter-chips-scroll">
          {QUICK_FILTER_CATS.map((c) => (
            <button
              key={c.id}
              type="button"
              className="home-filter-cat-pill"
              onClick={() => trigger({ categoryId: c.id === 'all' ? null : c.id })}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
