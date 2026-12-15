import { useState } from 'react';
import { ActiveModal, CartItem, Product } from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HomeFilterBar } from './components/HomeFilterBar';
import { FlashSaleSection } from './components/FlashSaleSection';
import { CategoryBlocks } from './components/CategoryBlocks';
import { CatalogView } from './components/CatalogView';
import { ProductDetailView } from './components/ProductDetailView';
import { AboutCompanyView } from './components/AboutCompanyView';
import { FooterSection } from './components/FooterSection';
import { FloatingWidgets } from './components/FloatingWidgets';
import { Modals } from './components/Modals';

export function App() {
  const [viewMode, setViewMode] = useState<'home' | 'catalog' | 'product' | 'about'>('home');
  const [returnView, setReturnView] = useState<'home' | 'catalog'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSearchCategory, setSelectedSearchCategory] = useState('all');
  const [subQuery, setSubQuery] = useState('');
  const [filterSort, setFilterSort] = useState('featured');
  const [filterInStock, setFilterInStock] = useState(false);
  const [filterBranch, setFilterBranch] = useState('Tất cả chi nhánh Tân Hồng Hà');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [compareProducts, setCompareProducts] = useState<Product[]>([]);
  const [modal, setModal] = useState<ActiveModal>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const handleGoHome = () => {
    setViewMode('home');
    setSelectedProduct(null);
    setActiveCategoryId(null);
    setSubQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAbout = () => {
    setViewMode('about');
    setSelectedProduct(null);
    setActiveCategoryId(null);
    setSubQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (catId: string, sub?: string) => {
    setActiveCategoryId(catId);
    setSubQuery(sub || '');
    setSearchQuery('');
    setSelectedProduct(null);
    setViewMode('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProduct = (product: Product) => {
    if (viewMode !== 'product') {
      setReturnView(viewMode === 'catalog' ? 'catalog' : 'home');
    }
    setSelectedProduct(product);
    setViewMode('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (qOverride?: string, catOverride?: string) => {
    const q = qOverride !== undefined ? qOverride : searchQuery;
    const c = catOverride !== undefined ? catOverride : selectedSearchCategory;
    setSearchQuery(q);
    setActiveCategoryId(c === 'all' ? null : c);
    setSubQuery('');
    setViewMode('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyHomeFilter = (opts: {
    categoryId?: string | null;
    sort?: string;
    inStock?: boolean;
    branch?: string;
  }) => {
    setActiveCategoryId(opts.categoryId ?? null);
    setSubQuery('');
    setSearchQuery('');
    if (opts.sort !== undefined) setFilterSort(opts.sort);
    if (opts.inStock !== undefined) setFilterInStock(opts.inStock);
    if (opts.branch !== undefined) setFilterBranch(opts.branch);
    setSelectedProduct(null);
    setViewMode('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      }
      return [...prev, { product, quantity: qty }];
    });
    notify(`Đã thêm "${product.name}" vào giỏ hàng!`);
  };

  const handleUpdateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity: qty } : i)),
    );
  };

  const handleToggleCompare = (product: Product) => {
    setCompareProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        notify(`Đã bỏ "${product.name}" khỏi danh sách so sánh.`);
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 4) {
        notify('Chỉ so sánh tối đa 4 sản phẩm cùng lúc.');
        return prev;
      }
      notify(`Đã thêm "${product.name}" vào So sánh (${prev.length + 1}/4).`);
      return [...prev, product];
    });
  };

  const handleScrollToSection = (id: string) => {
    if (viewMode !== 'home') {
      setViewMode('home');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const compareIds = compareProducts.map((p) => p.id);

  return (
    <div className="ql-app-root">
      <Header
        cartCount={cartCount}
        searchQuery={searchQuery}
        selectedSearchCategory={selectedSearchCategory}
        onSearchQueryChange={setSearchQuery}
        onSearchCategoryChange={setSelectedSearchCategory}
        onSearchSubmit={handleSearchSubmit}
        onGoHome={handleGoHome}
        onOpenAbout={handleOpenAbout}
        onSelectCategory={handleSelectCategory}
        onSelectProduct={handleOpenProduct}
        onOpenModal={setModal}
        onScrollToSection={handleScrollToSection}
      />

      <main className="main-stage">
        <div className="container-1240">
          {viewMode === 'about' ? (
            <AboutCompanyView
              onGoHome={handleGoHome}
              onSelectCategory={handleSelectCategory}
              onOpenModal={setModal}
            />
          ) : viewMode === 'product' && selectedProduct ? (
            <ProductDetailView
              product={selectedProduct}
              compareIds={compareIds}
              onBack={() => {
                setViewMode(returnView);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onGoHome={handleGoHome}
              onSelectCategory={handleSelectCategory}
              onSelectProduct={handleOpenProduct}
              onAddToCart={handleAddToCart}
              onToggleCompare={handleToggleCompare}
              onOpenModal={setModal}
              onNotify={notify}
            />
          ) : viewMode === 'catalog' ? (
            <CatalogView
              activeCategoryId={activeCategoryId}
              searchQuery={searchQuery}
              subQuery={subQuery}
              compareIds={compareIds}
              initialSort={filterSort}
              initialInStock={filterInStock}
              initialBranch={filterBranch}
              onGoHome={handleGoHome}
              onSelectCategory={handleSelectCategory}
              onOpenDetail={handleOpenProduct}
              onRequestQuote={(p) => setModal({ type: 'quick-quote', product: p })}
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onToggleCompare={handleToggleCompare}
            />
          ) : (
            <>
              <HeroSection
                onSelectCategory={handleSelectCategory}
                onOpenAbout={handleOpenAbout}
                onOpenModal={setModal}
              />

              <HomeFilterBar onApplyFilter={handleApplyHomeFilter} />

              <FlashSaleSection
                onOpenDetail={handleOpenProduct}
                onRequestQuote={(p) => setModal({ type: 'quick-quote', product: p })}
                onAddToCart={(p) => handleAddToCart(p, 1)}
                onViewAllFlashSale={() => handleSelectCategory('laptop-van-phong')}
              />

              <CategoryBlocks
                compareIds={compareIds}
                onOpenDetail={handleOpenProduct}
                onRequestQuote={(p) => setModal({ type: 'quick-quote', product: p })}
                onAddToCart={(p) => handleAddToCart(p, 1)}
                onToggleCompare={handleToggleCompare}
                onViewAllCategory={handleSelectCategory}
              />
            </>
          )}
        </div>
      </main>

      <FooterSection
        onSearchTag={(tag) => handleSearchSubmit(tag, 'all')}
        onOpenAbout={handleOpenAbout}
        onOpenModal={setModal}
        onNotify={notify}
      />

      <FloatingWidgets
        compareCount={compareProducts.length}
        onOpenModal={setModal}
      />

      <Modals
        modal={modal}
        cart={cart}
        compareProducts={compareProducts}
        onClose={() => setModal(null)}
        onAddToCart={handleAddToCart}
        onUpdateCartQty={handleUpdateCartQty}
        onRemoveFromCart={(id) => setCart((prev) => prev.filter((i) => i.product.id !== id))}
        onClearCart={() => setCart([])}
        onToggleCompare={handleToggleCompare}
        onNotify={notify}
        onSwitchModal={setModal}
      />

      {toast && <div className="toast-banner">{toast}</div>}
    </div>
  );
}

export default App;
