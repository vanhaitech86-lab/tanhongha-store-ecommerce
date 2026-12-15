import React, { useState, useRef, useEffect } from 'react';
import {
  Filter,
  ChevronDown,
  Package,
  Sparkles,
  ArrowUpNarrowWide,
  ArrowDownWideNarrow,
  Search,
  X,
} from 'lucide-react';

export interface FilterCriteria {
  brand: string;
  priceBucket: string;
  cpu: string;
  vga: string;
  ram: string;
  ssd: string;
  hdd: string;
  os: string;
  inStock: boolean;
  sortBy: string;
  minPrice: string;
  maxPrice: string;
}

export const DEFAULT_FILTER_CRITERIA: FilterCriteria = {
  brand: '',
  priceBucket: '',
  cpu: '',
  vga: '',
  ram: '',
  ssd: '',
  hdd: '',
  os: '',
  inStock: false,
  sortBy: 'featured',
  minPrice: '',
  maxPrice: '',
};

export const PRICE_BUCKET_OPTIONS = [
  { id: 'under2', label: 'Dưới 2 triệu' },
  { id: '2to5', label: '2 triệu – 5 triệu' },
  { id: '5to15', label: '5 triệu – 15 triệu' },
  { id: '15to30', label: '15 triệu – 30 triệu' },
  { id: 'over30', label: 'Trên 30 triệu' },
];

const SPEC_FILTER_GROUPS: {
  key: 'cpu' | 'vga' | 'ram' | 'ssd' | 'hdd' | 'os';
  label: string;
  options: { id: string; label: string }[];
}[] = [
  {
    key: 'cpu',
    label: 'CPU',
    options: [
      { id: 'ultra', label: 'Intel Core Ultra / i7' },
      { id: 'i5', label: 'Intel Core i5 / i3' },
      { id: 'ryzen', label: 'AMD Ryzen' },
      { id: 'apple-m', label: 'Apple M-Series' },
      { id: 'highspeed', label: 'Tốc độ in/photo cao' },
    ],
  },
  {
    key: 'vga',
    label: 'VGA',
    options: [
      { id: 'rtx', label: 'NVIDIA GeForce RTX' },
      { id: 'radeon', label: 'AMD Radeon' },
      { id: 'integrated', label: 'Đồ họa tích hợp (Intel/Apple)' },
    ],
  },
  {
    key: 'ram',
    label: 'RAM',
    options: [
      { id: '8gb', label: '8GB' },
      { id: '16gb', label: '16GB' },
      { id: '32gb', label: '32GB trở lên' },
    ],
  },
  {
    key: 'ssd',
    label: 'SSD',
    options: [
      { id: '256gb', label: '256GB SSD' },
      { id: '512gb', label: '512GB SSD' },
      { id: '1tb', label: '1TB SSD trở lên' },
    ],
  },
  {
    key: 'hdd',
    label: 'HDD',
    options: [
      { id: '1tb', label: '1TB HDD / Lưu trữ' },
      { id: '2tb', label: '2TB trở lên / NAS' },
      { id: 'tray', label: 'Khay giấy A3 / A4 lớn' },
    ],
  },
  {
    key: 'os',
    label: 'OS',
    options: [
      { id: 'win11', label: 'Windows 11 Bản Quyền' },
      { id: 'macos', label: 'macOS' },
      { id: 'wifi', label: 'Kết nối WiFi / Mạng LAN' },
    ],
  },
];

export function parseVndInput(raw: string): number | null {
  const clean = raw.trim().toLowerCase().replace(/[\s.,đd]/g, '');
  if (!clean) return null;
  if (clean.endsWith('tr')) {
    const n = parseFloat(clean.slice(0, -2));
    return Number.isFinite(n) ? Math.round(n * 1_000_000) : null;
  }
  const n = parseInt(clean, 10);
  if (!Number.isFinite(n) || n < 0) return null;
  // Nếu khách nhập số nhỏ kiểu "5" đến "500" -> hiểu là triệu VNĐ
  if (n > 0 && n <= 500) return n * 1_000_000;
  return n;
}

interface SmartFilterPanelProps {
  title: string;
  resultCount: number;
  brands: [string, number][];
  criteria: FilterCriteria;
  onChange: (next: FilterCriteria) => void;
  onReset: () => void;
}

