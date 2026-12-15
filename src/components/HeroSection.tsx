import React, { useState, useEffect, Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Printer,
  Laptop,
  Truck,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Box,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { COMPANY } from '../data/company';
import { CategoryIcon } from './CategoryIcon';
import { Tilt3DCard } from './Tilt3DCard';

const Hero3DCanvas = lazy(() =>
  import('./Hero3DCanvas').then((m) => ({ default: m.Hero3DCanvas })),
);

interface HeroSectionProps {
  onSelectCategory: (catId: string, subQuery?: string) => void;
}

interface HeroSlideItem {
  id: string;
  badge: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  priceTag: string;
  priceNote: string;
  bg: string;
  accentHex: number;
  mainImg: string;
  mainImgAlt: string;
  secondaryImg?: string;
  secondaryLabel?: string;
  specs: string[];
  ctaLabel: string;
  actionCat: string;
  actionQuery?: string;
}

const HERO_SLIDES: HeroSlideItem[] = [
  {
    id: 'hp-photocopy',
    badge: 'PHÂN PHỐI CHÍNH HÃNG HP · TÂN HỒNG HÀ GROUP TỪ 1996',
    titleLine1: 'MÁY PHOTOCOPY HP',
    titleLine2: 'MANAGED MFP E731dn · E826dn',
    subtitle: 'Giải pháp in ấn & số hóa khổ A3 bảo mật hàng đầu cho văn phòng, cơ quan, doanh nghiệp',
    priceTag: 'GIÁ DỰ ÁN & ĐẠI LÝ',
    priceNote: 'Giảm ngay 5% mực in · Đầy đủ CO/CQ & VAT',
    bg: 'radial-gradient(circle at 82% 38%, rgba(56, 189, 248, 0.25), transparent 52%), linear-gradient(125deg, #091B3F 0%, #7C0A0A 52%, #B60000 100%)',
    accentHex: 0xffef00,
    mainImg: './images/tanhongha/hp-mfp-e826dn.png',
    mainImgAlt: 'Máy Photocopy HP LaserJet Managed MFP E826dn chính hãng Tân Hồng Hà',
    secondaryImg: './images/tanhongha/hp-mfp-e731dn.jpg',
    secondaryLabel: 'HP E731dn Series',
    specs: [
      'Đa chức năng A3: Copy · In mạng · Scan màu',
      'Tốc độ 30–40 bản/phút · Scan 2 mặt 240 ipm',
      'Bảo mật doanh nghiệp HP FutureSmart',
      'Lắp đặt & bảo hành ủy quyền 64 tỉnh thành',
    ],
    ctaLabel: 'Xem Máy Photocopy HP',
    actionCat: 'may-photocopy',
    actionQuery: 'HP',
  },
  {
    id: 'hp-laser-108w',
    badge: 'MÁY IN LASER KHÔNG DÂY BÁN CHẠY · BẢO HÀNH CHÍNH HÃNG HP',
    titleLine1: 'MÁY IN HP LASER 108W',
    titleLine2: 'WIFI + USB · NHỎ GỌN SIÊU NÉT',
    subtitle: 'Thiết kế tinh gọn cho mọi bàn làm việc, in không dây trực tiếp từ Laptop & Điện thoại',
    priceTag: '3.050.000 đ',
    priceNote: 'Tiết kiệm 10% · Bảo hành chính hãng 12 tháng',
    bg: 'radial-gradient(circle at 80% 35%, rgba(255, 239, 0, 0.22), transparent 52%), linear-gradient(125deg, #7C0A0A 0%, #B60000 48%, #0C2F6C 100%)',
    accentHex: 0x38bdf8,
    mainImg: './images/tanhongha/hp-108w.jpg',
    mainImgAlt: 'Máy in Laser HP Laser 108w WiFi chính hãng tại Tân Hồng Hà',
    specs: [
      'Tốc độ in 20 trang/phút · Khổ A4/A5',
      'Độ phân giải sắc nét 1200 × 1200 dpi',
      'Kết nối WiFi không dây + USB tiện lợi',
      'Tương thích Windows & macOS · Đầy đủ VAT',
    ],
    ctaLabel: 'Xem Máy In HP 108w',
    actionCat: 'may-in',
    actionQuery: '108w',
  },
  {
    id: 'hp-shredder-w23120cc',
    badge: 'BẢO MẬT TÀI LIỆU DOANH NGHIỆP · CHUẨN AN NINH DIN P-4',
    titleLine1: 'MÁY HỦY TÀI LIỆU HP',
    titleLine2: 'W23120CC TỰ ĐỘNG 110 TỜ',
    subtitle: 'Hủy siêu vụn 4×12mm bảo vệ tuyệt đối hồ sơ mật, hợp đồng, thẻ nhựa & đĩa CD/DVD',
    priceTag: '10.000.000 đ',
    priceNote: 'Giảm 11% · Giao hàng & lắp đặt toàn quốc',
    bg: 'radial-gradient(circle at 76% 36%, rgba(253, 224, 71, 0.22), transparent 52%), linear-gradient(125deg, #090E1C 0%, #0C2F6C 48%, #9E0000 100%)',
    accentHex: 0xfde047,
    mainImg: './images/tanhongha/hp-w23120cc-shredder.jpg',
    mainImgAlt: 'Máy hủy tài liệu HP W23120CC tự động 110 tờ chính hãng',
    specs: [
      'Nạp hủy tự động 110 tờ A4 / thủ công 10 tờ',
      'Cắt vụn siêu nhỏ 4×12mm chuẩn bảo mật P-4',
      'Hủy được giấy, ghim bấm, thẻ tín dụng, CD/DVD',
      'Cảm biến chống kẹt giấy & bảo vệ quá nhiệt',
    ],
    ctaLabel: 'Xem Máy Hủy Tài Liệu HP',
    actionCat: 'may-huy',
    actionQuery: 'HP',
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
    }, 6000);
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
        {/* Left Luxurious 12-Item Category Sidebar */}
        <aside className="category-sidebar category-sidebar-lux" aria-label="Danh mục sản phẩm">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`category-sidebar-item category-sidebar-lux-item ${hoveredCatId === cat.id ? 'active' : ''}`}
              onMouseEnter={() => setHoveredCatId(cat.id)}
              onMouseMove={() => {
                if (hoveredCatId !== cat.id) setHoveredCatId(cat.id);
              }}
              onClick={() => onSelectCategory(cat.id)}
            >
              <span className="cat-ico">
                <CategoryIcon iconKey={cat.iconKey} size={15} />
              </span>
              <span className="cat-name">{cat.name}</span>
              <ChevronRight size={13} className="cat-chevron" aria-hidden="true" />
            </button>
          ))}
        </aside>

        {/* Glassmorphic Mega Menu Panel on Hover */}
        <AnimatePresence>
          {hoveredCat && (
            <motion.div
              key={hoveredCat.id}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -4 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="mega-menu-panel mega-menu-glass"
              onMouseEnter={() => setHoveredCatId(hoveredCat.id)}
              onMouseLeave={() => setHoveredCatId(null)}
            >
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
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right Hero 3D Showcase Banners Container */}
        <div className="hero-banners-area">
          <div className="hero-top-row">
            {/* Center Main Interactive 3D WebGL + Motion HP Carousel */}
            <div>
              <div className="hero-slider-box hero-slider-3d">
                <div className="hero-slide hero-slide-visual" style={{ background: slide.bg }}>
                  {/* Real-time Three.js WebGL 3D Canvas (lazy-loaded for fast initial paint) */}
                  <Suspense fallback={null}>
                    <Hero3DCanvas accentHex={slide.accentHex} />
                  </Suspense>

                  {/* Top Badge Strip */}
                  <div className="hero-slide-topbar" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="hero-slide-kicker">
                      <Sparkles size={13} />
                      <span>{slide.badge}</span>
                    </div>
                    <div className="hero-slide-brand-pill">
                      <Box size={13} color="#B60000" />
                      <span>3D SHOWCASE · {COMPANY.groupName}</span>
                    </div>
                  </div>

                  {/* Animated 2-Column Showcase Body */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={slide.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="hero-visual-grid"
                      style={{ position: 'relative', zIndex: 2 }}
                    >
                      <div className="hero-visual-copy">
                        <div className="hero-slide-title hero-visual-title">
                          {slide.titleLine1}
                          <br />
                          <span style={{ color: '#FFEF00' }}>{slide.titleLine2}</span>
                        </div>
                        <p className="hero-visual-sub">{slide.subtitle}</p>

                        <ul className="hero-visual-specs">
                          {slide.specs.map((sp) => (
                            <li key={sp}>
                              <CheckCircle2 size={13} color="#FFEF00" style={{ flexShrink: 0 }} />
                              <span>{sp}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="hero-visual-cta-row">
                          <div className="hero-price-pill">
                            <strong>{slide.priceTag}</strong>
                            <span>{slide.priceNote}</span>
                          </div>
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            className="hero-cta-btn"
                            onClick={() => onSelectCategory(slide.actionCat, slide.actionQuery)}
                          >
                            {slide.ctaLabel} →
                          </motion.button>
                        </div>
                      </div>

                      <div className="hero-visual-stage">
                        <Tilt3DCard
                          maxTilt={11}
                          className="hero-3d-frame-wrap"
                          onClick={() => onSelectCategory(slide.actionCat, slide.actionQuery)}
                        >
                          <div className="hero-main-img-frame">
                            <img src={slide.mainImg} alt={slide.mainImgAlt} />
                          </div>
                          {slide.secondaryImg && (
                            <div className="hero-secondary-img-chip">
                              <img src={slide.secondaryImg} alt={slide.secondaryLabel || 'HP'} />
                              {slide.secondaryLabel && <span>{slide.secondaryLabel}</span>}
                            </div>
                          )}
                        </Tilt3DCard>
                      </div>
                    </motion.div>
                  </AnimatePresence>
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

            {/* Right 2 Stacked 3D Tilt HP Product Promo Cards */}
            <div className="hero-right-stack">
              <Tilt3DCard maxTilt={8} className="hero-side-tilt">
                <button
                  type="button"
                  className="hero-side-promo"
                  style={{
                    background: 'linear-gradient(135deg, #7C0A0A 0%, #B60000 55%, #0C2F6C 100%)',
                    width: '100%',
                    height: '100%',
                  }}
                  onClick={() => onSelectCategory('may-in', '108w')}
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
                      WIFI + USB · CHÍNH HÃNG
                    </span>
                    <div style={{ fontSize: 18, fontWeight: 900, color: '#FFEF00', lineHeight: 1.08 }}>
                      MÁY IN HP 108W
                    </div>
                    <div style={{ fontSize: 11.5, color: '#fff', marginTop: 4 }}>20 trang/phút · A4</div>
                    <div
                      style={{
                        marginTop: 5,
                        background: '#fff',
                        color: '#B60000',
                        fontWeight: 900,
                        fontSize: 14,
                        padding: '3px 10px',
                        borderRadius: 999,
                        display: 'inline-block',
                      }}
                    >
                      3.050.000 đ
                    </div>
                  </div>
                  <img
                    src="./images/tanhongha/hp-108w.jpg"
                    alt="Máy in HP Laser 108w"
                    style={{
                      width: 112,
                      height: 112,
                      objectFit: 'cover',
                      borderRadius: 10,
                      background: '#fff',
                      border: '2px solid rgba(255,255,255,0.85)',
                      flexShrink: 0,
                      boxShadow: '0 8px 18px rgba(0,0,0,0.28)',
                    }}
                  />
                </button>
              </Tilt3DCard>

              <Tilt3DCard maxTilt={8} className="hero-side-tilt">
                <button
                  type="button"
                  className="hero-side-promo"
                  style={{
                    background: 'linear-gradient(135deg, #091B3F 0%, #820000 60%, #B60000 100%)',
                    width: '100%',
                    height: '100%',
                  }}
                  onClick={() => onSelectCategory('may-huy', 'HP')}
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
                      BẢO MẬT P-4 · 110 TỜ
                    </span>
                    <div style={{ fontSize: 18, fontWeight: 900, color: '#fff', lineHeight: 1.08 }}>
                      MÁY HỦY HP
                    </div>
                    <div style={{ fontSize: 11.5, color: '#FFEF00', marginTop: 4 }}>HP W23120CC Tự động</div>
                    <div
                      style={{
                        marginTop: 5,
                        background: '#FFEF00',
                        color: '#820000',
                        fontWeight: 900,
                        fontSize: 13.5,
                        padding: '3px 10px',
                        borderRadius: 999,
                        display: 'inline-block',
                      }}
                    >
                      10.000.000 đ
                    </div>
                  </div>
                  <img
                    src="./images/tanhongha/hp-w23120cc-shredder.jpg"
                    alt="Máy hủy tài liệu HP W23120CC"
                    style={{
                      width: 112,
                      height: 112,
                      objectFit: 'contain',
                      borderRadius: 10,
                      background: '#fff',
                      padding: 4,
                      flexShrink: 0,
                      boxShadow: '0 8px 18px rgba(0,0,0,0.28)',
                    }}
                  />
                </button>
              </Tilt3DCard>
            </div>
          </div>

          {/* Bottom 3 Elevated Promo Cards */}
          <div className="hero-bottom-3">
            <motion.button
              type="button"
              whileHover={{ y: -3, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="hero-bottom-card"
              style={{
                background: 'linear-gradient(135deg, #820000 0%, #B60000 70%, #0C2F6C 100%)',
              }}
              onClick={() => onSelectCategory('may-photocopy')}
            >
              <div>
                <div style={{ fontSize: 15.5, fontWeight: 900, lineHeight: 1.15 }}>
                  MÁY PHOTOCOPY A3
                  <br />
                  HP · CANON · FUJIFILM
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
                    fontSize: 12.5,
                    padding: '3px 10px',
                    borderRadius: 6,
                  }}
                >
                  <ShieldCheck size={14} />
                  GIÁ ĐẠI LÝ B2B
                </div>
              </div>
              <Printer size={40} color="#FFEF00" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -3, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="hero-bottom-card"
              style={{
                background: 'linear-gradient(135deg, #0C2F6C 0%, #820000 65%, #B60000 100%)',
              }}
              onClick={() => onSelectCategory('laptop-van-phong')}
            >
              <div>
                <div style={{ fontSize: 15.5, fontWeight: 900, lineHeight: 1.15, color: '#FFEF00' }}>
                  LAPTOP DOANH NGHIỆP
                </div>
                <div style={{ fontSize: 11.5, color: '#fff', marginTop: 2 }}>
                  Dell Latitude · HP EliteBook · ProBook
                </div>
                <div
                  style={{
                    marginTop: 6,
                    background: '#fff',
                    color: '#820000',
                    fontWeight: 900,
                    fontSize: 13.5,
                    padding: '3px 10px',
                    borderRadius: 6,
                    display: 'inline-block',
                  }}
                >
                  CHỈ TỪ 19.500K
                </div>
              </div>
              <Laptop size={40} color="#FFEF00" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -3, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="hero-bottom-card"
              style={{
                background: 'linear-gradient(135deg, #B60000 0%, #820000 55%, #0C2F6C 100%)',
              }}
              onClick={() => onSelectCategory('cho-thue')}
            >
              <div>
                <div style={{ fontSize: 15.5, fontWeight: 900, lineHeight: 1.15 }}>
                  CHO THUÊ &amp; BẢO TRÌ
                </div>
                <div style={{ fontSize: 11.5, color: '#FFEF00', marginTop: 2 }}>
                  50+ kỹ sư chứng nhận · 64 tỉnh thành
                </div>
                <div
                  style={{
                    marginTop: 6,
                    background: '#FFEF00',
                    color: '#820000',
                    fontWeight: 900,
                    fontSize: 13.5,
                    padding: '3px 10px',
                    borderRadius: 6,
                    display: 'inline-block',
                  }}
                >
                  HOTLINE 0913 383 837
                </div>
              </div>
              <Truck size={40} color="#fff" />
            </motion.button>
          </div>
        </div>
      </section>
    </>
  );
};
