import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Search,
  Phone,
  MonitorCog,
  UserCircle2,
  ShoppingCart,
  Menu,
  MapPin,
  Gift,
  Info,
  Headphones,
  Newspaper,
  ShoppingBag,
  Building2,
  X,
  CheckCircle2,
  BadgeDollarSign,
  Truck,
  Award,
  CreditCard,
  Flame,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY } from '../data/company';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS, formatVND, getProductsBySidebarCategory } from '../data/products';
import { ActiveModal, Product } from '../types';
import { ProductImage } from './ProductImage';
import { CategoryIcon } from './CategoryIcon';

interface HeaderProps {
  products?: Product[];
  cartCount: number;
  searchQuery: string;
  selectedSearchCategory: string;
  onSearchQueryChange: (q: string) => void;
  onSearchCategoryChange: (catId: string) => void;
  onSearchSubmit: (q?: string, catId?: string) => void;
  onGoHome: () => void;
  onOpenAbout: () => void;
  onOpenAdmin: () => void;
  onSelectCategory: (catId: string, subQuery?: string) => void;
  onSelectProduct: (p: Product) => void;
  onOpenModal: (modal: ActiveModal) => void;
  onScrollToSection: (id: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  products = PRODUCTS,
  cartCount,
  searchQuery,
  selectedSearchCategory,
  onSearchQueryChange,
  onSearchCategoryChange,
  onSearchSubmit,
  onGoHome,
  onOpenAbout,
  onOpenAdmin,
  onSelectCategory,
  onSelectProduct,
  onOpenModal,
  onScrollToSection,
}) => {
  const [isSticky, setIsSticky] = useState(false);
  const [showNavMenu, setShowNavMenu] = useState(false);
  const [hoveredCatId, setHoveredCatId] = useState<string | null>(null);
  const [showStickyCategories, setShowStickyCategories] = useState(false);
  const [showMobileCategories, setShowMobileCategories] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsSticky(window.scrollY > 170);
      if (window.scrollY <= 170) setShowStickyCategories(false);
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
        ? products
        : getProductsBySidebarCategory(selectedSearchCategory, products);
    return pool
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [searchQuery, selectedSearchCategory, products]);

  const hoveredCat = CATEGORIES.find((c) => c.id === hoveredCatId) || null;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    onSearchSubmit();
  };

  return (
    <>
      <header className="site-header">
        {/* Continuous Marquee Announcement Ticker (TOP) */}
        <div className="header-topbar">
          <div className="container-1240 header-topbar-inner">
            <div className="topbar-marquee-wrap" style={{ width: '100%' }}>
              <span className="pulse-dot" />
              <div className="topbar-marquee">
                <div className="topbar-marquee-track">
                  <span className="topbar-marquee-item">
                    <strong>Tân Hồng Hà Group</strong> · {COMPANY.address} · Hotline/Zalo:{' '}
                    <strong>{COMPANY.primaryHotline}</strong> · Email: <strong>{COMPANY.email}</strong> · Hà Nội · Đà Nẵng · TP.HCM · Hơn 30 năm uy tín từ 1996
                  </span>
                  <span className="topbar-marquee-item" aria-hidden="true">
                    <strong>Tân Hồng Hà Group</strong> · {COMPANY.address} · Hotline/Zalo:{' '}
                    <strong>{COMPANY.primaryHotline}</strong> · Email: <strong>{COMPANY.email}</strong> · Hà Nội · Đà Nẵng · TP.HCM · Hơn 30 năm uy tín từ 1996
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Image 1 Style: Royal Utility Navigation Bar (BELOW Marquee Ticker) */}
        <div className="header-utility-bar">
          <div className="container-1240 header-utility-inner">
            <nav className="header-utility-links" aria-label="Tiện ích nhanh">
              <button
                type="button"
                className="utility-bar-item"
                onClick={() => onOpenModal({ type: 'showrooms' })}
              >
                <MapPin size={14} />
                <span>HỆ THỐNG SHOWROOM</span>
              </button>
              <span className="utility-bar-sep" aria-hidden="true">|</span>
              <button
                type="button"
                className="utility-bar-item"
                onClick={() => onOpenModal({ type: 'quick-quote' })}
              >
                <ShoppingBag size={14} />
                <span>MUA HÀNG ONLINE</span>
              </button>
              <span className="utility-bar-sep" aria-hidden="true">|</span>
              <button
                type="button"
                className="utility-bar-item"
                onClick={() => onScrollToSection('flash-sale-block')}
              >
                <Gift size={14} />
                <span>KHUYẾN MÃI</span>
              </button>
              <span className="utility-bar-sep" aria-hidden="true">|</span>
              <button
                type="button"
                className="utility-bar-item"
                onClick={() => onOpenModal({ type: 'warranty' })}
              >
                <Info size={14} />
                <span>TRUNG TÂM DỊCH VỤ</span>
              </button>
              <span className="utility-bar-sep" aria-hidden="true">|</span>
              <button
                type="button"
                className="utility-bar-item"
                onClick={() => onOpenModal({ type: 'showrooms' })}
              >
                <Headphones size={14} />
                <span>TỔNG ĐÀI HỖ TRỢ</span>
              </button>
              <span className="utility-bar-sep" aria-hidden="true">|</span>
              <button
                type="button"
                className="utility-bar-item"
                onClick={() => onScrollToSection('news-block')}
              >
                <Newspaper size={14} />
                <span>24H CÔNG NGHỆ</span>
              </button>
              <span className="utility-bar-sep" aria-hidden="true">|</span>
              <button
                type="button"
                className="utility-bar-item"
                onClick={onOpenAbout}
              >
                <Building2 size={14} />
                <span>GIỚI THIỆU TÂN HỒNG HÀ</span>
              </button>
            </nav>

            <div className="header-utility-auth">
              <button
                type="button"
                className="utility-admin-pill"
                onClick={onOpenAdmin}
                title="Mở Cổng Quản trị Website & CRM Tân Hồng Hà"
              >
                <ShieldCheck size={13} />
                <span>QUẢN TRỊ &amp; CRM</span>
              </button>
              <span className="utility-bar-sep" aria-hidden="true">|</span>
              <UserCircle2 size={15} />
              <button
                type="button"
                className="utility-auth-link"
                onClick={() => onOpenModal({ type: 'auth', mode: 'register' })}
              >
                ĐĂNG KÝ
              </button>
              <span className="utility-bar-sep" aria-hidden="true">|</span>
              <button
                type="button"
                className="utility-auth-link"
                onClick={() => onOpenModal({ type: 'auth', mode: 'login' })}
              >
                ĐĂNG NHẬP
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
                  placeholder="Tìm kiếm sản phẩm (VD: Máy Photocopy HP, HP Laser 108w, Máy hủy HP, Máy in Olivetti...)"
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

        {/* Bottom Trust & Category Bar */}
        <div
          className="header-bottom-strip header-trust-strip"
          onMouseLeave={() => {
            setShowNavMenu(false);
            setHoveredCatId(null);
          }}
        >
          <div className="container-1240 header-trust-inner">
            <div
              className="cat-dropdown-anchor"
              onMouseEnter={() => {
                if (window.innerWidth > 960) setShowNavMenu(true);
              }}
            >
              <button
                type="button"
                className="cat-sidebar-trigger cat-trigger-modern"
                onClick={() => {
                  if (window.innerWidth <= 960) {
                    setShowMobileCategories((v) => !v);
                  } else {
                    setShowNavMenu((v) => !v);
                  }
                }}
              >
                <Menu size={17} />
                <span>DANH MỤC SẢN PHẨM</span>
              </button>

              {/* Floating Desktop Category Dropdown + Glassmorphic Mega Menu */}
              <AnimatePresence>
                {showNavMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    className="header-floating-cat-wrap"
                    onMouseLeave={() => {
                      setShowNavMenu(false);
                      setHoveredCatId(null);
                    }}
                  >
                    <aside className="category-sidebar header-dropdown-sidebar img2-category-list" aria-label="Danh mục sản phẩm">
                      {CATEGORIES.map((cat, idx) => {
                        const isActiveRow = hoveredCatId ? hoveredCatId === cat.id : idx === 0;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            className={`category-sidebar-item header-dd-item img2-cat-item ${isActiveRow ? 'active' : ''}`}
                            onMouseEnter={() => setHoveredCatId(cat.id)}
                            onClick={() => {
                              setShowNavMenu(false);
                              setHoveredCatId(null);
                              onSelectCategory(cat.id);
                            }}
                          >
                            <span className="cat-ico">
                              <CategoryIcon iconKey={cat.iconKey} size={16} />
                            </span>
                            <span className="cat-name">{cat.name}</span>
                          </button>
                        );
                      })}
                    </aside>

                    {hoveredCat && (
                      <div className="mega-menu-panel mega-menu-glass header-dd-megamenu">
                        {hoveredCat.megaMenu.map((col) => (
                          <div key={col.title}>
                            <h4 className="mega-col-title">
                              {col.title}
                              {col.isNew && <span className="badge-new-pill">HOT</span>}
                            </h4>
                            <ul className="mega-col-list">
                              {col.links.map((lk) => (
                                <li key={lk.label}>
                                  <button
                                    type="button"
                                    className="mega-col-link"
                                    onClick={() => {
                                      setShowNavMenu(false);
                                      setHoveredCatId(null);
                                      onSelectCategory(lk.catId || hoveredCat.id, lk.query);
                                    }}
                                  >
                                    {lk.label}
                                    {lk.isNew && <span className="badge-new-pill">NEW</span>}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Center 5 Trust Commitments */}
            <div className="header-trust-badges">
              <button type="button" className="trust-badge-item" onClick={onOpenAbout}>
                <CheckCircle2 size={16} color="#FFEF00" />
                <span>100% chính hãng</span>
              </button>
              <button
                type="button"
                className="trust-badge-item"
                onClick={() => onOpenModal({ type: 'quick-quote' })}
              >
                <BadgeDollarSign size={16} color="#FFEF00" />
                <span>Giá ưu đãi</span>
              </button>
              <button
                type="button"
                className="trust-badge-item"
                onClick={() => onOpenModal({ type: 'showrooms' })}
              >
                <Truck size={16} color="#FFEF00" />
                <span>Miễn phí vận chuyển</span>
              </button>
              <button
                type="button"
                className="trust-badge-item"
                onClick={() => onOpenModal({ type: 'warranty' })}
              >
                <Award size={16} color="#FFEF00" />
                <span>Bảo hành nơi sử dụng</span>
              </button>
              <button
                type="button"
                className="trust-badge-item"
                onClick={() => onOpenModal({ type: 'showrooms' })}
              >
                <CreditCard size={16} color="#FFEF00" />
                <span>Thanh toán linh hoạt</span>
              </button>
            </div>

            {/* Right Angled Deal CTA */}
            <button
              type="button"
              className="header-deal-cta"
              onClick={() => onScrollToSection('flash-sale-block')}
            >
              <Flame size={15} fill="#FFEF00" color="#FFEF00" />
              <span>DEAL GIỜ VÀNG ({PRODUCTS.length})</span>
            </button>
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
              <button
                type="button"
                className="category-sidebar-item"
                style={{ height: 38, fontSize: 13, fontWeight: 800, color: '#1D4ED8' }}
                onClick={() => {
                  setShowMobileCategories(false);
                  onOpenAdmin();
                }}
              >
                <span className="cat-ico">
                  <ShieldCheck size={15} />
                </span>
                <span className="cat-name">Cổng Quản trị &amp; CRM Tân Hồng Hà</span>
              </button>
              <button
                type="button"
                className="category-sidebar-item"
                style={{ height: 38, fontSize: 13, fontWeight: 800, color: 'var(--ql-red)' }}
                onClick={() => {
                  setShowMobileCategories(false);
                  onOpenAbout();
                }}
              >
                <span className="cat-ico">
                  <Building2 size={15} />
                </span>
                <span className="cat-name">Giới thiệu Công ty Tân Hồng Hà</span>
              </button>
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
            <button type="button" className="brand-logo-btn" onClick={onGoHome}>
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
                    width: 248,
                    maxHeight: '75vh',
                    overflowY: 'auto',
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
                maxLength={120}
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
