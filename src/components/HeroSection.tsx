import React, { useState, useEffect, Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Box,
  Building2,
  PhoneCall,
} from 'lucide-react';
import { COMPANY } from '../data/company';
import { ActiveModal } from '../types';
import { Tilt3DCard } from './Tilt3DCard';

const Hero3DCanvas = lazy(() =>
  import('./Hero3DCanvas').then((m) => ({ default: m.Hero3DCanvas })),
);

interface HeroSectionProps {
  onSelectCategory: (catId: string, subQuery?: string) => void;
  onOpenAbout: () => void;
  onOpenModal: (modal: ActiveModal) => void;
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
  onOpenAbout,
  onOpenModal,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(t);
  }, []);

  const slide = HERO_SLIDES[slideIdx];

  return (
    <section className="hero-wide-section">
      {/* Image 4 Style: Clean Full-Width 2-Column Hero Banner */}
      <div className="hero-wide-2col">
        {/* LEFT (~62%): Panoramic 3D WebGL + Motion HP Product Carousel */}
        <div className="hero-wide-left">
          <div className="hero-slider-box hero-slider-3d hero-slider-wide">
            <div className="hero-slide hero-slide-visual" style={{ background: slide.bg }}>
              <Suspense fallback={null}>
                <Hero3DCanvas accentHex={slide.accentHex} />
              </Suspense>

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

        {/* RIGHT (~38%): Corporate B2B Enterprise Policy Banner (Image 4 Right Card) */}
        <Tilt3DCard maxTilt={6} className="hero-b2b-tilt">
          <div className="hero-b2b-card">
            <div className="hero-b2b-top">
              <div className="hero-b2b-brand">
                <img src={COMPANY.logo} alt="Tân Hồng Hà Group" />
                <div>
                  <strong>{COMPANY.groupName}</strong>
                  <span>Uy tín 30+ năm · Từ 1996</span>
                </div>
              </div>
              <span className="hero-b2b-pill">45% THỊ PHẦN</span>
            </div>

            <div className="hero-b2b-headline">
              <div className="hero-b2b-eyebrow">CHÍNH SÁCH KHÁCH HÀNG</div>
              <div className="hero-b2b-ribbon">DOANH NGHIỆP</div>
              <div className="hero-b2b-sub">ƯU ĐÃI DỰ ÁN &amp; CHIẾT KHẤU HẤP DẪN</div>
            </div>

            <div className="hero-b2b-visual">
              <img
                src="./images/tanhongha/about-business.png"
                alt="Đội ngũ Tập đoàn Đầu tư Tân Hồng Hà phục vụ khách hàng doanh nghiệp"
              />
              <div className="hero-b2b-badges">
                <span><ShieldCheck size={13} /> Đầy đủ CO/CQ &amp; VAT</span>
                <span><PhoneCall size={13} /> Hotline: {COMPANY.primaryHotline}</span>
              </div>
            </div>

            <div className="hero-b2b-actions">
              <button
                type="button"
                className="hero-b2b-btn-primary"
                onClick={() => onOpenModal({ type: 'quick-quote' })}
              >
                Nhận báo giá B2B
              </button>
              <button
                type="button"
                className="hero-b2b-btn-secondary"
                onClick={onOpenAbout}
              >
                <Building2 size={14} />
                Giới thiệu Công ty
              </button>
            </div>
          </div>
        </Tilt3DCard>
      </div>

      {/* Quick 4-Card Featured HP & Olivetti Showcase Strip */}
      <div className="hero-quick-4-grid">
        <motion.button
          type="button"
          whileHover={{ y: -3 }}
          className="hero-mini-banner"
          style={{ background: 'linear-gradient(135deg, #091B3F 0%, #820000 100%)' }}
          onClick={() => onSelectCategory('may-photocopy', 'HP')}
        >
          <div className="hero-mini-text">
            <span className="hero-mini-tag">PHOTOCOPY A3</span>
            <strong>MÁY PHOTO HP</strong>
            <small>E731dn · E826dn · Giá dự án</small>
          </div>
          <img src="./images/tanhongha/hp-mfp-e826dn.png" alt="Máy Photocopy HP" />
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -3 }}
          className="hero-mini-banner"
          style={{ background: 'linear-gradient(135deg, #820000 0%, #B60000 60%, #0C2F6C 100%)' }}
          onClick={() => onSelectCategory('may-in', '108w')}
        >
          <div className="hero-mini-text">
            <span className="hero-mini-tag">WIFI + USB</span>
            <strong>MÁY IN HP 108W</strong>
            <small>Chỉ từ 3.050.000 đ · Giảm 10%</small>
          </div>
          <img src="./images/tanhongha/hp-108w.jpg" alt="Máy in HP Laser 108w" />
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -3 }}
          className="hero-mini-banner"
          style={{ background: 'linear-gradient(135deg, #0C2F6C 0%, #9E0000 100%)' }}
          onClick={() => onSelectCategory('may-huy', 'HP')}
        >
          <div className="hero-mini-text">
            <span className="hero-mini-tag">BẢO MẬT P-4</span>
            <strong>MÁY HỦY HP</strong>
            <small>W23120CC · Tự động 110 tờ</small>
          </div>
          <img src="./images/tanhongha/hp-w23120cc-shredder.jpg" alt="Máy hủy HP W23120CC" />
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -3 }}
          className="hero-mini-banner"
          style={{ background: 'linear-gradient(135deg, #7C0A0A 0%, #091B3F 100%)' }}
          onClick={() => onSelectCategory('may-dem-tien')}
        >
          <div className="hero-mini-text">
            <span className="hero-mini-tag">NGÂN HÀNG · B2B</span>
            <strong>MÁY IN OLIVETTI</strong>
            <small>PR2 Plus &amp; Cho thuê 64 tỉnh</small>
          </div>
          <img src="./images/tanhongha/news-vietoffice-2025.jpg" alt="Máy in Olivetti PR2 Plus" />
        </motion.button>
      </div>
    </section>
  );
};
