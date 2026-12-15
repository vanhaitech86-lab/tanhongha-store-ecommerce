import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Phone,
  MonitorCog,
  UserCircle2,
  ShoppingCart,
  Menu,
  MapPin,
  PlayCircle,
  Tag,
  ShieldCheck,
  Sparkles,
  Zap,
  Globe,
  Building2,
  FileText,
  Newspaper,
  X,
} from 'lucide-react';
import { COMPANY } from '../data/company';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS, formatVND, getProductsBySidebarCategory } from '../data/products';
import { ActiveModal, Product } from '../types';
import { ProductImage } from './ProductImage';
import { CategoryIcon } from './CategoryIcon';

interface HeaderProps {
  cartCount: number;
  searchQuery: string;
  selectedSearchCategory: string;
  onSearchQueryChange: (q: string) => void;
  onSearchCategoryChange: (catId: string) => void;
  onSearchSubmit: (q?: string, catId?: string) => void;
  onGoHome: () => void;
  onOpenAbout: () => void;
  onSelectCategory: (catId: string, subQuery?: string) => void;
  onSelectProduct: (p: Product) => void;
  onOpenModal: (modal: ActiveModal) => void;
  onScrollToSection: (id: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  searchQuery,
  selectedSearchCategory,
  onSearchQueryChange,
  onSearchCategoryChange,
  onSearchSubmit,
  onGoHome,
  onOpenAbout,
  onSelectCategory,
  onSelectProduct,
  onOpenModal,
  onScrollToSection,
}) => {
  const [isSticky, setIsSticky] = useState(false);
  const [showStickyCategories, setShowStickyCategories] = useState(false);
  const [showMobileCategories, setShowMobileCategories] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsSticky(window.scrollY > 150);
      if (window.scrollY <= 150) setShowStickyCategories(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const suggestions: Product[] = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const pool =
      selectedSearchCategory === 'all'
        ? PRODUCTS
        : getProductsBySidebarCategory(selectedSearchCategory);
    return pool
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [searchQuery, selectedSearchCategory]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    onSearchSubmit();
  };

  return (
    <>
      <header className="site-header">
        {/* Utility Top Bar */}
        <div className="header-topbar">
          <div className="container-1240 header-topbar-inner">
            <div className="topbar-marquee-wrap">
              <span className="pulse-dot" />
              <div className="topbar-marquee">
                <div className="topbar-marquee-track">
                  <span className="topbar-marquee-item">
                    <strong>Tân Hồng Hà Group</strong> · {COMPANY.address} · Hotline/Zalo:{' '}
                    <strong>{COMPANY.primaryHotline}</strong> · Email: <strong>{COMPANY.email}</strong> · Hà Nội · Đà Nẵng · TP.HCM · Từ năm 1996
                  </span>
                  <span className="topbar-marquee-item" aria-hidden="true">
                    <strong>Tân Hồng Hà Group</strong> · {COMPANY.address} · Hotline/Zalo:{' '}
                    <strong>{COMPANY.primaryHotline}</strong> · Email: <strong>{COMPANY.email}</strong> · Hà Nội · Đà Nẵng · TP.HCM · Từ năm 1996
                  </span>
                </div>
              </div>
            </div>
            <div className="topbar-links">
              <button
                type="button"
                className="topbar-link"
                onClick={() => onOpenModal({ type: 'showrooms' })}
              >
                <MapPin size={13} />
                Hệ thống Showroom
              </button>
              <button
                type="button"
                className="topbar-link"
                onClick={() => window.open(COMPANY.socials.youtube, '_blank', 'noopener,noreferrer')}
              >
                <PlayCircle size={13} />
                Video
              </button>
              <button
                type="button"
                className="topbar-link"
                onClick={() => onScrollToSection('flash-sale-block')}
              >
                <Tag size={13} />
                Khuyến Mại
              </button>
              <button
                type="button"
                className="topbar-link"
                onClick={() => onOpenModal({ type: 'warranty' })}
              >
                <ShieldCheck size={13} />
                Tra cứu bảo hành
              </button>
            </div>
          </div>
        </div>

        {/* Main Header Row */}
        <div className="header-main">
          <div className="container-1240 header-main-inner">
            <button
              type="button"
              className="brand-logo-btn"
              onClick={onGoHome}
              title={COMPANY.name}
            >
              <div className="brand-logo-badge">
                <img src={COMPANY.logo} alt="Logo Tân Hồng Hà Group" />
              </div>
              <div className="brand-wordmark">
                <span className="brand-wordmark-title">{COMPANY.shortName}</span>
                <span className="brand-wordmark-sub">Máy Văn Phòng Hàng Đầu VN</span>
              </div>
            </button>

            <div className="header-search-wrap" ref={searchBoxRef}>
              <form className="header-search-form" onSubmit={handleFormSubmit}>
                <select
                  className="header-search-select"
                  value={selectedSearchCategory}
                  onChange={(e) => onSearchCategoryChange(e.target.value)}
                  aria-label="Chọn danh mục tìm kiếm"
                >
                  <option value="all">Tất cả danh mục</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  maxLength={120}
                  className="header-search-input"
                  placeholder="Tìm kiếm sản phẩm (VD: Dell Latitude 7450, HP ProBook, máy photocopy FujiFilm, HP LaserJet...)"
                  value={searchQuery}
                  onFocus={() => setShowSuggestions(true)}
                  onChange={(e) => {
                    onSearchQueryChange(e.target.value);
                    setShowSuggestions(true);
                  }}
                />
                <button type="submit" className="header-search-btn">
                  <Search size={14} />
                  Tìm kiếm
                </button>
              </form>

              {showSuggestions && suggestions.length > 0 && (
                <div className="search-dropdown">
                  {suggestions.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className="search-dropdown-item"
                      onClick={() => {
                        setShowSuggestions(false);
                        onSelectProduct(p);
                      }}
                    >
                      <div className="search-dropdown-thumb">
                        <ProductImage src={p.img} alt={p.name} fallbackKind={p.fallbackKind} />
                      </div>
                      <div className="search-dropdown-info">
                        <div className="search-dropdown-title">{p.name}</div>
                        <div className="search-dropdown-price">
                          {formatVND(p.price)} · Mã: {p.sku}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="header-actions">
              <div className="header-hotline-box">
                <div className="header-action-circle">
                  <Phone size={16} />
                </div>
                <div className="header-hotline-list">
                  {COMPANY.hotlines.map((tel) => (
                    <a key={tel} href={`tel:${tel.replace(/\s+/g, '')}`}>
                      {tel}
                    </a>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="header-action-btn"
                onClick={() => onOpenModal({ type: 'pc-builder' })}
              >
                <div className="header-action-circle">
                  <MonitorCog size={16} />
                </div>
                <div className="header-action-text">
                  <span>Dự toán</span>
                  <strong>Combo VP</strong>
                </div>
              </button>

              <button
                type="button"
                className="header-action-btn"
                onClick={() => onOpenModal({ type: 'auth', mode: 'login' })}
              >
                <div className="header-action-circle">
                  <UserCircle2 size={17} />
                </div>
                <div className="header-action-text">
                  <span>Đăng ký</span>
                  <strong>Đăng nhập</strong>
                </div>
              </button>

              <button
                type="button"
                className="header-cart-btn"
                aria-label="Giỏ hàng"
                onClick={() => onOpenModal({ type: 'cart' })}
              >
                <ShoppingCart size={20} />
                <span className="cart-badge-count">{cartCount}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Quick Nav Strip */}
        <div className="header-bottom-strip">
          <div className="container-1240 header-bottom-inner">
            <button
              type="button"
              className="cat-sidebar-trigger"
              onClick={() => {
                if (window.innerWidth <= 960) {
                  setShowMobileCategories((v) => !v);
                } else {
                  onGoHome();
                }
              }}
            >
              <Menu size={16} />
              DANH MỤC SẢN PHẨM
            </button>

            <div className="quick-nav-list">
              <button
                type="button"
                className="quick-nav-item"
                onClick={onOpenAbout}
              >
                <span className="quick-nav-ico">
                  <Building2 size={13} />
                </span>
                Giới thiệu Công ty Tân Hồng Hà
              </button>
              <button
                type="button"
                className="quick-nav-item"
                onClick={() => onSelectCategory('may-photocopy')}
              >
                <span className="quick-nav-ico">
                  <Sparkles size={13} />
                </span>
                Máy Photocopy
              </button>
              <button
                type="button"
                className="quick-nav-item"
                onClick={() => onSelectCategory('may-in')}
              >
                <span className="quick-nav-ico">
                  <Zap size={13} />
                </span>
                Máy In &amp; Scan
              </button>
              <button
                type="button"
                className="quick-nav-item"
                onClick={() => onSelectCategory('may-huy')}
              >
                <span className="quick-nav-ico">
                  <ShieldCheck size={13} />
                </span>
                Máy Hủy &amp; UPS
              </button>
              <button
                type="button"
                className="quick-nav-item"
                onClick={() => onScrollToSection('flash-sale-block')}
              >
                <span className="quick-nav-ico">
                  <Zap size={13} />
                </span>
                Flash sale
              </button>
              <button
                type="button"
                className="quick-nav-item"
                onClick={() => onOpenModal({ type: 'showrooms' })}
              >
                <span className="quick-nav-ico">
                  <Globe size={13} />
                </span>
                Mua hàng Toàn Quốc
              </button>
              <button
                type="button"
                className="quick-nav-item"
                onClick={() => onOpenModal({ type: 'quick-quote' })}
              >
                <span className="quick-nav-ico">
                  <Building2 size={13} />
                </span>
                Ưu Đãi Doanh Nghiệp
              </button>
              <button
                type="button"
                className="quick-nav-item"
                onClick={() =>
                  onOpenModal({
                    type: 'policy',
                    title: 'Chính sách bán hàng Tân Hồng Hà',
                    body: [
                      'Cam kết 100% sản phẩm chính hãng từ Fujifilm, Fuji Xerox, HP, Dell, Canon, Panasonic, Olivetti với đầy đủ CO/CQ và hóa đơn VAT.',
                      'Hệ thống phân phối & bảo hành ủy quyền tại Hà Nội, Đà Nẵng, TP. Hồ Chí Minh và hỗ trợ tận nơi 64 tỉnh thành.',
                      'Hotline / Zalo tư vấn 24/7: 0913 383 837 · Email: contact@vpsgroup.vn · Chiết khấu ưu đãi riêng cho doanh nghiệp & dự án.',
                    ],
                  })
                }
              >
                <span className="quick-nav-ico">
                  <FileText size={13} />
                </span>
                Chính sách bán hàng
              </button>
              <button
                type="button"
                className="quick-nav-item"
                onClick={() => onScrollToSection('news-block')}
              >
                <span className="quick-nav-ico">
                  <Newspaper size={13} />
                </span>
                Tin tức
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full Category Drawer */}
      {showMobileCategories && (
        <div
          className="mobile-cat-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowMobileCategories(false);
          }}
        >
          <div className="mobile-cat-drawer">
            <div className="mobile-cat-drawer-head">
              <strong>DANH MỤC SẢN PHẨM</strong>
              <button
                type="button"
                aria-label="Đóng danh mục"
                onClick={() => setShowMobileCategories(false)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="mobile-cat-drawer-list">
              {CATEGORIES.map((cat) => (
                <button
                  key={`mob-${cat.id}`}
                  type="button"
                  className="category-sidebar-item"
                  style={{ height: 38, fontSize: 13 }}
                  onClick={() => {
                    setShowMobileCategories(false);
                    onSelectCategory(cat.id);
                  }}
                >
                  <span className="cat-ico">
                    <CategoryIcon iconKey={cat.iconKey} size={15} />
                  </span>
                  <span className="cat-name">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Sticky Scroll Header */}
      {isSticky && (
        <div className="sticky-header">
          <div className="container-1240 sticky-header-inner">
            <button
              type="button"
              className="brand-logo-btn"
              onClick={onGoHome}
            >
              <div className="brand-logo-badge" style={{ width: 36, height: 36, padding: 4 }}>
                <img src={COMPANY.logo} alt="Tân Hồng Hà" />
              </div>
              <span
                className="sticky-brand-name"
                style={{
                  color: 'var(--ql-yellow)',
                  fontWeight: 900,
                  fontSize: 15,
                  letterSpacing: 0.4,
                }}
              >
                {COMPANY.shortName}
              </span>
            </button>

            <div style={{ position: 'relative' }}>
              <button
                type="button"
                className="sticky-cat-btn"
                onClick={() => {
                  if (window.innerWidth <= 960) {
                    setShowMobileCategories((v) => !v);
                  } else {
                    setShowStickyCategories((v) => !v);
                  }
                }}
              >
                <Menu size={15} />
                <span>
                  DANH MỤC<span className="sticky-cat-extra"> SẢN PHẨM</span>
                </span>
              </button>

              {showStickyCategories && (
                <div
                  className="category-sidebar"
                  style={{
                    position: 'absolute',
                    top: '44px',
                    left: 0,
                    zIndex: 210,
                    width: 225,
                  }}
                >
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className="category-sidebar-item"
                      onClick={() => {
                        setShowStickyCategories(false);
                        onSelectCategory(cat.id);
                      }}
                    >
                      <span className="cat-ico">
                        <CategoryIcon iconKey={cat.iconKey} size={14} />
                      </span>
                      <span className="cat-name">{cat.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              className="header-search-form"
              style={{ flex: 1, height: 36 }}
              onSubmit={handleFormSubmit}
            >
              <input
                type="text"
                className="header-search-input"
                placeholder="Tìm kiếm sản phẩm..."
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
              />
              <button type="submit" className="header-search-btn" aria-label="Tìm kiếm">
                <Search size={14} />
                <span className="sticky-search-label">Tìm kiếm</span>
              </button>
            </form>

            <div className="header-hotline-box" style={{ fontSize: 11.5 }}>
              <Phone size={15} />
              <strong>{COMPANY.primaryHotline}</strong>
            </div>

            <button
              type="button"
              className="header-action-btn"
              onClick={() => onOpenModal({ type: 'pc-builder' })}
            >
              <MonitorCog size={16} />
              <span style={{ fontSize: 11.5, fontWeight: 700 }}>Combo VP</span>
            </button>

            <button
              type="button"
              className="header-cart-btn"
              style={{ width: 38, height: 36 }}
              onClick={() => onOpenModal({ type: 'cart' })}
            >
              <ShoppingCart size={18} />
              <span className="cart-badge-count">{cartCount}</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
