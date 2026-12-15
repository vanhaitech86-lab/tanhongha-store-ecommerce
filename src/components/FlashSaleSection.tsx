import React, { useState, useEffect } from 'react';
import { AlarmClock, Flame, ChevronLeft, ChevronRight, FileText, Eye } from 'lucide-react';
import { PRODUCTS, formatVND } from '../data/products';
import { Product } from '../types';
import { ProductImage } from './ProductImage';
import { ProductHoverTooltip } from './ProductHoverTooltip';
import { useHoverPreview } from '../hooks/useHoverPreview';
import { useResponsiveCols } from '../hooks/useResponsiveCols';

interface FlashSaleSectionProps {
  products?: Product[];
  onOpenDetail: (p: Product) => void;
  onRequestQuote: (p: Product) => void;
  onAddToCart: (p: Product) => void;
  onViewAllFlashSale: () => void;
}

export const FlashSaleSection: React.FC<FlashSaleSectionProps> = ({
  products = PRODUCTS,
  onOpenDetail,
  onRequestQuote,
  onAddToCart,
  onViewAllFlashSale,
}) => {
  const deals = products.filter((p) => p.isFlashSale);
  const [offset, setOffset] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(6 * 86400 + 7 * 3600 + 22 * 60 + 25);
  const { hoverAnchor, onImageEnter, onImageLeave } = useHoverPreview();
  const { flashCols } = useResponsiveCols();

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 6 * 86400));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;
  const pad = (n: number) => String(n).padStart(2, '0');

  const visibleCount = Math.min(flashCols, deals.length);
  const visibleDeals = Array.from({ length: visibleCount }).map(
    (_, idx) => deals[(offset + idx) % deals.length],
  );

  return (
    <section id="flash-sale-block" className="flash-sale-section">
      <div className="flash-ribbon-banner">
        <AlarmClock size={26} color="#DA251D" strokeWidth={2.5} />
        <span className="flash-ribbon-text">DEAL HOT GIÁ SỐC</span>
      </div>

      <div className="flash-header-bar">
        <div className="flash-date-tab">
          <span>07/12</span>
          <span className="flash-status-pill">Đang diễn ra</span>
        </div>

        <div className="flash-countdown-wrap">
          <span>Kết thúc sau</span>
          <span className="cd-box">{pad(days)} Ngày</span>
          <span>:</span>
          <span className="cd-box">{pad(hours)}</span>
          <span>:</span>
          <span className="cd-box">{pad(mins)}</span>
          <span>:</span>
          <span className="cd-box">{pad(secs)}</span>
        </div>
      </div>

      <div className="flash-cards-grid" style={{ position: 'relative' }}>
        {deals.length > visibleCount && (
          <button
            type="button"
            className="carousel-nav-btn carousel-nav-prev"
            aria-label="Deal trước"
            onClick={() => setOffset((o) => (o - 1 + deals.length) % deals.length)}
          >
            <ChevronLeft size={18} />
          </button>
        )}

        {visibleDeals.map((deal) => (
          <div key={deal.id} className="deal-card">
            <div
              className="deal-img-wrap"
              onMouseEnter={(e) => onImageEnter(deal, e.currentTarget)}
              onMouseLeave={onImageLeave}
              onClick={() => {
                onImageLeave();
                onOpenDetail(deal);
              }}
            >
              <ProductImage
                src={deal.img}
                alt={deal.name}
                fallbackKind={deal.fallbackKind}
              />
            </div>

            {deal.flashSpecs && (
              <div className="deal-spec-pills">
                {deal.flashSpecs.slice(0, 6).map((sp) => (
                  <div key={sp.label} className="deal-spec-pill">
                    <span>{sp.label}</span>
                    <strong title={sp.value}>{sp.value}</strong>
                  </div>
                ))}
              </div>
            )}

            <div className="deal-title" onClick={() => onOpenDetail(deal)}>
              {deal.name}
            </div>

            <div className="deal-price-row">
              <span className="deal-price-now">{formatVND(deal.price)}</span>
              {deal.discount && <span className="deal-discount-tag">-{deal.discount}%</span>}
            </div>

            <div className="deal-price-old">
              {deal.oldPrice ? formatVND(deal.oldPrice) : ''}
            </div>

            <div className="deal-stock-pill">
              <Flame size={14} fill="#FDE047" color="#FDE047" />
              Còn lại {deal.flashRemaining ?? 5} sản phẩm
            </div>

            <div className="deal-timer-box">
              Kết thúc sau{' '}
              <strong>
                {pad(days)} Ngày : {pad(hours)} : {pad(mins)} : {pad(secs)}
              </strong>
            </div>

            <button
              type="button"
              className="deal-buy-btn"
              onClick={() => onAddToCart(deal)}
            >
              MUA GIÁ SỐC
            </button>

            <div className="p-card-actions-2col">
              <button
                type="button"
                className="p-quote-btn"
                onClick={() => onRequestQuote(deal)}
              >
                <FileText size={12} />
                Báo giá
              </button>
              <button
                type="button"
                className="p-detail-btn"
                onClick={() => onOpenDetail(deal)}
              >
                <Eye size={12} />
                Chi tiết
              </button>
            </div>
          </div>
        ))}

        {deals.length > visibleCount && (
          <button
            type="button"
            className="carousel-nav-btn carousel-nav-next"
            aria-label="Deal tiếp theo"
            onClick={() => setOffset((o) => (o + 1) % deals.length)}
          >
            <ChevronRight size={18} />
          </button>
        )}
      </div>

      <div style={{ textAlign: 'center', marginTop: 10 }}>
        <button
          type="button"
          onClick={onViewAllFlashSale}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#fff',
            fontWeight: 700,
            fontSize: 13,
            textDecoration: 'underline',
          }}
        >
          Xem thêm
        </button>
      </div>

      {hoverAnchor && (
        <ProductHoverTooltip
          product={hoverAnchor.product}
          anchorRect={hoverAnchor.rect}
        />
      )}
    </section>
  );
};
