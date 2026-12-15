import React from 'react';
import { motion } from 'motion/react';
import { Star, PlusCircle, Check, PhoneCall, ShoppingCart, FileText, Eye } from 'lucide-react';
import { Product } from '../types';
import { formatVND } from '../data/products';
import { ProductImage } from './ProductImage';
import { ProductHoverTooltip } from './ProductHoverTooltip';
import { useHoverPreview } from '../hooks/useHoverPreview';

interface ProductCardProps {
  product: Product;
  isCompared: boolean;
  onOpenDetail: (p: Product) => void;
  onRequestQuote: (p: Product) => void;
  onAddToCart: (p: Product) => void;
  onToggleCompare: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isCompared,
  onOpenDetail,
  onRequestQuote,
  onAddToCart,
  onToggleCompare,
}) => {
  const { hoverAnchor, onImageEnter, onImageLeave } = useHoverPreview();

  return (
    <motion.article
      className="p-card p-card-modern"
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
    >
      {product.isNew && <span className="p-card-new-badge">NEW</span>}

      <div
        className="p-card-img"
        onMouseEnter={(e) => onImageEnter(product, e.currentTarget)}
        onMouseLeave={onImageLeave}
        onClick={() => {
          onImageLeave();
          onOpenDetail(product);
        }}
      >
        <ProductImage
          src={product.img}
          alt={product.name}
          fallbackKind={product.fallbackKind}
        />
      </div>

      {hoverAnchor && (
        <ProductHoverTooltip
          product={hoverAnchor.product}
          anchorRect={hoverAnchor.rect}
        />
      )}

      <h3
        className="p-card-title"
        title={product.name}
        onClick={() => onOpenDetail(product)}
      >
        {product.name}
      </h3>

      <div className="p-card-rating">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={12}
            fill={i < Math.floor(product.rating) ? '#F59E0B' : 'none'}
            color={i < Math.floor(product.rating) ? '#F59E0B' : '#CBD5E1'}
          />
        ))}
        <span style={{ marginLeft: 3 }}>({product.reviews})</span>
      </div>

      <div className="p-card-sku">Mã SP: {product.sku}</div>

      <div className="p-card-old-row">
        {product.oldPrice ? (
          <span className="p-card-old-price">{formatVND(product.oldPrice)}</span>
        ) : (
          <span />
        )}
        {product.discount ? (
          <span className="p-card-discount">-{product.discount}%</span>
        ) : null}
      </div>

      <div className="p-card-price">{formatVND(product.price)}</div>

      <div className="p-card-promo">
        {product.promoCount ? (
          <span style={{ color: 'var(--ql-red-dark)', fontWeight: 600 }}>
            {product.promoCount} khuyến mại
          </span>
        ) : (
          <span>&nbsp;</span>
        )}
      </div>

      <div className="p-card-footer">
        <div className="p-card-footer-top">
          <button
            type="button"
            className={`p-compare-btn ${isCompared ? 'in-compare' : ''}`}
            onClick={() => onToggleCompare(product)}
          >
            <PlusCircle size={13} />
            {isCompared ? 'Đã chọn' : 'So sánh'}
          </button>

          <span
            className={`p-stock-label ${
              product.stock === 'Còn hàng'
                ? 'p-stock-in'
                : product.stock === 'Hết hàng'
                  ? 'p-stock-out'
                  : 'p-stock-order'
            }`}
          >
            {product.stock === 'Còn hàng' ? <Check size={12} /> : <PhoneCall size={11} />}
            {product.stock}
          </span>

          <button
            type="button"
            className="p-add-cart-btn"
            title="Thêm vào giỏ hàng"
            aria-label={`Thêm ${product.name} vào giỏ hàng`}
            onClick={() => onAddToCart(product)}
          >
            <ShoppingCart size={14} />
          </button>
        </div>

        <div className="p-card-actions-2col">
          <button
            type="button"
            className="p-quote-btn"
            onClick={() => onRequestQuote(product)}
          >
            <FileText size={12} />
            Báo giá
          </button>
          <button
            type="button"
            className="p-detail-btn"
            onClick={() => onOpenDetail(product)}
          >
            <Eye size={12} />
            Chi tiết
          </button>
        </div>
      </div>
    </motion.article>
  );
};
