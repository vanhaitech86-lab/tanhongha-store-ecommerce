import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react';
import { BESTSELLER_TABS, CATEGORY_BLOCKS } from '../data/categories';
import { PRODUCTS, getProductsForBlock } from '../data/products';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { useResponsiveCols } from '../hooks/useResponsiveCols';

interface CategoryBlocksProps {
  products?: Product[];
  compareIds: string[];
  onOpenDetail: (p: Product) => void;
  onRequestQuote: (p: Product) => void;
  onAddToCart: (p: Product) => void;
  onToggleCompare: (p: Product) => void;
  onViewAllCategory: (catId: string, subLink?: string) => void;
}

export const CategoryBlocks: React.FC<CategoryBlocksProps> = ({
  products = PRODUCTS,
  compareIds,
  onOpenDetail,
  onRequestQuote,
  onAddToCart,
  onToggleCompare,
  onViewAllCategory,
}) => {
  const [activeBestsellerTab, setActiveBestsellerTab] = useState(BESTSELLER_TABS[0].id);
  const [subFilterMap, setSubFilterMap] = useState<Record<string, string>>({});
  const [carouselOffsetMap, setCarouselOffsetMap] = useState<Record<string, number>>({});
  const { categoryVisibleCount, bestsellerCount } = useResponsiveCols();

  const bestsellerProducts = React.useMemo(() => {
    let matched: Product[] = [];
    if (activeBestsellerTab === 'may-in-canon') {
      matched = products.filter(
        (p) => p.categoryId === 'may-photocopy' || p.categoryId === 'may-in',
      );
    } else if (activeBestsellerTab === 'laptop-gaming') {
      matched = products.filter((p) => p.categoryId === 'laptop-van-phong');
    } else if (activeBestsellerTab === 'may-huy') {
      matched = products.filter(
        (p) => p.categoryId === 'may-huy' || p.categoryId === 'may-scan',
      );
    } else if (activeBestsellerTab === 'ups') {
      matched = products.filter(
        (p) => p.categoryId === 'bo-luu-dien' || p.categoryId === 'may-cham-cong',
      );
    }
    if (matched.length >= bestsellerCount) return matched.slice(0, bestsellerCount);
    const others = products.filter((p) => !matched.includes(p));
    return [...matched, ...others].slice(0, bestsellerCount);
  }, [activeBestsellerTab, bestsellerCount, products]);

  return (
    <>
      {/* TOP SẢN PHẨM BÁN CHẠY */}
      <motion.section
        className="bestsale-box"
        id="bestsale-block"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <div className="bestsale-header">
          <div className="bestsale-heading">
            <Flame size={19} fill="#FDE047" color="#FDE047" />
            TOP SẢN PHẨM BÁN CHẠY
          </div>
          <div className="bestsale-tabs">
            {BESTSELLER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`bestsale-tab ${activeBestsellerTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveBestsellerTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="products-5-grid">
          {bestsellerProducts.map((product) => (
            <ProductCard
              key={`bs-${product.id}`}
              product={product}
              isCompared={compareIds.includes(product.id)}
              onOpenDetail={onOpenDetail}
              onRequestQuote={onRequestQuote}
              onAddToCart={onAddToCart}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      </motion.section>

      {/* ALL CATEGORY SHOWCASE BLOCKS */}
      {CATEGORY_BLOCKS.map((block) => {
        const activeSub = subFilterMap[block.id] || 'Tất cả';
        const items = getProductsForBlock(block.categoryId, activeSub, products);
        const offset = carouselOffsetMap[block.id] || 0;
        const visibleCount = Math.min(categoryVisibleCount, items.length);
        const displayItems =
          items.length <= categoryVisibleCount
            ? items
            : Array.from({ length: visibleCount }).map(
                (_, idx) => items[(offset + idx) % items.length],
              );

        return (
          <motion.section
            key={block.id}
            className="cat-block"
            id={`block-${block.id}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.06 }}
            transition={{ duration: 0.34, ease: 'easeOut' }}
          >
            <div className="cat-block-head">
              <div className="cat-block-head-left">
                <div className="cat-slanted-title">{block.title}</div>
                {block.subLinks.length > 0 && (
                  <div className="cat-sublinks">
                    {block.subLinks.map((sub) => (
                      <button
                        key={sub}
                        type="button"
                        className={`cat-sublink-btn ${activeSub === sub ? 'active' : ''}`}
                        onClick={() => {
                          setSubFilterMap((prev) => ({
                            ...prev,
                            [block.id]: prev[block.id] === sub ? 'Tất cả' : sub,
                          }));
                          setCarouselOffsetMap((prev) => ({ ...prev, [block.id]: 0 }));
                        }}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                className="cat-view-all-btn"
                onClick={() =>
                  onViewAllCategory(block.categoryId, activeSub === 'Tất cả' ? undefined : activeSub)
                }
              >
                XEM TẤT CẢ &gt;&gt;
              </button>
            </div>

            <div className="cat-carousel-wrap">
              {items.length > categoryVisibleCount && (
                <button
                  type="button"
                  className="carousel-nav-btn carousel-nav-prev"
                  aria-label={`Xem sản phẩm trước trong ${block.title}`}
                  onClick={() =>
                    setCarouselOffsetMap((prev) => ({
                      ...prev,
                      [block.id]: ((prev[block.id] || 0) - 1 + items.length) % items.length,
                    }))
                  }
                >
                  <ChevronLeft size={18} />
                </button>
              )}

              <div className="products-5-grid" style={{ padding: 0 }}>
                {displayItems.map((product) => (
                  <ProductCard
                    key={`${block.id}-${product.id}`}
                    product={product}
                    isCompared={compareIds.includes(product.id)}
                    onOpenDetail={onOpenDetail}
                    onRequestQuote={onRequestQuote}
                    onAddToCart={onAddToCart}
                    onToggleCompare={onToggleCompare}
                  />
                ))}
              </div>

              {items.length > categoryVisibleCount && (
                <button
                  type="button"
                  className="carousel-nav-btn carousel-nav-next"
                  aria-label={`Xem sản phẩm sau trong ${block.title}`}
                  onClick={() =>
                    setCarouselOffsetMap((prev) => ({
                      ...prev,
                      [block.id]: ((prev[block.id] || 0) + 1) % items.length,
                    }))
                  }
                >
                  <ChevronRight size={18} />
                </button>
              )}
            </div>
          </motion.section>
        );
      })}
    </>
  );
};
