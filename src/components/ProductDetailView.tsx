import React, { useState } from 'react';
import {
  ArrowLeft,
  Image as ImageIcon,
  PlayCircle,
  Star,
  PlusCircle,
  Check,
  XCircle,
  PhoneCall,
  FileText,
  Download,
  MessageCircle,
  Phone,
  Shield,
  Gift,
  Headphones,
  Wrench,
  ShoppingCart,
  Settings,
  ShoppingBag,
} from 'lucide-react';
import { ActiveModal, Product } from '../types';
import { COMPANY } from '../data/company';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS, formatVND } from '../data/products';
import { getDetailedProductContent } from '../utils/productSpecs';
import { ProductImage } from './ProductImage';
import { ProductCard } from './ProductCard';
import { useResponsiveCols } from '../hooks/useResponsiveCols';

interface ProductDetailViewProps {
  product: Product;
  compareIds: string[];
  onBack: () => void;
  onGoHome: () => void;
  onSelectCategory: (catId: string) => void;
  onSelectProduct: (p: Product) => void;
  onAddToCart: (p: Product, qty?: number) => void;
  onToggleCompare: (p: Product) => void;
  onOpenModal: (modal: ActiveModal) => void;
  onNotify: (msg: string) => void;
}

const CATEGORY_LABELS: Record<string, string> = {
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
  'cho-thue': 'Cho Thuê & Bảo Trì Máy VP',
  'dich-vu': 'Bảo Trì & Sửa Chữa Ủy Quyền',
  'phan-mem': 'Phần Mềm Bản Quyền',
  'dien-thoai-tablet': 'Điện thoại, Tablet & Phụ kiện',
  'trinh-chieu': 'Thiết bị trình chiếu, Phụ kiện',
  'camera-smarthome': 'Camera & SmartHome',
  'ma-vach': 'Thiết bị siêu thị, mã vạch',
};

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  compareIds,
  onBack,
  onGoHome,
  onSelectCategory,
  onSelectProduct,
  onAddToCart,
  onToggleCompare,
  onOpenModal,
  onNotify,
}) => {
  const [mediaTab, setMediaTab] = useState<'image' | 'video'>('image');
  const [bottomTab, setBottomTab] = useState<'specs' | 'video' | 'buying' | 'warranty'>('specs');
  const [repOffset, setRepOffset] = useState(0);

  const detail = getDetailedProductContent(product);
  const isCompared = compareIds.includes(product.id);
  const categoryName =
    CATEGORY_LABELS[product.categoryId] ||
    CATEGORIES.find((c) => c.id === product.categoryId)?.name ||
    'Sản phẩm';

  const rotatedReps = COMPANY.supportReps.map(
    (_, idx) => COMPANY.supportReps[(idx + repOffset) % COMPANY.supportReps.length],
  );

  const { categoryVisibleCount } = useResponsiveCols();
  const relatedProducts = PRODUCTS.filter(
    (p) => p.categoryId === product.categoryId && p.id !== product.id,
  ).slice(0, categoryVisibleCount);

  const handleDownloadCatalog = () => {
    const lines = [
      `CATALOG THÔNG SỐ KỸ THUẬT - ${COMPANY.name}`,
      `Website: ${COMPANY.website} | Hotline 24/7: ${COMPANY.primaryHotline}`,
      `Địa chỉ: ${COMPANY.fullAddress}`,
      '------------------------------------------------------------',
      `Sản phẩm: ${product.name}`,
      `Mã SP: ${product.sku}`,
      `Thương hiệu: ${product.brand}`,
      `Giá bán: ${formatVND(product.price)}`,
      `Tình trạng: ${product.stock}`,
      '',
      'THÔNG SỐ KỸ THUẬT:',
      ...detail.specRows.map((r) => `- ${r.label}: ${r.value}`),
      '',
      'QUYỀN LỢI TẠI TÂN HỒNG HÀ GROUP:',
      ...detail.rights.map((r) => `* ${r}`),
    ].join('\n');

    const safeSku = product.sku.replace(/[^a-zA-Z0-9_-]/g, '') || 'SP';
    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Catalog-${safeSku}-TanHongHa.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    onNotify(`Đã tải Catalog thông số kỹ thuật cho ${product.sku}!`);
  };

  return (
    <div className="pd-page-wrap">
      {/* Breadcrumb & Back */}
      <div className="pd-breadcrumb-bar">
        <button type="button" className="pd-back-btn" onClick={onBack}>
          <ArrowLeft size={14} />
          Quay lại
        </button>
        <div className="pd-breadcrumb-links">
          <button type="button" onClick={onGoHome}>
            Trang chủ
          </button>
          <span>/</span>
          <button type="button" onClick={() => onSelectCategory(product.categoryId)}>
            {categoryName}
          </button>
          <span>/</span>
          <span className="pd-bc-current">{detail.cleanTitle}</span>
        </div>
      </div>

      {/* Main 3-Column Product Hero Card */}
      <section className="pd-main-card">
        <div className="pd-3col-grid">
          {/* LEFT COLUMN: Image / Video Toggle */}
          <div className="pd-left-col">
            <div className="pd-media-tabs">
              <button
                type="button"
                className={`pd-media-tab ${mediaTab === 'image' ? 'active' : ''}`}
                onClick={() => setMediaTab('image')}
              >
                <ImageIcon size={15} />
                Hình ảnh sản phẩm
              </button>
              <button
                type="button"
                className={`pd-media-tab ${mediaTab === 'video' ? 'active' : ''}`}
                onClick={() => setMediaTab('video')}
              >
                <PlayCircle size={15} />
                Xem Video
              </button>
            </div>

            <div className="pd-media-stage">
              {mediaTab === 'image' ? (
                <ProductImage
                  src={product.img}
                  alt={product.name}
                  fallbackKind={product.fallbackKind}
                />
              ) : (
                <div className="pd-video-placeholder">
                  <PlayCircle size={48} color="#B60000" />
                  <div style={{ fontWeight: 800, fontSize: 14, color: 'var(--ql-ink)' }}>
                    Video giới thiệu &amp; hướng dẫn {detail.cleanTitle}
                  </div>
                  <p style={{ fontSize: 12, color: 'var(--ql-muted)', margin: 0 }}>
                    Xem chuyên trang tin tức của Tập đoàn Tân Hồng Hà hoặc liên hệ Tổng đài{' '}
                    <strong>{COMPANY.primaryHotline}</strong> / Zalo <strong>{COMPANY.salesHotline}</strong> để nhận tư vấn thực tế sản phẩm.
                  </p>
                  <a
                    href={COMPANY.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pd-yt-link-btn"
                  >
                    <PlayCircle size={15} />
                    Xem tin tức &amp; sự kiện Tân Hồng Hà
                  </a>
                </div>
              )}
            </div>

            <div className="pd-media-caption">
              <ImageIcon size={13} />
              <span>
                Chọn <strong>Hình ảnh sản phẩm</strong> hoặc <strong>Xem Video</strong> giới thiệu thực tế
              </span>
            </div>
          </div>

          {/* MIDDLE COLUMN: Product Details, Price, CTAs, Rights & Promos */}
          <div className="pd-mid-col">
            <h1 className="pd-title">{product.name}</h1>

            <div className="pd-meta-row">
              <span>
                Mã SP: <strong>{product.sku}</strong>
              </span>
              <span className="pd-meta-sep">|</span>
              <span className="pd-rating-inline">
                Đánh giá:{' '}
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    fill={i < Math.floor(product.rating) ? '#F59E0B' : 'none'}
                    color="#F59E0B"
                  />
                ))}
              </span>
              <span className="pd-meta-sep">|</span>
              <span>
                Lượt xem: <strong>{detail.viewsCount.toLocaleString('vi-VN')}</strong>
              </span>
            </div>

            <div>
              <button
                type="button"
                className={`pd-compare-pill ${isCompared ? 'active' : ''}`}
                onClick={() => onToggleCompare(product)}
              >
                <PlusCircle size={13} />
                {isCompared ? 'Đã thêm so sánh' : 'So sánh'}
              </button>
            </div>

            <div className="pd-brand-origin-row">
              <span>
                Thương hiệu: <strong style={{ color: 'var(--ql-red)' }}>{product.brand}</strong>
              </span>
              {product.origin && (
                <span>
                  Xuất xứ: <strong>{product.origin}</strong>
                </span>
              )}
            </div>

            <div className="pd-stock-row">
              <span>Tình trạng:</span>
              <strong
                className={
                  product.stock === 'Còn hàng'
                    ? 'p-stock-in'
                    : product.stock === 'Hết hàng'
                      ? 'p-stock-out'
                      : 'p-stock-order'
                }
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                {product.stock === 'Còn hàng' ? (
                  <Check size={14} />
                ) : product.stock === 'Hết hàng' ? (
                  <XCircle size={14} />
                ) : (
                  <PhoneCall size={14} />
                )}
                {product.stock}
              </strong>
            </div>

            <div className="pd-highlights-list">
              {detail.highlights.map((hl) => (
                <div key={hl} className="pd-highlight-item">
                  <Check size={14} color="#16A34A" strokeWidth={2.6} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{hl}</span>
                </div>
              ))}
            </div>

            {/* Price Card */}
            <div className="pd-price-box">
              <div className="pd-price-line">
                <span className="pd-price-label">Giá niêm yết:</span>
                <span className="pd-list-price">
                  {product.oldPrice
                    ? formatVND(product.oldPrice)
                    : product.price > 0
                      ? formatVND(product.price)
                      : 'Liên hệ báo giá'}
                </span>
              </div>
              <div className="pd-price-line" style={{ alignItems: 'baseline', marginTop: 4 }}>
                <span className="pd-price-label">Giá khuyến mại:</span>
                <div>
                  <div className="pd-sale-price">{formatVND(product.price)}</div>
                  <div className="pd-vat-note">
                    {product.price > 0 ? '[Giá đã có VAT]' : '[Giá ưu đãi dự án / Doanh nghiệp]'}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pd-cta-group">
              <div className="pd-cta-row">
                <button
                  type="button"
                  className="pd-btn-quote"
                  onClick={() => onOpenModal({ type: 'quick-quote', product })}
                >
                  <FileText size={16} />
                  Nhận báo giá tốt nhất
                </button>
                <button
                  type="button"
                  className="pd-btn-cart"
                  onClick={() => {
                    onAddToCart(product, 1);
                    onOpenModal({ type: 'cart' });
                  }}
                >
                  <ShoppingCart size={16} />
                  Mua ngay / Thêm giỏ
                </button>
              </div>

              <div className="pd-cta-row">
                <button
                  type="button"
                  className="pd-btn-catalog"
                  onClick={handleDownloadCatalog}
                >
                  <Download size={15} />
                  Tải Catalog
                </button>
                <a
                  href={COMPANY.socials.zalo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pd-btn-zalo"
                >
                  <MessageCircle size={15} />
                  Tư vấn Zalo
                </a>
                <a
                  href={`tel:${COMPANY.primaryHotline.replace(/\s+/g, '')}`}
                  className="pd-btn-phone"
                >
                  <Phone size={15} />
                  {COMPANY.primaryHotline}
                </a>
              </div>
            </div>

            {/* Benefits Box */}
            <div className="pd-rights-box">
              <div className="pd-rights-title">
                <Shield size={15} color="#B60000" />
                QUYỀN LỢI KHI MUA HÀNG TẠI TÂN HỒNG HÀ GROUP
              </div>
              <ul className="pd-rights-list">
                {detail.rights.map((r) => (
                  <li key={r}>
                    <Check size={14} color="#16A34A" strokeWidth={2.6} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Promotions Card */}
            <div className="pd-promos-card">
              <div className="pd-promos-head">
                <Gift size={15} />
                KHUYẾN MẠI &amp; ƯU ĐÃI KÈM THEO
              </div>
              <ul className="pd-promos-body">
                {detail.promos.map((pr) => (
                  <li key={pr}>
                    <span className="pd-promo-check">✓</span>
                    <span>{pr}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT COLUMN: Hỗ trợ trực tuyến */}
          <aside className="pd-support-col">
            <div className="pd-support-card">
              <div className="pd-support-head">
                <span>Hỗ trợ trực tuyến</span>
                <button
                  type="button"
                  className="pd-rotate-pill"
                  title="Bấm để xoay thứ tự tư vấn viên"
                  onClick={() => setRepOffset((r) => (r + 1) % COMPANY.supportReps.length)}
                >
                  Tự động xoay STT
                </button>
              </div>

              <div className="pd-support-section-title">
                <Headphones size={14} color="#DA251D" />
                Tư vấn bán hàng
              </div>

              <div className="pd-reps-stack">
                {rotatedReps.map((rep, idx) => (
                  <div key={rep.id} className="pd-rep-box">
                    <div className="pd-rep-top">
                      <span className="pd-rep-num">{idx + 1}</span>
                      <span className="pd-rep-name">{rep.name}:</span>
                      <a
                        href={`tel:${rep.phone.replace(/\s+/g, '')}`}
                        className="pd-rep-phone"
                      >
                        {rep.phone}
                      </a>
                    </div>
                    <div className="pd-rep-actions">
                      <span className="pd-zalo-mini">Zalo</span>
                      <a
                        href={COMPANY.socials.zalo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pd-zalo-chat-btn"
                      >
                        Chat để nhận tư vấn
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pd-support-section-title" style={{ marginTop: 14 }}>
                <Wrench size={14} color="#DA251D" />
                Hỗ trợ bảo hành
              </div>

              <div className="pd-rep-box">
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ql-ink)' }}>
                  Phòng Kỹ Thuật:
                </div>
                <div style={{ display: 'flex', gap: 10, margin: '4px 0 8px', flexWrap: 'wrap' }}>
                  {COMPANY.technicalPhones.map((tel) => (
                    <a
                      key={tel}
                      href={`tel:${tel.replace(/\s+/g, '')}`}
                      className="pd-rep-phone"
                    >
                      {tel}
                    </a>
                  ))}
                </div>
                <div className="pd-rep-actions">
                  <span className="pd-zalo-mini">Zalo</span>
                  <a
                    href={COMPANY.socials.zalo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pd-zalo-chat-btn"
                  >
                    Chat để nhận tư vấn
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Bottom Tabbed Specification & Guides Section */}
      <section className="pd-bottom-tabs-card">
        <div className="pd-tabs-header">
          <button
            type="button"
            className={`pd-tab-btn ${bottomTab === 'specs' ? 'active' : ''}`}
            onClick={() => setBottomTab('specs')}
          >
            <FileText size={14} />
            THÔNG SỐ KỸ THUẬT
          </button>
          <button
            type="button"
            className={`pd-tab-btn ${bottomTab === 'video' ? 'active' : ''}`}
            onClick={() => setBottomTab('video')}
          >
            <PlayCircle size={14} />
            VIDEO GIỚI THIỆU &amp; HƯỚNG DẪN
          </button>
          <button
            type="button"
            className={`pd-tab-btn ${bottomTab === 'buying' ? 'active' : ''}`}
            onClick={() => setBottomTab('buying')}
          >
            <ShoppingBag size={14} />
            HƯỚNG DẪN MUA HÀNG
          </button>
          <button
            type="button"
            className={`pd-tab-btn ${bottomTab === 'warranty' ? 'active' : ''}`}
            onClick={() => setBottomTab('warranty')}
          >
            <Settings size={14} />
            VẬT TƯ &amp; BẢO HÀNH
          </button>
        </div>

        <div className="pd-tab-body">
          {bottomTab === 'specs' && (
            <>
              <h2 className="pd-section-h2">Giới thiệu {detail.cleanTitle}</h2>
              <div className="pd-intro-paragraphs">
                {detail.introParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <h3 className="pd-section-h3">Thông số kỹ thuật {detail.cleanTitle}:</h3>
              <div className="pd-spec-table-wrap">
                <table className="pd-spec-table">
                  <tbody>
                    {detail.specRows.map((row) => (
                      <tr key={row.label}>
                        <th>{row.label}</th>
                        <td>{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {bottomTab === 'video' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 className="pd-section-h2">Giới thiệu &amp; tài liệu hướng dẫn {detail.cleanTitle}</h2>
              <p style={{ margin: 0, color: 'var(--ql-text)' }}>
                Tân Hồng Hà Group cung cấp tài liệu kỹ thuật, hướng dẫn cài đặt mạng LAN/Wi-Fi và hỗ trợ kỹ sư tận nơi tại Hà Nội, Đà Nẵng, TP. Hồ Chí Minh và 64 tỉnh thành.
              </p>
              <div>
                <a
                  href={COMPANY.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pd-yt-link-btn"
                >
                  <PlayCircle size={16} />
                  Xem Tin tức &amp; Giải pháp Tân Hồng Hà
                </a>
              </div>
            </div>
          )}

          {bottomTab === 'buying' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, lineHeight: 1.6 }}>
              <h2 className="pd-section-h2">Hướng dẫn mua hàng &amp; nhận báo giá tại Tân Hồng Hà</h2>
              <p style={{ margin: 0 }}>
                <strong>Bước 1:</strong> Bấm <em>Nhận báo giá tốt nhất</em> hoặc <em>Mua ngay / Thêm giỏ</em>, hoặc gọi trực tiếp Tổng đài <strong>{COMPANY.primaryHotline}</strong> / Zalo KD <strong>{COMPANY.salesHotline}</strong>.
              </p>
              <p style={{ margin: 0 }}>
                <strong>Bước 2:</strong> Chọn thanh toán COD khi nhận hàng, chuyển khoản doanh nghiệp / VietQR hoặc hợp đồng dự án công:
              </p>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {COMPANY.banks.map((b) => (
                  <li key={b.name}>
                    <strong>{b.name}:</strong> {b.accountNumber} — {b.bankFull}
                  </li>
                ))}
              </ul>
              <p style={{ margin: 0 }}>
                <strong>Bước 3:</strong> Đội ngũ kỹ thuật giao hàng, khảo sát lắp đặt qua 3 trụ sở Hà Nội · Đà Nẵng · TP.HCM và bàn giao đầy đủ CO/CQ, hóa đơn GTGT (VAT).
              </p>
            </div>
          )}

          {bottomTab === 'warranty' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, lineHeight: 1.6 }}>
              <h2 className="pd-section-h2">Chính sách Vật tư &amp; Bảo hành chính hãng</h2>
              <p style={{ margin: 0 }}>
                • Thời gian bảo hành: <strong>{detail.warranty}</strong>.
              </p>
              <p style={{ margin: 0 }}>
                • Hỗ trợ bảo trì định kỳ, cung cấp mực in, linh kiện thay thế chính hãng với ưu đãi giảm 3–5% khi mua kèm thiết bị.
              </p>
              <p style={{ margin: 0 }}>
                • Phòng Kỹ Thuật hỗ trợ trực tiếp: <strong>{COMPANY.technicalPhones.join(' · ')}</strong> — Trụ sở: {COMPANY.address}.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="cat-block" style={{ marginTop: 22 }}>
          <div className="cat-block-head">
            <div className="cat-slanted-title">SẢN PHẨM TƯƠNG TỰ</div>
            <button
              type="button"
              className="cat-view-all-btn"
              onClick={() => onSelectCategory(product.categoryId)}
            >
              XEM TẤT CẢ &gt;&gt;
            </button>
          </div>
          <div className="products-5-grid">
            {relatedProducts.map((rp) => (
              <ProductCard
                key={`rel-${rp.id}`}
                product={rp}
                isCompared={compareIds.includes(rp.id)}
                onOpenDetail={onSelectProduct}
                onRequestQuote={(p) => onOpenModal({ type: 'quick-quote', product: p })}
                onAddToCart={(p) => onAddToCart(p, 1)}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
