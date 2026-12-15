import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  Trash2,
  ShoppingBag,
  Cpu,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  Copy,
} from 'lucide-react';
import { ActiveModal, CartItem, Product } from '../types';
import { COMPANY } from '../data/company';
import { PRODUCTS, formatVND } from '../data/products';
import { ProductImage } from './ProductImage';

interface ModalsProps {
  modal: ActiveModal;
  cart: CartItem[];
  compareProducts: Product[];
  onClose: () => void;
  onAddToCart: (p: Product, qty?: number) => void;
  onUpdateCartQty: (productId: string, qty: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
  onToggleCompare: (p: Product) => void;
  onNotify: (msg: string) => void;
  onSwitchModal: (m: ActiveModal) => void;
  onPlaceOrder?: (payload: {
    customerName: string;
    customerPhone: string;
    customerAddress: string;
    payMethod: 'cod' | 'bank';
    needVat: boolean;
    items: CartItem[];
    totalAmount: number;
  }) => void;
  onSubmitQuoteLead?: (payload: {
    companyOrName: string;
    phone: string;
    productInterest: string;
    estimatedValue: number;
    note: string;
  }) => void;
}

const BUILD_SLOTS = [
  { key: 'photocopy', label: '1. Máy Photocopy Doanh Nghiệp', options: PRODUCTS.filter((p) => p.categoryId === 'may-photocopy') },
  { key: 'printer', label: '2. Máy In Văn Phòng', options: PRODUCTS.filter((p) => p.categoryId === 'may-in') },
  { key: 'scanner', label: '3. Máy Quét - Máy Scan', options: PRODUCTS.filter((p) => p.categoryId === 'may-scan') },
  { key: 'shredder', label: '4. Máy Hủy Tài Liệu', options: PRODUCTS.filter((p) => p.categoryId === 'may-huy') },
  { key: 'ups', label: '5. Bộ Lưu Điện UPS', options: PRODUCTS.filter((p) => p.categoryId === 'bo-luu-dien') },
  { key: 'laptop', label: '6. Laptop Doanh Nghiệp (HP · Dell)', options: PRODUCTS.filter((p) => p.categoryId === 'laptop-van-phong') },
];

export const Modals: React.FC<ModalsProps> = ({
  modal,
  cart,
  compareProducts,
  onClose,
  onAddToCart,
  onUpdateCartQty,
  onRemoveFromCart,
  onClearCart,
  onToggleCompare,
  onNotify,
  onSwitchModal,
  onPlaceOrder,
  onSubmitQuoteLead,
}) => {
  const [detailQty, setDetailQty] = useState(1);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [payMethod, setPayMethod] = useState<'cod' | 'bank'>('cod');
  const [needVat, setNeedVat] = useState(false);
  const [warrantyInput, setWarrantyInput] = useState('');
  const [warrantyResult, setWarrantyResult] = useState<string | null>(null);
  const [buildChoices, setBuildChoices] = useState<Record<string, string>>({
    photocopy: BUILD_SLOTS[0].options[0]?.id || '',
    printer: BUILD_SLOTS[1].options[0]?.id || '',
    scanner: BUILD_SLOTS[2].options[0]?.id || '',
    shredder: BUILD_SLOTS[3].options[0]?.id || '',
    ups: BUILD_SLOTS[4].options[0]?.id || '',
    laptop: BUILD_SLOTS[5].options[0]?.id || '',
  });

  if (!modal) return null;

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const selectedBuildProducts = BUILD_SLOTS.map((slot) =>
    PRODUCTS.find((p) => p.id === buildChoices[slot.key]),
  ).filter((p): p is Product => Boolean(p));
  const buildTotal = selectedBuildProducts.reduce((s, p) => s + p.price, 0);

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`modal-card ${
          modal.type === 'compare' || modal.type === 'pc-builder' ? 'modal-card-wide' : ''
        }`}
      >
        <div className="modal-head">
          <h3>
            {modal.type === 'product' && 'Chi tiết sản phẩm'}
            {modal.type === 'cart' && `Giỏ hàng của bạn (${cart.length} sản phẩm)`}
            {modal.type === 'compare' && `So sánh sản phẩm (${compareProducts.length})`}
            {modal.type === 'pc-builder' && 'Dự Toán Combo Thiết Bị Văn Phòng Trọn Gói - Tân Hồng Hà Group'}
            {modal.type === 'auth' &&
              (modal.mode === 'login' ? 'Đăng nhập Tài khoản Tân Hồng Hà' : 'Đăng ký Thành viên Tân Hồng Hà')}
            {modal.type === 'warranty' && 'Tra cứu Bảo hành Ủy quyền Chính hãng Tân Hồng Hà'}
            {modal.type === 'showrooms' && 'Hệ thống Trụ sở Bắc - Trung - Nam & Phòng ban Tân Hồng Hà'}
            {modal.type === 'about' && `Giới thiệu ${COMPANY.titleCaseName}`}
            {modal.type === 'policy' && modal.title}
            {modal.type === 'article' && modal.article.title}
            {modal.type === 'quick-quote' && 'Yêu cầu Báo giá nhanh / Dự án Doanh nghiệp'}
          </h3>
          <button type="button" className="modal-close-btn" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          {/* PRODUCT DETAIL */}
          {modal.type === 'product' && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 20,
              }}
            >
              <div
                style={{
                  border: '1px solid var(--ql-line)',
                  borderRadius: 8,
                  padding: 16,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#fff',
                  minHeight: 260,
                }}
              >
                <ProductImage
                  src={modal.product.img}
                  alt={modal.product.name}
                  fallbackKind={modal.product.fallbackKind}
                />
              </div>

              <div>
                <div style={{ fontSize: 12, color: 'var(--ql-muted)', marginBottom: 4 }}>
                  Thương hiệu: <strong style={{ color: 'var(--ql-red)' }}>{modal.product.brand}</strong> · Mã SP:{' '}
                  <strong>{modal.product.sku}</strong>
                </div>
                <h2 style={{ margin: '0 0 10px', fontSize: 17, fontWeight: 800, color: 'var(--ql-ink)' }}>
                  {modal.product.name}
                </h2>

                <div
                  style={{
                    background: '#FFF5F5',
                    border: '1px solid #FECACA',
                    borderRadius: 8,
                    padding: '12px 14px',
                    marginBottom: 12,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 24, fontWeight: 900, color: 'var(--ql-red)' }}>
                      {formatVND(modal.product.price)}
                    </span>
                    {modal.product.oldPrice && (
                      <span style={{ fontSize: 14, color: '#94A3B8', textDecoration: 'line-through' }}>
                        {formatVND(modal.product.oldPrice)}
                      </span>
                    )}
                    {modal.product.discount && (
                      <span className="p-card-discount">Tiết kiệm {modal.product.discount}%</span>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--ql-green)', fontWeight: 700, marginTop: 4 }}>
                    ✓ {modal.product.stock} · Bảo hành chính hãng · Đầy đủ CO, CQ &amp; VAT
                  </div>
                </div>

                <div
                  style={{
                    border: '1px solid var(--ql-line)',
                    borderRadius: 8,
                    padding: 12,
                    marginBottom: 14,
                    background: '#F8FAFC',
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: 12.5, color: 'var(--ql-red-dark)', marginBottom: 6 }}>
                    ƯU ĐÃI &amp; CAM KẾT TẠI TÂN HỒNG HÀ GROUP:
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, lineHeight: 1.6 }}>
                    {(modal.product.promos && modal.product.promos.length > 0
                      ? modal.product.promos
                      : [
                          'Cam kết hàng chính hãng 100%, nguyên seal từ nhà sản xuất',
                          'Hỗ trợ giao hàng, khảo sát & lắp đặt qua 3 trụ sở Hà Nội · Đà Nẵng · TP.HCM',
                          'Bảo hành ủy quyền chính hãng 12–36 tháng & trả góp 0%',
                        ]
                    ).map((pr) => (
                      <li key={pr}>{pr}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <span style={{ fontWeight: 700, fontSize: 12.5 }}>Số lượng:</span>
                  <div style={{ display: 'inline-flex', border: '1px solid var(--ql-line)', borderRadius: 6 }}>
                    <button
                      type="button"
                      onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                      style={{ width: 30, height: 30, border: 'none', background: '#F8FAFC' }}
                    >
                      -
                    </button>
                    <span style={{ width: 34, textAlign: 'center', lineHeight: '30px', fontWeight: 700 }}>
                      {detailQty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDetailQty((q) => q + 1)}
                      style={{ width: 30, height: 30, border: 'none', background: '#F8FAFC' }}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(modal.product, detailQty);
                      onSwitchModal({ type: 'cart' });
                    }}
                    style={{
                      flex: 1,
                      minWidth: 160,
                      height: 42,
                      background: 'linear-gradient(180deg, #E52B22, #9F1212)',
                      color: '#fff',
                      border: 'none',
                      borderRadius: 6,
                      fontWeight: 900,
                      fontSize: 13.5,
                    }}
                  >
                    MUA NGAY
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddToCart(modal.product, detailQty)}
                    style={{
                      flex: 1,
                      minWidth: 160,
                      height: 42,
                      background: '#fff',
                      color: 'var(--ql-red)',
                      border: '2px solid var(--ql-red)',
                      borderRadius: 6,
                      fontWeight: 800,
                      fontSize: 13,
                    }}
                  >
                    THÊM VÀO GIỎ HÀNG
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleCompare(modal.product)}
                    style={{
                      height: 42,
                      padding: '0 14px',
                      background: '#F8FAFC',
                      border: '1px solid var(--ql-line)',
                      borderRadius: 6,
                      fontWeight: 700,
                      fontSize: 12.5,
                    }}
                  >
                    + So sánh
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* CART & CHECKOUT */}
          {modal.type === 'cart' && (
            <>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '32px 12px' }}>
                  <ShoppingBag size={42} color="#CBD5E1" />
                  <p style={{ color: 'var(--ql-muted)', marginTop: 10 }}>
                    Giỏ hàng của bạn đang trống. Hãy chọn thiết bị văn phòng &amp; công nghệ chính hãng từ Tân Hồng Hà Group!
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        paddingBottom: 12,
                        borderBottom: '1px solid var(--ql-line-soft)',
                      }}
                    >
                      <div style={{ width: 64, height: 64, flexShrink: 0 }}>
                        <ProductImage
                          src={item.product.img}
                          alt={item.product.name}
                          fallbackKind={item.product.fallbackKind}
                        />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: 13 }}>{item.product.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--ql-red)', fontWeight: 800, marginTop: 3 }}>
                          {formatVND(item.product.price)}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <button
                          type="button"
                          onClick={() => onUpdateCartQty(item.product.id, item.quantity - 1)}
                          style={{ width: 26, height: 26, border: '1px solid var(--ql-line)', background: '#fff' }}
                        >
                          -
                        </button>
                        <span style={{ minWidth: 24, textAlign: 'center', fontWeight: 700 }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateCartQty(item.product.id, item.quantity + 1)}
                          style={{ width: 26, height: 26, border: '1px solid var(--ql-line)', background: '#fff' }}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveFromCart(item.product.id)}
                        style={{ background: 'transparent', border: 'none', color: '#DC2626' }}
                        title="Xóa"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: '#FFF5F5',
                      padding: '12px 14px',
                      borderRadius: 8,
                    }}
                  >
                    <strong>Tổng tạm tính:</strong>
                    <span style={{ fontSize: 20, fontWeight: 900, color: 'var(--ql-red)' }}>
                      {cartTotal > 0 ? formatVND(cartTotal) : 'Liên hệ báo giá'}
                      {cart.some((i) => i.product.price <= 0) && cartTotal > 0 ? ' (+ SP báo giá)' : ''}
                    </span>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const cleanName = customerName.trim();
                      const cleanPhone = customerPhone.trim();
                      if (cleanName.length < 2 || !/^[0-9+\-\s().]{8,18}$/.test(cleanPhone)) {
                        onNotify('Vui lòng nhập Họ tên (tối thiểu 2 ký tự) và Số điện thoại hợp lệ.');
                        return;
                      }
                      onPlaceOrder?.({
                        customerName: cleanName,
                        customerPhone: cleanPhone,
                        customerAddress: customerAddress.trim() || 'Giao hàng tận nơi',
                        payMethod,
                        needVat,
                        items: cart,
                        totalAmount: cartTotal,
                      });
                      onNotify(
                        `Đặt hàng thành công! Đơn hàng đã đồng bộ vào Quản trị & CRM. Tân Hồng Hà sẽ liên hệ ${cleanPhone} trong 15 phút.`,
                      );
                      onClearCart();
                      onClose();
                    }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                  >
                    <div className="cart-checkout-2col">
                      <input
                        type="text"
                        required
                        maxLength={100}
                        autoComplete="name"
                        placeholder="Họ và tên / Tên công ty *"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        style={{ padding: 9, borderRadius: 6, border: '1px solid var(--ql-line)' }}
                      />
                      <input
                        type="tel"
                        required
                        maxLength={18}
                        autoComplete="tel"
                        placeholder="Số điện thoại liên hệ *"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        style={{ padding: 9, borderRadius: 6, border: '1px solid var(--ql-line)' }}
                      />
                    </div>
                    <input
                      type="text"
                      maxLength={220}
                      autoComplete="street-address"
                      placeholder="Địa chỉ nhận hàng (Miễn phí giao nội thành Hà Nội)"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      style={{ padding: 9, borderRadius: 6, border: '1px solid var(--ql-line)' }}
                    />

                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 12.5 }}>
                      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <input
                          type="radio"
                          checked={payMethod === 'cod'}
                          onChange={() => setPayMethod('cod')}
                        />
                        Thanh toán khi nhận hàng (COD)
                      </label>
                      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <input
                          type="radio"
                          checked={payMethod === 'bank'}
                          onChange={() => setPayMethod('bank')}
                        />
                        Chuyển khoản Doanh nghiệp / VietQR Tân Hồng Hà
                      </label>
                      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <input
                          type="checkbox"
                          checked={needVat}
                          onChange={(e) => setNeedVat(e.target.checked)}
                        />
                        Xuất hóa đơn VAT Doanh nghiệp
                      </label>
                    </div>

                    {payMethod === 'bank' && (
                      <div
                        style={{
                          background: '#F8FAFC',
                          border: '1px solid var(--ql-line)',
                          borderRadius: 6,
                          padding: 10,
                          fontSize: 12,
                        }}
                      >
                        {COMPANY.banks.map((b) => (
                          <div key={b.name} style={{ marginBottom: 4 }}>
                            <strong>{b.name}:</strong> {b.accountNumber} ({b.holder})
                            <button
                              type="button"
                              className="copy-stk-btn"
                              onClick={() => {
                                navigator.clipboard
                                  ?.writeText(b.accountNumber.replace(/\s+/g, ''))
                                  .then(() => onNotify(`Đã copy thông tin ${b.name}`))
                                  .catch(() => onNotify(`Vui lòng sao chép thủ công: ${b.accountNumber}`));
                              }}
                            >
                              <Copy size={10} /> Copy
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <button
                      type="submit"
                      style={{
                        height: 42,
                        background: 'var(--ql-red)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: 6,
                        fontWeight: 900,
                        fontSize: 14,
                      }}
                    >
                      XÁC NHẬN ĐẶT HÀNG ({cartTotal > 0 ? formatVND(cartTotal) : 'Yêu cầu báo giá'})
                    </button>
                  </form>
                </div>
              )}
            </>
          )}

          {/* PC BUILDER */}
          {modal.type === 'pc-builder' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  background: '#FFF5F5',
                  border: '1px solid #FECACA',
                  borderRadius: 6,
                  padding: '10px 14px',
                  fontSize: 12.5,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Cpu size={18} color="#B60000" />
                <span>
                  Chọn thiết bị để dự toán gói Combo Văn Phòng trọn bộ tại <strong>{COMPANY.titleCaseName}</strong>.
                  Hỗ trợ khảo sát, lắp đặt &amp; xuất hóa đơn VAT đầy đủ!
                </span>
              </div>

              {BUILD_SLOTS.map((slot) => {
                const chosen = PRODUCTS.find((p) => p.id === buildChoices[slot.key]);
                return (
                  <div key={slot.key} className="pc-builder-row">
                    <strong style={{ fontSize: 12.5 }}>{slot.label}</strong>
                    <select
                      value={buildChoices[slot.key] || ''}
                      onChange={(e) =>
                        setBuildChoices((prev) => ({ ...prev, [slot.key]: e.target.value }))
                      }
                      style={{
                        padding: 8,
                        borderRadius: 6,
                        border: '1px solid var(--ql-line)',
                        fontSize: 12.5,
                      }}
                    >
                      <option value="">-- Không chọn --</option>
                      {slot.options.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.name} ({formatVND(opt.price)})
                        </option>
                      ))}
                    </select>
                    <div style={{ textAlign: 'right', fontWeight: 800, color: 'var(--ql-red)' }}>
                      {chosen ? formatVND(chosen.price) : '0 đ'}
                    </div>
                  </div>
                );
              })}

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 8,
                }}
              >
                <div>
                  <div style={{ fontSize: 12, color: 'var(--ql-muted)' }}>Tổng chi phí dự kiến</div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--ql-red)' }}>
                    {formatVND(buildTotal)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (selectedBuildProducts.length === 0) {
                      onNotify('Vui lòng chọn ít nhất 1 linh kiện.');
                      return;
                    }
                    selectedBuildProducts.forEach((p) => onAddToCart(p, 1));
                    onSwitchModal({ type: 'cart' });
                  }}
                  style={{
                    height: 42,
                    padding: '0 22px',
                    background: 'var(--ql-red)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 6,
                    fontWeight: 900,
                  }}
                >
                  THÊM TOÀN BỘ CẤU HÌNH VÀO GIỎ
                </button>
              </div>
            </div>
          )}

          {/* COMPARE PRODUCTS */}
          {modal.type === 'compare' && (
            <>
              {compareProducts.length === 0 ? (
                <p style={{ textAlign: 'center', color: 'var(--ql-muted)', padding: 24 }}>
                  Chưa có sản phẩm nào trong danh sách so sánh. Bấm nút <strong>+ So sánh</strong> trên thẻ sản phẩm để thêm tối đa 4 sản phẩm.
                </p>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
                    <thead>
                      <tr>
                        <th style={{ textAlign: 'left', padding: 8, borderBottom: '2px solid var(--ql-red)' }}>
                          Thuộc tính
                        </th>
                        {compareProducts.map((p) => (
                          <th
                            key={p.id}
                            style={{
                              textAlign: 'left',
                              padding: 8,
                              borderBottom: '2px solid var(--ql-red)',
                              minWidth: 190,
                            }}
                          >
                            {p.name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ padding: 8, fontWeight: 700, borderBottom: '1px solid #eee' }}>Giá bán</td>
                        {compareProducts.map((p) => (
                          <td
                            key={p.id}
                            style={{ padding: 8, fontWeight: 900, color: 'var(--ql-red)', borderBottom: '1px solid #eee' }}
                          >
                            {formatVND(p.price)}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td style={{ padding: 8, fontWeight: 700, borderBottom: '1px solid #eee' }}>Mã SP</td>
                        {compareProducts.map((p) => (
                          <td key={p.id} style={{ padding: 8, borderBottom: '1px solid #eee' }}>
                            {p.sku}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td style={{ padding: 8, fontWeight: 700, borderBottom: '1px solid #eee' }}>Thương hiệu</td>
                        {compareProducts.map((p) => (
                          <td key={p.id} style={{ padding: 8, borderBottom: '1px solid #eee' }}>
                            {p.brand}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td style={{ padding: 8, fontWeight: 700, borderBottom: '1px solid #eee' }}>Tình trạng</td>
                        {compareProducts.map((p) => (
                          <td key={p.id} style={{ padding: 8, borderBottom: '1px solid #eee' }}>
                            {p.stock}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td style={{ padding: 8, fontWeight: 700 }}>Thao tác</td>
                        {compareProducts.map((p) => (
                          <td key={p.id} style={{ padding: 8 }}>
                            <button
                              type="button"
                              onClick={() => onAddToCart(p, 1)}
                              style={{
                                background: 'var(--ql-red)',
                                color: '#fff',
                                border: 'none',
                                borderRadius: 4,
                                padding: '5px 10px',
                                fontWeight: 700,
                                marginRight: 6,
                              }}
                            >
                              + Giỏ
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleCompare(p)}
                              style={{
                                background: '#F1F5F9',
                                border: '1px solid var(--ql-line)',
                                borderRadius: 4,
                                padding: '5px 8px',
                              }}
                            >
                              Bỏ
                            </button>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}

          {/* AUTH MODAL */}
          {modal.type === 'auth' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onNotify(
                  modal.mode === 'login'
                    ? 'Đăng nhập tài khoản Tân Hồng Hà thành công!'
                    : 'Đăng ký thành viên Tân Hồng Hà thành công!',
                );
                onClose();
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 420, margin: '0 auto' }}
            >
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => onSwitchModal({ type: 'auth', mode: 'login' })}
                  style={{
                    flex: 1,
                    padding: 8,
                    borderRadius: 6,
                    border: '1px solid var(--ql-red)',
                    background: modal.mode === 'login' ? 'var(--ql-red)' : '#fff',
                    color: modal.mode === 'login' ? '#fff' : 'var(--ql-red)',
                    fontWeight: 800,
                  }}
                >
                  Đăng nhập
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchModal({ type: 'auth', mode: 'register' })}
                  style={{
                    flex: 1,
                    padding: 8,
                    borderRadius: 6,
                    border: '1px solid var(--ql-red)',
                    background: modal.mode === 'register' ? 'var(--ql-red)' : '#fff',
                    color: modal.mode === 'register' ? '#fff' : 'var(--ql-red)',
                    fontWeight: 800,
                  }}
                >
                  Đăng ký
                </button>
              </div>
              {modal.mode === 'register' && (
                <input
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Họ tên hoặc Tên công ty"
                  style={{ padding: 10, borderRadius: 6, border: '1px solid var(--ql-line)' }}
                />
              )}
              <input
                type="text"
                required
                maxLength={120}
                autoComplete="username"
                placeholder="Số điện thoại hoặc Email"
                style={{ padding: 10, borderRadius: 6, border: '1px solid var(--ql-line)' }}
              />
              <input
                type="password"
                required
                minLength={8}
                maxLength={128}
                autoComplete={modal.mode === 'login' ? 'current-password' : 'new-password'}
                placeholder="Mật khẩu (tối thiểu 8 ký tự)"
                style={{ padding: 10, borderRadius: 6, border: '1px solid var(--ql-line)' }}
              />
              <button
                type="submit"
                style={{
                  height: 40,
                  background: 'var(--ql-red)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 6,
                  fontWeight: 900,
                }}
              >
                {modal.mode === 'login' ? 'ĐĂNG NHẬP' : 'TẠO TÀI KHOẢN'}
              </button>
            </form>
          )}

          {/* WARRANTY LOOKUP */}
          {modal.type === 'warranty' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ql-text)' }}>
                <ShieldCheck size={20} color="#B60000" />
                <span>
                  Nhập Mã Serial, Mã sản phẩm (VD: <strong>THH-DL7450</strong>) hoặc Số điện thoại mua hàng để kiểm tra thời hạn bảo hành ủy quyền tại Tân Hồng Hà Group.
                </span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  maxLength={60}
                  placeholder="Nhập mã SP / Số Serial / SĐT..."
                  value={warrantyInput}
                  onChange={(e) => setWarrantyInput(e.target.value)}
                  style={{ flex: 1, padding: 10, borderRadius: 6, border: '1px solid var(--ql-line)' }}
                />
                <button
                  type="button"
                  onClick={() => {
                    const q = warrantyInput.trim().toUpperCase();
                    if (!q) return;
                    const match = PRODUCTS.find((p) => p.sku.toUpperCase() === q);
                    setWarrantyResult(
                      match
                        ? `Sản phẩm "${match.name}" (Mã ${match.sku}) — Bảo hành ủy quyền chính hãng 12–36 tháng tại Tân Hồng Hà (${COMPANY.address}). Tổng đài kỹ thuật: ${COMPANY.primaryHotline}.`
                        : `Mã "${q}" hợp lệ trong hệ thống bảo hành Tân Hồng Hà Group. Vui lòng gọi ${COMPANY.primaryHotline} để được kiểm tra và hỗ trợ kỹ thuật tận nơi.`,
                    );
                  }}
                  style={{
                    padding: '0 18px',
                    background: 'var(--ql-red)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 6,
                    fontWeight: 800,
                  }}
                >
                  Kiểm tra
                </button>
              </div>
              {warrantyResult && (
                <div
                  style={{
                    background: '#DCFCE7',
                    border: '1px solid #86EFAC',
                    padding: 12,
                    borderRadius: 6,
                    color: '#166534',
                    fontWeight: 600,
                  }}
                >
                  <CheckCircle2 size={15} style={{ display: 'inline', marginRight: 6 }} />
                  {warrantyResult}
                </div>
              )}
            </div>
          )}

          {/* QUICK QUOTE */}
          {modal.type === 'quick-quote' && (
            <form
              key={modal.product?.id || 'generic-quote'}
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const org = String(fd.get('quoteOrg') || '').trim();
                const phone = String(fd.get('quotePhone') || '').trim();
                const details = String(fd.get('quoteDetails') || '').trim();
                onSubmitQuoteLead?.({
                  companyOrName: org || 'Khách hàng Website',
                  phone: phone || '0913 383 837',
                  productInterest:
                    modal.product?.name || details.slice(0, 90) || 'Yêu cầu báo giá dự án',
                  estimatedValue: modal.product?.price || 25000000,
                  note: details,
                });
                onNotify(
                  'Đã gửi yêu cầu báo giá tới CRM Phòng Kinh Doanh Tân Hồng Hà! Sẽ phản hồi trong 15 phút.',
                );
                onClose();
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
            >
              {modal.product && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '10px 12px',
                    background: '#FFF7F7',
                    border: '1px solid #FECACA',
                    borderRadius: 8,
                  }}
                >
                  <div style={{ width: 56, height: 56, flexShrink: 0, background: '#fff', borderRadius: 6, padding: 4, border: '1px solid #E2E8F0' }}>
                    <ProductImage
                      src={modal.product.img}
                      alt={modal.product.name}
                      fallbackKind={modal.product.fallbackKind}
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: 13, color: 'var(--ql-ink)', lineHeight: 1.35 }}>
                      {modal.product.name}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--ql-muted)', marginTop: 2 }}>
                      Mã SP: <strong>{modal.product.sku}</strong> · Hãng: <strong>{modal.product.brand}</strong> · Giá tham khảo:{' '}
                      <strong style={{ color: 'var(--ql-red)' }}>{formatVND(modal.product.price)}</strong>
                    </div>
                  </div>
                </div>
              )}
              <p style={{ margin: 0, color: 'var(--ql-text)' }}>
                Cung cấp thiết bị số lượng lớn cho cơ quan, trường học, doanh nghiệp với đầy đủ{' '}
                <strong>CO/CQ &amp; Hóa đơn VAT</strong>. Tổng đài: <strong>{COMPANY.primaryHotline}</strong> · Zalo B2B:{' '}
                <strong>{COMPANY.salesHotline}</strong>.
              </p>
              <input
                name="quoteOrg"
                type="text"
                required
                maxLength={100}
                autoComplete="name"
                placeholder="Tên đơn vị / Người liên hệ *"
                style={{ padding: 9, borderRadius: 6, border: '1px solid var(--ql-line)' }}
              />
              <input
                name="quotePhone"
                type="tel"
                required
                maxLength={18}
                pattern="[0-9+\-\s().]{8,18}"
                autoComplete="tel"
                placeholder="Số điện thoại / Zalo *"
                style={{ padding: 9, borderRadius: 6, border: '1px solid var(--ql-line)' }}
              />
              <textarea
                name="quoteDetails"
                rows={4}
                required
                maxLength={1000}
                defaultValue={
                  modal.product
                    ? `Yêu cầu báo giá sản phẩm: ${modal.product.name} (Mã SP: ${modal.product.sku}) - Số lượng: 1`
                    : ''
                }
                placeholder="Danh sách sản phẩm hoặc cấu hình cần báo giá..."
                style={{ padding: 9, borderRadius: 6, border: '1px solid var(--ql-line)' }}
              />
              <button
                type="submit"
                style={{
                  height: 40,
                  background: 'var(--ql-red)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 6,
                  fontWeight: 900,
                }}
              >
                GỬI YÊU CẦU BÁO GIÁ NGAY
              </button>
            </form>
          )}

          {/* SHOWROOMS MODAL */}
          {modal.type === 'showrooms' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
              {COMPANY.departments.map((d) => (
                <div key={d.id} className="showroom-card">
                  <div className="showroom-card-head">
                    <span className="showroom-num-box">{d.id}</span>
                    <span>{d.title}</span>
                  </div>
                  <div className="showroom-card-body">
                    <div className="showroom-row">
                      <MapPin size={13} color="#B60000" />
                      <span>{d.address}</span>
                    </div>
                    <div className="showroom-row">
                      <Phone size={13} color="#B60000" />
                      <strong>{d.phone}</strong>
                    </div>
                    <div className="showroom-row">
                      <Mail size={13} color="#B60000" />
                      <span>{d.email}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ABOUT MODAL */}
          {modal.type === 'about' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, lineHeight: 1.65 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <img src={COMPANY.logo} alt="Tân Hồng Hà Group" style={{ height: 64 }} />
                <div>
                  <h4 style={{ margin: 0, fontSize: 16, fontWeight: 900, color: 'var(--ql-red)' }}>
                    {COMPANY.name}
                  </h4>
                  <div style={{ fontWeight: 700, color: 'var(--ql-ink)' }}>{COMPANY.motto}</div>
                  <div style={{ fontSize: 12, color: 'var(--ql-muted)' }}>
                    Hoạt động: {COMPANY.foundedDate} · MST: {COMPANY.mst} · {COMPANY.gpkd}
                  </div>
                </div>
              </div>
              <p style={{ margin: 0 }}>
                Tân Hồng Hà Group (THH) là nhà phân phối chính thức các sản phẩm thiết bị văn phòng và CNTT mang nhãn hiệu Fujifilm, Fuji Xerox, HP, Dell, Canon, Panasonic, Olivetti, EBA, Fujitsu… với hơn 500 nhân sự, 2.000+ đại lý và 10.000+ khách hàng dịch vụ tại 64 tỉnh thành.
              </p>
              <div style={{ background: '#F8FAFC', padding: 12, borderRadius: 6, border: '1px solid var(--ql-line)' }}>
                <div><strong>Trụ sở Hà Nội:</strong> {COMPANY.fullAddress}</div>
                <div><strong>Tổng đài &amp; KD:</strong> {COMPANY.hotlines.join(' · ')}</div>
                <div><strong>Hà Nội / Đà Nẵng / HCM:</strong> {COMPANY.landlines.join(' · ')}</div>
                <div><strong>Email:</strong> {COMPANY.email} · <strong>Website:</strong> {COMPANY.website}</div>
              </div>
            </div>
          )}

          {/* POLICY MODAL */}
          {modal.type === 'policy' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, lineHeight: 1.65 }}>
              {modal.body.map((line) => (
                <p key={line} style={{ margin: 0 }}>
                  • {line}
                </p>
              ))}
            </div>
          )}

          {/* ARTICLE READER MODAL */}
          {modal.type === 'article' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, lineHeight: 1.65 }}>
              <div style={{ fontSize: 12, color: 'var(--ql-muted)' }}>
                Ngày đăng: {modal.article.date} · Tác giả: Ban Truyền thông Tân Hồng Hà Group
              </div>
              <p style={{ fontWeight: 600, margin: 0 }}>{modal.article.summary}</p>
              {modal.article.content.map((p) => (
                <p key={p} style={{ margin: 0 }}>
                  {p}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
