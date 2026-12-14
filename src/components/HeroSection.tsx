import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Gift,
  ShieldCheck,
  Truck,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { COMPANY } from '../data/company';
import { CategoryIcon } from './CategoryIcon';

interface HeroSectionProps {
  onSelectCategory: (catId: string, subQuery?: string) => void;
}

const HERO_SLIDES = [
  {
    id: 'thh-group',
    badge: 'TẬP ĐOÀN ĐẦU TƯ TÂN HỒNG HÀ (THH) · HƠN 30 NĂM UY TÍN TỪ 1996',
    titleLine1: 'TÂN HỒNG HÀ GROUP',
    titleLine2: 'CHUNG TAY DỰNG XÂY ĐẲNG CẤP',
    bg: 'radial-gradient(circle at 80% 30%, rgba(255, 239, 0, 0.2), transparent 50%), linear-gradient(125deg, #0C2F6C 0%, #820000 48%, #B60000 100%)',
    perks: [
      { label: 'MÁY VĂN PHÒNG HÀNG ĐẦU VN', sub: 'Fujifilm · Fuji Xerox · HP · Canon · Olivetti', value: 'TỪ 1996' },
      { label: 'HỆ THỐNG PHÂN PHỐI 3 MIỀN', sub: 'Hà Nội · Đà Nẵng · TP. Hồ Chí Minh', value: '64 TỈNH' },
      { label: '50+ KỸ SƯ CHỨNG NHẬN HÃNG', sub: 'Bảo hành ủy quyền & bảo trì tận nơi', value: 'TẬN TÂM' },
      { label: 'TOP 500 FAST500 · SAO SÁNG', sub: '2.000+ đại lý & 10.000+ KH dịch vụ', value: '1900 96 96 35' },
    ],
    ctaLabel: 'Khám phá Thiết bị Văn phòng',
    actionCat: 'thiet-bi-van-phong',
  },
  {
    id: 'office-print',
    badge: 'NHÀ PHÂN PHỐI CHÍNH THỨC FUJIFILM · FUJI XEROX · HP · OLIVETTI',
    titleLine1: 'MÁY PHOTOCOPY & IN',
    titleLine2: 'GIẢI PHÁP DOANH NGHIỆP',
    bg: 'radial-gradient(circle at 78% 35%, rgba(255, 239, 0, 0.2), transparent 52%), linear-gradient(125deg, #820000 0%, #B60000 52%, #0C2F6C 100%)',
    perks: [
      { label: 'HP MANAGED E731DN / E826DN', sub: 'In/Copy/Scan A3 bảo mật doanh nghiệp', value: 'CHÍNH HÃNG' },
      { label: 'FUJIFILM APEOS & S2520 CPS', sub: 'Tốc độ 25–55 bản/phút, DADF + Duplex', value: 'SẴN HÀNG' },
      { label: 'MÁY IN LASER & OLIVETTI PR2+', sub: 'HP 4003dn · M236dw · Canon LBP 2900', value: 'GIÁ ĐẠI LÝ' },
      { label: 'ĐẦY ĐỦ CHỨNG TỪ CO/CQ & VAT', sub: 'Chiết khấu cao cho cơ quan & dự án', value: '0562 646 634' },
    ],
    ctaLabel: 'Xem Máy Photocopy & Máy In',
    actionCat: 'may-photocopy',
  },
  {
    id: 'laptop-ai',
    badge: 'GIẢI PHÁP CÔNG NGHỆ THÔNG TIN · AI PC DOANH NGHIỆP 2026',
    titleLine1: 'DELL LATITUDE & HP',
    titleLine2: 'ELITEBOOK · PROBOOK AI',
    bg: 'radial-gradient(circle at 75% 40%, rgba(56, 189, 248, 0.22), transparent 55%), linear-gradient(125deg, #0C2F6C 0%, #1E293B 50%, #B60000 100%)',
    perks: [
      { label: 'DELL LATITUDE 7450 ULTRA 7', sub: 'RAM 32GB · SSD 512GB · BH 3 năm', value: 'DOANH NHÂN' },
      { label: 'HP ELITEBOOK ULTRA & 640 G11', sub: 'Copilot+ AI 45 TOPS · MIL-STD-810H', value: 'MỚI 2026' },
      { label: 'HP PROBOOK 440 G11 & 240 G10', sub: 'Trang bị đồng bộ cho nhân sự, kế toán', value: 'CO/CQ + VAT' },
      { label: 'TƯ VẤN DỰ ÁN CNTT TOÀN QUỐC', sub: 'Cài đặt, đồng bộ hệ thống theo yêu cầu', value: '1900 96 96 35' },
    ],
    ctaLabel: 'Xem ngay Laptop Doanh Nghiệp',
    actionCat: 'laptop-van-phong',
  },
  {
    id: 'service-rental',
    badge: 'TRIẾT LÝ PHỤC VỤ: DỊCH VỤ TẬN TÂM · KHÁCH HÀNG LÀ CUỘC SỐNG',
    titleLine1: 'CHO THUÊ & BẢO TRÌ',
    titleLine2: 'MÁY VĂN PHÒNG TOÀN PHẦN',
    bg: 'radial-gradient(circle at 75% 40%, rgba(182, 0, 0, 0.45), transparent 60%), linear-gradient(125deg, #090D16 0%, #0C2F6C 52%, #820000 100%)',
    perks: [
      { label: 'CHO THUÊ MÁY PHOTOCOPY MÀU', sub: 'Phục vụ Đại sứ quán, FDI, doanh nghiệp', value: 'TRỌN GÓI' },
      { label: 'BẢO TRÌ TOÀN PHẦN & KHẨN CẤP', sub: 'Có sẵn thiết bị thay thế khi xử lý', value: 'SIÊU TỐC' },
      { label: 'VẬT TƯ MỰC & LINH KIỆN HÃNG', sub: 'FujiFilm · Xerox · Panasonic · Katun', value: 'GIẢM 5%' },
      { label: 'TRUNG THỰC - TAY NGHỀ GIỎI', sub: 'Đội ngũ 50+ kỹ sư chứng nhận chính hãng', value: 'SỐ 1 VN' },
    ],
    ctaLabel: 'Xem Dịch Vụ Cho Thuê & Bảo Trì',
    actionCat: 'cho-thue',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectCategory,
}) => {
  const [hoveredCatId, setHoveredCatId] = useState<string | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(t);
  }, []);

  const hoveredCat = CATEGORIES.find((c) => c.id === hoveredCatId) || null;
  const slide = HERO_SLIDES[slideIdx];

  return (
    <>
      <section
        className="hero-grid"
        onMouseLeave={() => setHoveredCatId(null)}
      >
        {/* Left 22-item Category Sidebar */}
        <aside className="category-sidebar" aria-label="Danh mục sản phẩm">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`category-sidebar-item ${hoveredCatId === cat.id ? 'active' : ''}`}
              onMouseEnter={() => setHoveredCatId(cat.id)}
              onMouseMove={() => {
                if (hoveredCatId !== cat.id) setHoveredCatId(cat.id);
              }}
              onClick={() => onSelectCategory(cat.id)}
            >
              <span className="cat-ico">
                <CategoryIcon iconKey={cat.iconKey} size={14} />
              </span>
              <span className="cat-name">{cat.name}</span>
            </button>
          ))}
        </aside>

        {/* Mega Menu Panel on Hover */}
        {hoveredCat && (
          <div
            className="mega-menu-panel"
            onMouseEnter={() => setHoveredCatId(hoveredCat.id)}
            onMouseLeave={() => setHoveredCatId(null)}
          >
            {hoveredCat.megaMenu.map((col) => (
              <div key={col.title}>
                <h4 className="mega-col-title">
                  {col.title}
                  {col.isNew && <span className="badge-new-pill">NEW</span>}
                </h4>
                <ul className="mega-col-list">
                  {col.links.map((lk) => (
                    <li key={lk.label}>
                      <button
                        type="button"
                        className="mega-col-link"
                        onClick={() => {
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

        {/* Right Hero Banners Container */}
        <div className="hero-banners-area">
          <div className="hero-top-row">
            {/* Center Main Carousel + Dots */}
            <div>
              <div className="hero-slider-box">
                <div className="hero-slide" style={{ background: slide.bg }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        background: 'rgba(255, 255, 255, 0.14)',
                        border: '1px solid rgba(253, 224, 71, 0.45)',
                        padding: '4px 12px',
                        borderRadius: 999,
                        fontSize: 11,
                        fontWeight: 700,
                        color: '#FDE047',
                      }}
                    >
                      <Sparkles size={13} />
                      {slide.badge}
                    </div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        background: '#fff',
                        padding: '4px 10px',
                        borderRadius: 999,
                        color: '#B60000',
                        fontWeight: 900,
                        fontSize: 11,
                      }}
                    >
                      <img src={COMPANY.logo} alt="Tân Hồng Hà" style={{ width: 18, height: 18, objectFit: 'contain' }} />
                      {COMPANY.groupName}
                    </div>
                  </div>

                  <div style={{ textAlign: 'center', margin: '6px 0' }}>
                    <div className="hero-slide-title">
                      {slide.titleLine1}
                      <br />
                      <span style={{ color: '#FDE047' }}>{slide.titleLine2}</span>
                    </div>
                  </div>

                  <div className="hero-perks-grid">
                    {slide.perks.map((pk) => (
                      <div
                        key={pk.label}
                        className="hero-perk-card"
                      >
                        <div>
                          <div style={{ fontSize: 10.5, fontWeight: 800, color: '#820000' }}>
                            {pk.label}
                          </div>
                          <div style={{ fontSize: 11, color: '#475569', marginTop: 1 }}>
                            {pk.sub}
                          </div>
                        </div>
                        <span
                          style={{
                            background: '#B60000',
                            color: '#fff',
                            fontWeight: 900,
                            fontSize: 10.5,
                            padding: '3px 7px',
                            borderRadius: 4,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {pk.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(slide.actionCat)}
                      style={{
                        background: '#FFEF00',
                        color: '#820000',
                        border: 'none',
                        padding: '7px 20px',
                        borderRadius: 999,
                        fontWeight: 900,
                        fontSize: 12.5,
                        boxShadow: '0 4px 12px rgba(0,0,0,0.28)',
                      }}
                    >
                      {slide.ctaLabel} →
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  className="hero-arrow-btn"
                  style={{ left: 10 }}
                  aria-label="Slide trước"
                  onClick={() =>
                    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="hero-arrow-btn"
                  style={{ right: 10 }}
                  aria-label="Slide tiếp theo"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="hero-dots-bar">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Chuyển slide ${idx + 1}`}
                    className={`hero-dot ${slideIdx === idx ? 'active' : ''}`}
                    onClick={() => setSlideIdx(idx)}
                  />
                ))}
              </div>
            </div>

            {/* Right 2 Stacked Promo Cards */}
            <div className="hero-right-stack">
              <button
                type="button"
                className="hero-side-promo"
                style={{
                  background: 'linear-gradient(135deg, #820000 0%, #B60000 55%, #0C2F6C 100%)',
                }}
                onClick={() => onSelectCategory('laptop-van-phong')}
              >
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      background: '#FFEF00',
                      color: '#820000',
                      fontSize: 10,
                      fontWeight: 900,
                      padding: '2px 7px',
                      borderRadius: 4,
                      marginBottom: 6,
                    }}
                  >
                    CHÍNH HÃNG 100%
                  </span>
                  <div style={{ fontSize: 20, fontWeight: 900, color: '#FFEF00', lineHeight: 1.05 }}>
                    LAPTOP HP &amp; DELL
                  </div>
                  <div style={{ fontSize: 12, color: '#fff', marginTop: 4 }}>Giá chỉ từ</div>
                  <div
                    style={{
                      marginTop: 4,
                      background: '#fff',
                      color: '#B60000',
                      fontWeight: 900,
                      fontSize: 15,
                      padding: '3px 10px',
                      borderRadius: 999,
                      display: 'inline-block',
                    }}
                  >
                    19.500K
                  </div>
                </div>
                <img
                  src="./images/tanhongha/dell-latitude-7450.jpg"
                  alt="Laptop doanh nghiệp Tân Hồng Hà"
                  style={{
                    width: 112,
                    height: 112,
                    objectFit: 'contain',
                    borderRadius: 8,
                    background: '#fff',
                    padding: 4,
                  }}
                />
              </button>

              <button
                type="button"
                className="hero-side-promo"
                style={{
                  background: 'linear-gradient(135deg, #0C2F6C 0%, #820000 60%, #B60000 100%)',
                }}
                onClick={() => onSelectCategory('may-photocopy')}
              >
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      background: '#FFEF00',
                      color: '#0C2F6C',
                      fontSize: 10,
                      fontWeight: 900,
                      padding: '2px 7px',
                      borderRadius: 4,
                      marginBottom: 6,
                    }}
                  >
                    FUJIFILM · HP · XEROX
                  </span>
                  <div style={{ fontSize: 19, fontWeight: 900, color: '#fff', lineHeight: 1.05 }}>
                    PHOTOCOPY A3
                  </div>
                  <div style={{ fontSize: 12, color: '#FFEF00', marginTop: 4 }}>Mua mới &amp; Cho thuê</div>
                  <div
                    style={{
                      marginTop: 4,
                      background: '#FFEF00',
                      color: '#820000',
                      fontWeight: 900,
                      fontSize: 13.5,
                      padding: '3px 10px',
                      borderRadius: 999,
                      display: 'inline-block',
                    }}
                  >
                    GIÁ ĐẠI LÝ B2B
                  </div>
                </div>
                <img
                  src="./images/tanhongha/fujifilm-apeos-5570.jpg"
                  alt="Máy Photocopy FujiFilm Apeos"
                  style={{
                    width: 112,
                    height: 112,
                    objectFit: 'contain',
                    borderRadius: 8,
                    background: '#fff',
                    padding: 4,
                  }}
                />
              </button>
            </div>
          </div>

          {/* Bottom 3 Promo Cards */}
          <div className="hero-bottom-3">
            <button
              type="button"
              className="hero-bottom-card"
              style={{
                background: 'linear-gradient(135deg, #820000 0%, #B60000 70%, #0C2F6C 100%)',
              }}
              onClick={() => onSelectCategory('may-in')}
            >
              <div>
                <div style={{ fontSize: 16, fontWeight: 900, lineHeight: 1.15 }}>
                  MÁY IN &amp; SCAN
                  <br />
                  HP · CANON · OLIVETTI
                </div>
                <div
                  style={{
                    marginTop: 6,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    background: '#fff',
                    color: '#B60000',
                    fontWeight: 900,
                    fontSize: 13,
                    padding: '3px 10px',
                    borderRadius: 6,
                  }}
                >
                  <ShieldCheck size={14} />
                  CHỈ TỪ 3.050K
                </div>
              </div>
              <Gift size={42} color="#FFEF00" />
            </button>

            <button
              type="button"
              className="hero-bottom-card"
              style={{
                background: 'linear-gradient(135deg, #0C2F6C 0%, #820000 65%, #B60000 100%)',
              }}
              onClick={() => onSelectCategory('pc-dong-bo')}
            >
              <div>
                <div style={{ fontSize: 16, fontWeight: 900, lineHeight: 1.15, color: '#FFEF00' }}>
                  PC ĐỒNG BỘ &amp; SERVER
                </div>
                <div style={{ fontSize: 11.5, color: '#fff', marginTop: 2 }}>
                  HP · Dell · Tân Hồng Hà Group
                </div>
                <div
                  style={{
                    marginTop: 6,
                    background: '#fff',
                    color: '#820000',
                    fontWeight: 900,
                    fontSize: 14,
                    padding: '3px 10px',
                    borderRadius: 6,
                    display: 'inline-block',
                  }}
                >
                  CHỈ TỪ 6.830K
                </div>
              </div>
              <CheckCircle2 size={40} color="#FFEF00" />
            </button>

            <button
              type="button"
              className="hero-bottom-card"
              style={{
                background: 'linear-gradient(135deg, #B60000 0%, #820000 55%, #0C2F6C 100%)',
              }}
              onClick={() => onSelectCategory('cho-thue')}
            >
              <div>
                <div style={{ fontSize: 16, fontWeight: 900, lineHeight: 1.15 }}>
                  DỊCH VỤ TẬN TÂM
                </div>
                <div style={{ fontSize: 11.5, color: '#FFEF00', marginTop: 2 }}>
                  Cho thuê · Bảo trì toàn phần · Mực in
                </div>
                <div
                  style={{
                    marginTop: 6,
                    background: '#FFEF00',
                    color: '#820000',
                    fontWeight: 900,
                    fontSize: 14,
                    padding: '3px 10px',
                    borderRadius: 6,
                    display: 'inline-block',
                  }}
                >
                  64 TỈNH THÀNH
                </div>
              </div>
              <Truck size={40} color="#fff" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