export const SmartFilterPanel: React.FC<SmartFilterPanelProps> = ({
  title,
  resultCount,
  brands,
  criteria,
  onChange,
  onReset,
}) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [minDraft, setMinDraft] = useState(criteria.minPrice);
  const [maxDraft, setMaxDraft] = useState(criteria.maxPrice);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMinDraft(criteria.minPrice);
    setMaxDraft(criteria.maxPrice);
  }, [criteria.minPrice, criteria.maxPrice]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const update = (patch: Partial<FilterCriteria>) => {
    onChange({ ...criteria, ...patch });
  };

  const handleApplyPriceRange = (e: React.FormEvent) => {
    e.preventDefault();
    onChange({
      ...criteria,
      priceBucket: '',
      minPrice: minDraft.trim(),
      maxPrice: maxDraft.trim(),
    });
  };

  const activeCount = [
    criteria.brand,
    criteria.priceBucket,
    criteria.cpu,
    criteria.vga,
    criteria.ram,
    criteria.ssd,
    criteria.hdd,
    criteria.os,
    criteria.minPrice || criteria.maxPrice ? 'range' : '',
    criteria.inStock ? 'stock' : '',
  ].filter(Boolean).length;

  const activePriceLabel =
    PRICE_BUCKET_OPTIONS.find((p) => p.id === criteria.priceBucket)?.label || '';

  return (
    <div className="af-filter-system" ref={wrapRef}>
      {/* CARD 1: BỘ LỌC (Exact Image 3 Style) */}
      <div className="af-filter-box">
        <div className="af-filter-head">
          <h2 className="af-filter-title">BỘ LỌC</h2>
          {activeCount > 0 && (
            <button
              type="button"
              className="af-clear-all-btn"
              onClick={() => {
                setOpenMenu(null);
                onReset();
              }}
            >
              <X size={13} />
              Xóa bộ lọc ({activeCount})
            </button>
          )}
        </div>

        <div className="af-filter-pills-row">
          {/* Pill 1: Bộ lọc */}
          <button
            type="button"
            className={`af-dd-btn af-dd-main-btn ${activeCount > 0 ? 'active' : ''}`}
            onClick={() => {
              if (activeCount > 0) onReset();
              else setOpenMenu((m) => (m === 'brand' ? null : 'brand'));
            }}
            title={activeCount > 0 ? 'Bấm để xóa nhanh bộ lọc' : 'Mở bộ lọc sản phẩm'}
          >
            <Filter size={13} fill="currentColor" />
            <span>Bộ lọc{activeCount > 0 ? ` (${activeCount})` : ''}</span>
          </button>

          {/* Pill 2: Hãng */}
          <div className="af-dd-wrap">
            <button
              type="button"
              className={`af-dd-btn ${criteria.brand ? 'active' : ''} ${openMenu === 'brand' ? 'open' : ''}`}
              onClick={() => setOpenMenu((m) => (m === 'brand' ? null : 'brand'))}
            >
              <span>{criteria.brand ? `Hãng: ${criteria.brand}` : 'Hãng'}</span>
              <ChevronDown size={13} className="af-dd-caret" />
            </button>
            {openMenu === 'brand' && (
              <div className="af-dd-popover af-dd-popover-wide">
                <button
                  type="button"
                  className={`af-pop-chip ${!criteria.brand ? 'active' : ''}`}
                  onClick={() => {
                    update({ brand: '' });
                    setOpenMenu(null);
                  }}
                >
                  Tất cả hãng
                </button>
                {brands.map(([b, cnt]) => (
                  <button
                    key={b}
                    type="button"
                    className={`af-pop-chip ${criteria.brand === b ? 'active' : ''}`}
                    onClick={() => {
                      update({ brand: criteria.brand === b ? '' : b });
                      setOpenMenu(null);
                    }}
                  >
                    {b} <small>({cnt})</small>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Pill 3: Giá */}
          <div className="af-dd-wrap">
            <button
              type="button"
              className={`af-dd-btn ${criteria.priceBucket ? 'active' : ''} ${openMenu === 'price' ? 'open' : ''}`}
              onClick={() => setOpenMenu((m) => (m === 'price' ? null : 'price'))}
            >
              <span>{activePriceLabel || 'Giá'}</span>
              <ChevronDown size={13} className="af-dd-caret" />
            </button>
            {openMenu === 'price' && (
              <div className="af-dd-popover">
                <button
                  type="button"
                  className={`af-pop-chip ${!criteria.priceBucket ? 'active' : ''}`}
                  onClick={() => {
                    update({ priceBucket: '', minPrice: '', maxPrice: '' });
                    setOpenMenu(null);
                  }}
                >
                  Tất cả mức giá
                </button>
                {PRICE_BUCKET_OPTIONS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`af-pop-chip ${criteria.priceBucket === p.id ? 'active' : ''}`}
                    onClick={() => {
                      update({
                        priceBucket: criteria.priceBucket === p.id ? '' : p.id,
                        minPrice: '',
                        maxPrice: '',
                      });
                      setOpenMenu(null);
                    }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Pills 4..9: CPU, VGA, RAM, SSD, HDD, OS */}
          {SPEC_FILTER_GROUPS.map((grp) => {
            const val = criteria[grp.key];
            const activeOpt = grp.options.find((o) => o.id === val);
            return (
              <div className="af-dd-wrap" key={grp.key}>
                <button
                  type="button"
                  className={`af-dd-btn ${val ? 'active' : ''} ${openMenu === grp.key ? 'open' : ''}`}
                  onClick={() => setOpenMenu((m) => (m === grp.key ? null : grp.key))}
                >
                  <span>{activeOpt ? `${grp.label}: ${activeOpt.label}` : grp.label}</span>
                  <ChevronDown size={13} className="af-dd-caret" />
                </button>
                {openMenu === grp.key && (
                  <div className="af-dd-popover">
                    <button
                      type="button"
                      className={`af-pop-chip ${!val ? 'active' : ''}`}
                      onClick={() => {
                        update({ [grp.key]: '' } as Partial<FilterCriteria>);
                        setOpenMenu(null);
                      }}
                    >
                      Tất cả {grp.label}
                    </button>
                    {grp.options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className={`af-pop-chip ${val === opt.id ? 'active' : ''}`}
                        onClick={() => {
                          update({ [grp.key]: val === opt.id ? '' : opt.id } as Partial<FilterCriteria>);
                          setOpenMenu(null);
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* CARD 2: COUNT + SORT BUTTONS + MIN/MAX PRICE SEARCH (Exact Image 3 Style) */}
      <div className="af-sort-bar">
        <div className="af-sort-left">
          <div className="af-result-heading">
            <strong>{resultCount}</strong> {title}
          </div>

          <select
            className="af-sort-select"
            aria-label="Sắp xếp theo"
            value={criteria.sortBy}
            onChange={(e) => update({ sortBy: e.target.value })}
          >
            <option value="featured">Sắp xếp theo</option>
            <option value="newest">Mới nhất</option>
            <option value="price-asc">Giá tăng dần</option>
            <option value="price-desc">Giá giảm dần</option>
            <option value="discount">Giảm sâu nhất</option>
          </select>

          <button
            type="button"
            className={`af-sort-pill ${criteria.inStock ? 'active' : ''}`}
            onClick={() => update({ inStock: !criteria.inStock })}
          >
            <Package size={14} />
            <span>Còn hàng</span>
          </button>

          <button
            type="button"
            className={`af-sort-pill ${criteria.sortBy === 'newest' ? 'active' : ''}`}
            onClick={() =>
              update({ sortBy: criteria.sortBy === 'newest' ? 'featured' : 'newest' })
            }
          >
            <Sparkles size={14} />
            <span>Mới nhất</span>
          </button>

          <button
            type="button"
            className={`af-sort-pill ${criteria.sortBy === 'price-asc' ? 'active' : ''}`}
            onClick={() =>
              update({ sortBy: criteria.sortBy === 'price-asc' ? 'featured' : 'price-asc' })
            }
          >
            <ArrowUpNarrowWide size={14} />
            <span>Giá tăng dần</span>
          </button>

          <button
            type="button"
            className={`af-sort-pill ${criteria.sortBy === 'price-desc' ? 'active' : ''}`}
            onClick={() =>
              update({ sortBy: criteria.sortBy === 'price-desc' ? 'featured' : 'price-desc' })
            }
          >
            <ArrowDownWideNarrow size={14} />
            <span>Giá giảm dần</span>
          </button>
        </div>

        <form className="af-price-range-form" onSubmit={handleApplyPriceRange}>
          <input
            type="text"
            inputMode="numeric"
            className="af-price-input"
            placeholder="Giá thấp nhất"
            aria-label="Giá thấp nhất"
            value={minDraft}
            onChange={(e) => setMinDraft(e.target.value)}
          />
          <input
            type="text"
            inputMode="numeric"
            className="af-price-input"
            placeholder="Giá cao nhất"
            aria-label="Giá cao nhất"
            value={maxDraft}
            onChange={(e) => setMaxDraft(e.target.value)}
          />
          <button
            type="submit"
            className="af-price-search-btn"
            aria-label="Lọc theo khoảng giá"
            title="Áp dụng lọc theo khoảng giá"
          >
            <Search size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};
