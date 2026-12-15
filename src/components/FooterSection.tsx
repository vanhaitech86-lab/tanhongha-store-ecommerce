import React, { useState } from 'react';
import {
  Truck,
  RefreshCw,
  CreditCard,
  Headphones,
  MapPin,
  Phone,
  Mail,
  Clock,
  Smartphone,
  MessageCircle,
} from 'lucide-react';
import { COMPANY } from '../data/company';
import { POPULAR_SEARCH_TAGS } from '../data/categories';
import { PROMO_NEWS, FEATURED_NEWS, POLICIES_CONTENT } from '../data/news';
import { ActiveModal } from '../types';
import { PaymentBadges } from './PaymentBadges';

interface FooterSectionProps {
  onSearchTag: (tag: string) => void;
  onOpenAbout: () => void;
  onOpenModal: (modal: ActiveModal) => void;
  onNotify: (msg: string) => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onSearchTag,
  onOpenAbout,
  onOpenModal,
  onNotify,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedEmail = newsletterEmail.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(cleanedEmail) || cleanedEmail.length > 120) {
      onNotify('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    onNotify(`Đã đăng ký nhận bản tin khuyến mại Tân Hồng Hà Group cho ${cleanedEmail}!`);
    setNewsletterEmail('');
  };

  const openPolicy = (title: string) => {
    const body = POLICIES_CONTENT[title] || [
      `Thông tin chi tiết về "${title}" được áp dụng theo quy chuẩn phục vụ chính hãng của ${COMPANY.titleCaseName}.`,
      `Mọi thắc mắc vui lòng liên hệ Hotline tư vấn 24/7: ${COMPANY.primaryHotline} hoặc email ${COMPANY.email}.`,
    ];
    onOpenModal({ type: 'policy', title, body });
  };

  return (
    <footer>
      {/* Footer Top Bar */}
      <div className="footer-top-bar">
        <div className="container-1240 footer-top-grid">
          <div>
            <h4 className="footer-top-title">KẾT NỐI VỚI CHÚNG TÔI</h4>
            <div className="social-circles">
              <a
                href={COMPANY.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-link"
                style={{ background: '#1877F2' }}
                title="Fanpage Facebook Tân Hồng Hà"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href={COMPANY.socials.zalo}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-link"
                style={{ background: '#0068FF' }}
                title="Zalo Kinh doanh Tân Hồng Hà"
              >
                Zalo
              </a>
              <a
                href={COMPANY.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-link"
                style={{ background: '#FF0000' }}
                title="Tin tức Tân Hồng Hà Group"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
                </svg>
              </a>
              <a
                href={COMPANY.socials.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-link"
                style={{ background: '#B60000' }}
                title="Mở bản đồ Trụ sở Tân Hồng Hà trên Google Maps"
              >
                <MapPin size={17} />
              </a>
            </div>
            <div className="footer-map-embed-wrap">
              <iframe
                title="Bản đồ Trụ sở chính Công ty Cổ phần Tập đoàn Đầu tư Tân Hồng Hà - Số 10 Hồ Xuân Hương, Hai Bà Trưng, Hà Nội"
                src="https://maps.google.com/maps?q=S%E1%BB%91+10+H%E1%BB%93+Xu%C3%A2n+H%C6%B0%C6%A1ng,+Nguy%E1%BB%85n+Du,+Hai+B%C3%A0+Tr%C6%B0ng,+H%C3%A0+N%E1%BB%99i&t=&z=16&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <div>
            <h4 className="footer-top-title">CHẤP NHẬN THANH TOÁN</h4>
            <PaymentBadges onOpenModal={onOpenModal} onOpenPolicy={openPolicy} />
          </div>

          <div>
            <h4 className="footer-top-title">
              MỜI BẠN NHẬP EMAIL ĐỂ NHẬN THÔNG TIN KHUYẾN MÃI
            </h4>
            <form className="newsletter-form" onSubmit={handleNewsletter}>
              <input
                type="email"
                required
                maxLength={120}
                autoComplete="email"
                placeholder="Nhập email của bạn..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
              />
              <button type="submit">GỬI</button>
            </form>
          </div>
        </div>
      </div>

      {/* Popular Searches & 2-Column News */}
      <div className="bottom-discovery-section" id="news-block">
        <div className="container-1240">
          <div className="popular-tags-row">
            <h4 className="popular-tags-heading">Tìm kiếm nhiều</h4>
            <div className="popular-tags-list">
              {POPULAR_SEARCH_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="popular-tag-chip"
                  onClick={() => onSearchTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="news-2-cols">
            <div className="news-col-card">
              <h4 className="news-col-title">
                <span>TIN KHUYẾN MẠI &amp; SỰ KIỆN</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--ql-muted)' }}>
                  TÂN HỒNG HÀ GROUP
                </span>
              </h4>
              {PROMO_NEWS.map((art) => (
                <button
                  key={art.id}
                  type="button"
                  className="news-item-row"
                  onClick={() => onOpenModal({ type: 'article', article: art })}
                >
                  <img
                    src={art.img}
                    alt={art.title}
                    className="news-item-thumb"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = './images/tanhongha/hp-probook-440-g11.jpg';
                    }}
                  />
                  <div>
                    <div className="news-item-title">{art.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--ql-muted)', marginTop: 2 }}>
                      {art.date}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="news-col-card">
              <h4 className="news-col-title">
                <span>TIN NỔI BẬT TẬP ĐOÀN</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--ql-muted)' }}>
                  HOẠT ĐỘNG &amp; GIẢI PHÁP
                </span>
              </h4>
              {FEATURED_NEWS.map((art) => (
                <button
                  key={art.id}
                  type="button"
                  className="news-item-row"
                  onClick={() => onOpenModal({ type: 'article', article: art })}
                >
                  <img
                    src={art.img}
                    alt={art.title}
                    className="news-item-thumb"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = './images/tanhongha/fujifilm-apeos-5570.jpg';
                    }}
                  />
                  <div>
                    <div className="news-item-title">{art.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--ql-muted)', marginTop: 2 }}>
                      {art.date}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Service Guarantee Bar */}
      <div className="guarantees-bar">
        <div className="container-1240 guarantees-4-grid">
          <div className="guarantee-item">
            <div className="guarantee-ico">
              <Truck size={22} />
            </div>
            <div className="guarantee-text">
              <strong>PHÂN PHỐI 64 TỈNH THÀNH</strong>
              <span>Hà Nội · Đà Nẵng · TP.HCM · 2.000+ đại lý</span>
            </div>
          </div>
          <div className="guarantee-item">
            <div className="guarantee-ico">
              <RefreshCw size={22} />
            </div>
            <div className="guarantee-text">
              <strong>BẢO HÀNH ỦY QUYỀN</strong>
              <span>50+ kỹ sư chứng nhận Fujifilm · HP · Canon</span>
            </div>
          </div>
          <div className="guarantee-item">
            <div className="guarantee-ico">
              <CreditCard size={22} />
            </div>
            <div className="guarantee-text">
              <strong>ĐẦY ĐỦ CO/CQ &amp; VAT</strong>
              <span>Hỗ trợ trả góp 0% · Dự án doanh nghiệp B2B</span>
            </div>
          </div>
          <div className="guarantee-item">
            <div className="guarantee-ico">
              <Headphones size={22} />
            </div>
            <div className="guarantee-text">
              <strong>DỊCH VỤ TẬN TÂM 24/7</strong>
              <span>Tổng đài toàn quốc: {COMPANY.primaryHotline}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Showrooms, Departments & Bank Info Cards (Numbered An Phat Style) */}
      <div className="showrooms-section">
        <div className="container-1240 showrooms-3-grid">
          {COMPANY.departments.map((dept) => {
            const isBank = dept.phone.startsWith('STK:');
            const rawStk = isBank ? dept.phone.replace('STK:', '').trim() : '';
            return (
              <div key={dept.id} className="showroom-card">
                <div className="showroom-card-head">
                  <span className="showroom-num-box">{dept.id}</span>
                  <span>{dept.title}</span>
                </div>
                <div className="showroom-card-body">
                  <div className="showroom-row">
                    <MapPin size={13} color="#DA251D" style={{ marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <span>{dept.address}</span>{' '}
                      <a
                        href={COMPANY.socials.maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="showroom-map-link"
                      >
                        [ Xem đường đi ]
                      </a>
                    </div>
                  </div>
                  <div className="showroom-row">
                    <Phone size={13} color="#DA251D" style={{ marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <strong>{isBank ? dept.phone : `Điện thoại: ${dept.phone}`}</strong>
                      {isBank && (
                        <button
                          type="button"
                          className="copy-stk-btn"
                          onClick={() => {
                            navigator.clipboard
                              ?.writeText(rawStk.replace(/\s+/g, ''))
                              .then(() => onNotify(`Đã sao chép STK ${rawStk}`))
                              .catch(() => onNotify(`Vui lòng sao chép thủ công: ${rawStk}`));
                          }}
                        >
                          Copy
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="showroom-row">
                    <MessageCircle size={13} color="#DA251D" style={{ marginTop: 2, flexShrink: 0 }} />
                    <span>Hotline: {dept.hotline}</span>
                  </div>
                  <div className="showroom-row">
                    <Mail size={13} color="#DA251D" style={{ marginTop: 2, flexShrink: 0 }} />
                    <a href={`mailto:${dept.email}`}>Email: {dept.email}</a>
                  </div>
                  <div className="showroom-row">
                    <Clock size={13} color="#DA251D" style={{ marginTop: 2, flexShrink: 0 }} />
                    <span>{dept.hours}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4-Column Footer Links */}
      <div className="main-footer">
        <div className="container-1240 footer-4-grid">
          <div>
            <h4 className="footer-col-title">THÔNG TIN CHUNG</h4>
            <ul className="footer-link-list">
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={onOpenAbout}
                >
                  Giới thiệu về Tân Hồng Hà
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() =>
                    document.getElementById('news-block')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Tin tức &amp; Sự kiện
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => openPolicy('Quan hệ cổ đông & Tuyển dụng')}
                >
                  Quan hệ cổ đông &amp; Tuyển dụng
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onOpenModal({ type: 'quick-quote' })}
                >
                  Liên hệ - góp ý - báo giá
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => openPolicy('Chính sách cho doanh nghiệp')}
                >
                  Khách hàng doanh nghiệp
                </button>
              </li>
            </ul>
            <div className="footer-bct-row">
              <img
                src={COMPANY.bctBadge}
                alt="Đã thông báo Bộ Công Thương"
                style={{ height: 48, width: 'auto' }}
              />
              <img
                src={COMPANY.logo}
                alt="Tân Hồng Hà Group"
                style={{ height: 46, width: 'auto' }}
              />
            </div>
          </div>

          <div>
            <h4 className="footer-col-title">HỖ TRỢ KHÁCH HÀNG</h4>
            <ul className="footer-link-list">
              {[
                'Hướng dẫn mua hàng trực tuyến',
                'Hướng dẫn thanh toán',
                'Hướng dẫn mua hàng trả góp',
                'In hóa đơn điện tử',
              ].map((lbl) => (
                <li key={lbl}>
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() => openPolicy(lbl)}
                  >
                    {lbl}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onOpenModal({ type: 'warranty' })}
                >
                  Tra cứu bảo hành
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">CHÍNH SÁCH CHUNG</h4>
            <ul className="footer-link-list">
              {[
                'Chính sách giao hàng',
                'Chính sách bảo hành',
                'Chính sách thanh toán',
                'Chính sách về giá',
                'Chính sách kiểm hàng',
                'Bảo mật thông tin khách hàng',
                'Chính sách cho doanh nghiệp',
                'Quy trình tiếp nhận và giải quyết khiếu nại',
              ].map((lbl) => (
                <li key={lbl}>
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() => openPolicy(lbl)}
                  >
                    {lbl}
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="mobile-view-pill"
              onClick={() =>
                onNotify('Giao diện đã tự động tối ưu Responsive cho mọi thiết bị di động & máy tính!')
              }
            >
              <Smartphone size={14} />
              Xem giao diện mobile
            </button>
          </div>

          <div>
            <h4 className="footer-col-title">TỔNG ĐÀI HỖ TRỢ</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="footer-hotline-line">
                <Phone size={13} color="#B60000" style={{ marginTop: 2, flexShrink: 0 }} />
                <span>
                  Tổng đài toàn quốc: <strong>{COMPANY.primaryHotline}</strong>
                </span>
              </div>
              <div className="footer-hotline-line">
                <Phone size={13} color="#B60000" style={{ marginTop: 2, flexShrink: 0 }} />
                <span>
                  Kinh doanh &amp; Zalo B2B: <strong>{COMPANY.salesHotline}</strong>
                </span>
              </div>
              <div className="footer-hotline-line">
                <Phone size={13} color="#B60000" style={{ marginTop: 2, flexShrink: 0 }} />
                <span>
                  Hà Nội / Đà Nẵng / HCM: <strong>{COMPANY.landlines.join(' · ')}</strong>
                </span>
              </div>
              <div className="footer-hotline-line">
                <Mail size={13} color="#B60000" style={{ marginTop: 2, flexShrink: 0 }} />
                <span>
                  Email: <strong>{COMPANY.email}</strong>
                </span>
              </div>
              <div className="footer-hotline-line">
                <MapPin size={13} color="#B60000" style={{ marginTop: 2, flexShrink: 0 }} />
                <span>
                  Website: <strong>{COMPANY.website}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="footer-legal-bar">
        <div className="container-1240 footer-legal-inner">
          <div>
            <div style={{ fontWeight: 900, color: '#fff', fontSize: 13.5, marginBottom: 4 }}>
              {COMPANY.name}
            </div>
            <div>
              Mã số thuế: <strong>{COMPANY.mst}</strong> · Loại hình:{' '}
              <strong>{COMPANY.gpkd}</strong> ({COMPANY.foundedDate}) · Phương châm:{' '}
              <span style={{ color: '#FFEF00' }}>{COMPANY.motto}</span>
            </div>
            <div>
              Trụ sở chính: {COMPANY.fullAddress} · Điện thoại: {COMPANY.landlines[0]} · Email:{' '}
              {COMPANY.email}
            </div>
            <div style={{ marginTop: 4, color: '#94A3B8' }}>{COMPANY.copyright}</div>
          </div>
        </div>
      </div>
    </footer>
  );
};
