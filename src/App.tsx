import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { ActiveModal, CartItem, Product } from './types';
import { AdminState, CrmCustomer, CrmLead, OrderRecord } from './types/admin';
import {
  applyProductOverrides,
  formatNowVN,
  loadAdminState,
  saveAdminState,
} from './data/adminStore';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HomeFilterBar } from './components/HomeFilterBar';
import { DEFAULT_FILTER_CRITERIA, FilterCriteria } from './components/SmartFilterPanel';
import { FlashSaleSection } from './components/FlashSaleSection';
import { CategoryBlocks } from './components/CategoryBlocks';
import { CatalogView } from './components/CatalogView';
import { ProductDetailView } from './components/ProductDetailView';
import { AboutCompanyView } from './components/AboutCompanyView';
import { FooterSection } from './components/FooterSection';
import { FloatingWidgets } from './components/FloatingWidgets';
import { Modals } from './components/Modals';

const AdminPortal = lazy(() =>
  import('./components/admin/AdminPortal').then((m) => ({ default: m.AdminPortal })),
);

function shouldOpenAdminFromUrl(): boolean {
  if (typeof window === 'undefined') return false;
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  return hash === '#admin' || hash === '#crm' || params.get('admin') === '1';
}

export function App() {
  const [adminState, setAdminState] = useState<AdminState>(() => loadAdminState());
  const [viewMode, setViewMode] = useState<'home' | 'catalog' | 'product' | 'about' | 'admin'>(() =>
    shouldOpenAdminFromUrl() ? 'admin' : 'home',
  );
  const [returnView, setReturnView] = useState<'home' | 'catalog'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSearchCategory, setSelectedSearchCategory] = useState('all');
  const [subQuery, setSubQuery] = useState('');
  const [filterCriteria, setFilterCriteria] = useState<FilterCriteria>(DEFAULT_FILTER_CRITERIA);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [compareProducts, setCompareProducts] = useState<Product[]>([]);
  const [modal, setModal] = useState<ActiveModal>(null);
  const [toast, setToast] = useState<string | null>(null);

  const liveProducts = useMemo(() => applyProductOverrides(adminState), [adminState]);

  const updateAdminState = (updater: (prev: AdminState) => AdminState) => {
    setAdminState((prev) => {
      const next = updater(prev);
      saveAdminState(next);
      return next;
    });
  };

  useEffect(() => {
    const onHashChange = () => {
      if (shouldOpenAdminFromUrl()) {
        setViewMode('admin');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3400);
  };

  const handleGoHome = () => {
    if (window.location.hash === '#admin' || window.location.hash === '#crm') {
      window.history.replaceState(null, '', window.location.pathname);
    }
    setViewMode('home');
    setSelectedProduct(null);
    setActiveCategoryId(null);
    setSubQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAdmin = () => {
    window.history.replaceState(null, '', `${window.location.pathname}#admin`);
    setViewMode('admin');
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

  const handleApplyHomeFilter = (next: FilterCriteria) => {
    setActiveCategoryId(null);
    setSubQuery('');
    setSearchQuery('');
    setFilterCriteria(next);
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

  const handlePlaceOrder = (payload: {
    customerName: string;
    customerPhone: string;
    customerAddress: string;
    payMethod: 'cod' | 'bank';
    needVat: boolean;
    items: CartItem[];
    totalAmount: number;
  }) => {
    const now = formatNowVN();
    const ordCode = `THH-WEB-${String(adminState.orders.length + 1).padStart(3, '0')}`;
    const newOrder: OrderRecord = {
      id: `ord-${Date.now()}`,
      code: ordCode,
      customerName: payload.customerName,
      customerPhone: payload.customerPhone,
      customerAddress: payload.customerAddress,
      branch: 'Hà Nội',
      payMethod: payload.payMethod,
      needVat: payload.needVat,
      items: payload.items.map((it) => ({
        productId: it.product.id,
        sku: it.product.sku,
        name: it.product.name,
        price: it.product.price,
        quantity: it.quantity,
      })),
      totalAmount: payload.totalAmount,
      status: 'new',
      paymentStatus: 'unpaid',
      assignedTo: adminState.users[0]?.name || 'Phòng Kinh Doanh',
      note: 'Đơn đặt trực tuyến từ Website Tân Hồng Hà.',
      source: 'Website',
      createdAt: now,
    };

    updateAdminState((prev) => {
      const existingCus = prev.customers.find((c) => c.phone === payload.customerPhone);
      const nextCustomers: CrmCustomer[] = existingCus
        ? prev.customers.map((c) =>
            c.id === existingCus.id
              ? {
                  ...c,
                  totalSpent: c.totalSpent + payload.totalAmount,
                  orderCount: c.orderCount + 1,
                }
              : c,
          )
        : [
            {
              id: `cus-${Date.now()}`,
              name: payload.customerName,
              company: payload.customerName,
              taxCode: '',
              phone: payload.customerPhone,
              email: '',
              address: payload.customerAddress,
              tier: payload.totalAmount >= 50000000 ? 'Dự án' : 'Khách lẻ',
              totalSpent: payload.totalAmount,
              orderCount: 1,
              owner: prev.users[0]?.name || 'Phòng Kinh Doanh',
              note: `Khách đặt đơn đầu tiên ${ordCode} qua Website.`,
              createdAt: now.slice(0, 10),
            },
            ...prev.customers,
          ];

      return {
        ...prev,
        orders: [newOrder, ...prev.orders],
        customers: nextCustomers,
        auditLogs: [
          {
            id: `log-${Date.now()}`,
            actorName: payload.customerName,
            actorRole: 'sales_crm' as const,
            module: 'Đơn hàng' as const,
            action: `Khách đặt đơn trực tuyến ${ordCode} qua Website`,
            timestamp: now,
          },
          ...prev.auditLogs,
        ].slice(0, 60),
      };
    });
  };

  const handleSubmitQuoteLead = (payload: {
    companyOrName: string;
    phone: string;
    productInterest: string;
    estimatedValue: number;
    note: string;
  }) => {
    const now = formatNowVN();
    const leadCode = `CRM-WEB-${String(adminState.leads.length + 1).padStart(3, '0')}`;
    const newLead: CrmLead = {
      id: `lead-${Date.now()}`,
      code: leadCode,
      companyOrName: payload.companyOrName,
      contactName: payload.companyOrName,
      phone: payload.phone,
      email: '',
      productInterest: payload.productInterest,
      estimatedValue: payload.estimatedValue,
      stage: 'new',
      source: 'Website Báo giá',
      assignedTo: adminState.users[2]?.name || adminState.users[0]?.name || 'Phòng Kinh Doanh',
      note: payload.note,
      createdAt: now.slice(0, 10),
      updatedAt: now,
    };

    updateAdminState((prev) => ({
      ...prev,
      leads: [newLead, ...prev.leads],
      auditLogs: [
        {
          id: `log-${Date.now()}`,
          actorName: payload.companyOrName,
          actorRole: 'sales_crm' as const,
          module: 'CRM' as const,
          action: `Tiếp nhận yêu cầu báo giá mới ${leadCode} từ Website`,
          timestamp: now,
        },
        ...prev.auditLogs,
      ].slice(0, 60),
    }));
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

  if (viewMode === 'admin') {
    return (
      <div className="ql-app-root">
        <Suspense
          fallback={
            <div style={{ padding: 48, textAlign: 'center', fontWeight: 700, color: '#0C2F6C' }}>
              Đang tải Cổng Quản trị &amp; CRM Tân Hồng Hà...
            </div>
          }
        >
          <AdminPortal
            state={adminState}
            liveProducts={liveProducts}
            onUpdateState={updateAdminState}
            onExitToStorefront={handleGoHome}
            onNotify={notify}
          />
        </Suspense>
        {toast && <div className="toast-banner">{toast}</div>}
      </div>
    );
  }

  return (
    <div className="ql-app-root">
      <Header
        products={liveProducts}
        cartCount={cartCount}
        searchQuery={searchQuery}
        selectedSearchCategory={selectedSearchCategory}
        onSearchQueryChange={setSearchQuery}
        onSearchCategoryChange={setSelectedSearchCategory}
        onSearchSubmit={handleSearchSubmit}
        onGoHome={handleGoHome}
        onOpenAbout={handleOpenAbout}
        onOpenAdmin={handleOpenAdmin}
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
              products={liveProducts}
              activeCategoryId={activeCategoryId}
              searchQuery={searchQuery}
              subQuery={subQuery}
              compareIds={compareIds}
              initialCriteria={filterCriteria}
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

              <HomeFilterBar products={liveProducts} onApplyFilter={handleApplyHomeFilter} />

              <FlashSaleSection
                products={liveProducts}
                onOpenDetail={handleOpenProduct}
                onRequestQuote={(p) => setModal({ type: 'quick-quote', product: p })}
                onAddToCart={(p) => handleAddToCart(p, 1)}
                onViewAllFlashSale={() => handleSelectCategory('laptop-van-phong')}
              />

              <CategoryBlocks
                products={liveProducts}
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
        onPlaceOrder={handlePlaceOrder}
        onSubmitQuoteLead={handleSubmitQuoteLead}
      />

      {toast && <div className="toast-banner">{toast}</div>}
    </div>
  );
}

export default App;
