import React from 'react';
import { createPortal } from 'react-dom';
import { Product } from '../types';
import { formatVND } from '../data/products';
import { getProductTooltipMeta } from '../utils/productSpecs';

interface ProductHoverTooltipProps {
  product: Product;
  anchorRect: DOMRect;
}

export const ProductHoverTooltip: React.FC<ProductHoverTooltipProps> = ({
  product,
  anchorRect,
}) => {
  if (typeof window === 'undefined' || window.innerWidth <= 960) return null;

  const meta = getProductTooltipMeta(product);
  const cardWidth = 370;
  const estHeight = 380;
  const margin = 12;

  // Prefer placing right of center/bottom of the hovered image (just like the reference screenshot)
  let left = anchorRect.left + anchorRect.width * 0.45;
  if (left + cardWidth > window.innerWidth - margin) {
    left = anchorRect.right - cardWidth - 8;
  }
  if (left < margin) {
    left = margin;
  }

  let top = anchorRect.bottom - 14;
  if (top + estHeight > window.innerHeight - margin) {
    top = Math.max(margin, anchorRect.top - estHeight + 28);
  }
  if (top < margin) {
    top = margin;
  }

  return createPortal(
    <div
      className="product-hover-popover"
      style={{ top: `${Math.round(top)}px`, left: `${Math.round(left)}px`, width: `${cardWidth}px` }}
      role="tooltip"
    >
      <div className="php-header">{product.name}</div>

      <div className="php-body">
        <div className="php-price-row">
          <span className="php-price">{formatVND(product.price)}</span>
          <span className="php-vat">
            {product.price > 0 ? '[Đã có VAT]' : '[Giá dự án / Liên hệ]'}
          </span>
          {product.oldPrice && (
            <span className="php-old-price">{formatVND(product.oldPrice)}</span>
          )}
        </div>

        <div className="php-info-line">
          <strong>Bảo hành:</strong> {meta.warranty}
        </div>

        <div className="php-info-line">
          <strong>Kho hàng:</strong>{' '}
          <span
            className={
              product.stock === 'Còn hàng'
                ? 'php-stock-in'
                : product.stock === 'Hết hàng'
                  ? 'php-stock-out'
                  : 'php-stock-order'
            }
          >
            {product.stock}
          </span>
          <span className="php-sku"> · Mã SP: {product.sku}</span>
          {product.origin && <span className="php-sku"> · Xuất xứ: {product.origin}</span>}
        </div>

        {meta.specChips.length > 0 && (
          <div className="php-specs-box">
            {meta.specChips.map((chip) => (
              <span key={chip} className="php-spec-pill">
                {chip}
              </span>
            ))}
          </div>
        )}

        <div className="php-info-line php-desc">
          <strong>Mô tả:</strong> {meta.description}
        </div>

        <div className="php-promo-title">Khuyến mại &amp; Ưu đãi Tân Hồng Hà:</div>
        <ul className="php-promo-list">
          {meta.promos.map((pr) => (
            <li key={pr}>
              <span className="php-star">✦</span>
              <span>{pr}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>,
    document.body,
  );
};
