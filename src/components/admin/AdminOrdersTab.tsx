import React, { useMemo, useState } from 'react';
import {
  Search,
  Eye,
  Trash2,
  Download,
  Plus,
  X,
  Printer,
} from 'lucide-react';
import { OrderRecord, OrderStatus, PaymentStatus } from '../../types/admin';
import { Product } from '../../types';
import { formatVND } from '../../data/products';
import { exportRowsToCsv, formatNowVN } from '../../data/adminStore';

interface AdminOrdersTabProps {
  orders: OrderRecord[];
  products: Product[];
  staffNames: string[];
  currentUserName: string;
  canEdit: boolean;
  canDelete: boolean;
  onUpdateOrder: (orderId: string, patch: Partial<OrderRecord>, logAction: string) => void;
  onCreateOrder: (order: OrderRecord) => void;
  onDeleteOrder: (orderId: string, code: string) => void;
}

const STATUS_OPTIONS: { id: OrderStatus; label: string; color: string }[] = [
  { id: 'new', label: 'Mới tiếp nhận', color: '#2563EB' },
  { id: 'confirmed', label: 'Đã xác nhận', color: '#7C3AED' },
  { id: 'shipping', label: 'Đang giao / Lắp đặt', color: '#D97706' },
  { id: 'completed', label: 'Hoàn thành', color: '#16A34A' },
  { id: 'cancelled', label: 'Đã hủy', color: '#DC2626' },
];

const PAYMENT_OPTIONS: { id: PaymentStatus; label: string; color: string }[] = [
  { id: 'unpaid', label: 'Chưa thanh toán', color: '#64748B' },
  { id: 'deposited', label: 'Đã đặt cọc', color: '#D97706' },
  { id: 'paid', label: 'Đã thanh toán', color: '#16A34A' },
];

export const AdminOrdersTab: React.FC<AdminOrdersTabProps> = ({
  orders,
  products,
  staffNames,
  currentUserName,
  canEdit,
  canDelete,
  onUpdateOrder,
  onCreateOrder,
  onDeleteOrder,
}) => {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [viewingOrder, setViewingOrder] = useState<OrderRecord | null>(null);
  const [creating, setCreating] = useState(false);

  const [newCustomer, setNewCustomer] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newBranch, setNewBranch] = useState<'Hà Nội' | 'Đà Nẵng' | 'TP.HCM'>('Hà Nội');
  const [newProductId, setNewProductId] = useState(products[0]?.id || '');
  const [newQty, setNewQty] = useState(1);
  const [newNote, setNewNote] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== 'all' && o.status !== statusFilter) return false;
      if (!q) return true;
      return (
        o.code.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerPhone.toLowerCase().includes(q)
      );
    });
  }, [orders, query, statusFilter]);

  const handleExport = () => {
    exportRowsToCsv(
      'tanhongha-don-hang.csv',
      ['Mã đơn', 'Khách hàng', 'SĐT', 'Chi nhánh', 'Tổng tiền', 'Trạng thái', 'Thanh toán', 'Ngày tạo'],
      filtered.map((o) => [
        o.code,
        o.customerName,
        o.customerPhone,
        o.branch,
        o.totalAmount,
        STATUS_OPTIONS.find((s) => s.id === o.status)?.label || o.status,
        PAYMENT_OPTIONS.find((p) => p.id === o.paymentStatus)?.label || o.paymentStatus,
        o.createdAt,
      ]),
    );
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const chosen = products.find((p) => p.id === newProductId) || products[0];
    if (!chosen || !newCustomer.trim() || !newPhone.trim()) return;
    const qty = Math.max(1, Number(newQty) || 1);
    const total = (chosen.price || 0) * qty;
    const nowCode = `THH-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${String(
      orders.length + 1,
    ).padStart(2, '0')}`;

    const created: OrderRecord = {
      id: `ord-${Date.now()}`,
      code: nowCode,
      customerName: newCustomer.trim(),
      customerPhone: newPhone.trim(),
      customerAddress: newAddress.trim() || `Chi nhánh ${newBranch}`,
      branch: newBranch,
      payMethod: 'bank',
      needVat: true,
      items: [
        {
          productId: chosen.id,
          sku: chosen.sku,
          name: chosen.name,
          price: chosen.price,
          quantity: qty,
        },
      ],
      totalAmount: total,
      status: 'confirmed',
      paymentStatus: 'unpaid',
      assignedTo: currentUserName,
      note: newNote.trim(),
      source: 'CRM B2B',
      createdAt: formatNowVN(),
    };
    onCreateOrder(created);
    setCreating(false);
    setNewCustomer('');
    setNewPhone('');
    setNewAddress('');
    setNewNote('');
  };

  return (
    <div className="adm-tab-stack">
      <div className="adm-toolbar">
        <div className="adm-toolbar-left">
          <div className="adm-search-box">
            <Search size={15} color="#64748B" />
            <input
              type="text"
              placeholder="Tìm mã đơn, tên khách hàng, số điện thoại..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="adm-status-pills">
            <button
              type="button"
              className={`adm-chip ${statusFilter === 'all' ? 'active' : ''}`}
              onClick={() => setStatusFilter('all')}
            >
              Tất cả ({orders.length})
            </button>
            {STATUS_OPTIONS.map((st) => (
              <button
                key={st.id}
                type="button"
                className={`adm-chip ${statusFilter === st.id ? 'active' : ''}`}
                onClick={() => setStatusFilter(st.id)}
              >
                {st.label} ({orders.filter((o) => o.status === st.id).length})
              </button>
            ))}
          </div>
        </div>

        <div className="adm-toolbar-right">
          <button type="button" className="adm-btn-secondary" onClick={handleExport}>
            <Download size={14} /> Xuất CSV
          </button>
          {canEdit && (
            <button type="button" className="adm-btn-primary" onClick={() => setCreating(true)}>
              <Plus size={15} /> Tạo đơn B2B
            </button>
          )}
        </div>
      </div>

      <div className="adm-panel">
        <div className="adm-panel-head">
          <h3>Quản lý Đơn hàng ({filtered.length}) — Tự động nhận đơn từ Giỏ hàng Website</h3>
        </div>
        <div className="adm-table-scroll">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Mã đơn &amp; Nguồn</th>
                <th>Khách hàng</th>
                <th>Sản phẩm</th>
                <th>Tổng tiền</th>
                <th>Trạng thái đơn</th>
                <th>Thanh toán</th>
                <th>Phụ trách</th>
                <th style={{ textAlign: 'right' }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((ord) => (
                <tr key={ord.id}>
                  <td>
                    <strong>{ord.code}</strong>
                    <div className="adm-sub-cell">
                      {ord.source} · {ord.branch}
                    </div>
                    <div className="adm-sub-cell">{ord.createdAt}</div>
                  </td>
                  <td>
                    <div className="adm-prod-title">{ord.customerName}</div>
                    <div className="adm-sub-cell">
                      {ord.customerPhone} {ord.needVat ? '· Có VAT' : ''}
                    </div>
                  </td>
                  <td>
                    <div className="adm-cell-ellipsis">
                      {ord.items[0]?.name || 'Đơn hàng dự án'}
                    </div>
                    <div className="adm-sub-cell">
                      {ord.items.reduce((s, i) => s + i.quantity, 0)} sản phẩm ({ord.items.length} mã)
                    </div>
                  </td>
                  <td style={{ fontWeight: 800, color: '#B60000', whiteSpace: 'nowrap' }}>
                    {formatVND(ord.totalAmount)}
                  </td>
                  <td>
                    <select
                      className="adm-inline-select"
                      disabled={!canEdit}
                      value={ord.status}
                      onChange={(e) => {
                        const nextStatus = e.target.value as OrderStatus;
                        const lbl =
                          STATUS_OPTIONS.find((s) => s.id === nextStatus)?.label || nextStatus;
                        onUpdateOrder(
                          ord.id,
                          { status: nextStatus },
                          `Chuyển trạng thái đơn ${ord.code} sang "${lbl}"`,
                        );
                      }}
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <select
                      className="adm-inline-select"
                      disabled={!canEdit}
                      value={ord.paymentStatus}
                      onChange={(e) => {
                        const nextPay = e.target.value as PaymentStatus;
                        const lbl =
                          PAYMENT_OPTIONS.find((p) => p.id === nextPay)?.label || nextPay;
                        onUpdateOrder(
                          ord.id,
                          { paymentStatus: nextPay },
                          `Cập nhật thanh toán đơn ${ord.code}: "${lbl}"`,
                        );
                      }}
                    >
                      {PAYMENT_OPTIONS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <select
                      className="adm-inline-select"
                      disabled={!canEdit}
                      value={ord.assignedTo}
                      onChange={(e) =>
                        onUpdateOrder(
                          ord.id,
                          { assignedTo: e.target.value },
                          `Phân công nhân viên "${e.target.value}" phụ trách đơn ${ord.code}`,
                        )
                      }
                    >
                      {staffNames.map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <button
                      type="button"
                      className="adm-icon-btn"
                      title="Xem chi tiết & In phiếu"
                      onClick={() => setViewingOrder(ord)}
                    >
                      <Eye size={14} />
                    </button>
                    {canDelete && (
                      <button
                        type="button"
                        className="adm-icon-btn danger"
                        title="Xóa đơn hàng"
                        onClick={() => onDeleteOrder(ord.id, ord.code)}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {viewingOrder && (
        <div className="adm-modal-backdrop" onClick={() => setViewingOrder(null)}>
          <div className="adm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-head">
              <h3>Chi tiết Đơn hàng {viewingOrder.code}</h3>
              <button type="button" onClick={() => setViewingOrder(null)}>
                <X size={16} />
              </button>
            </div>
            <div className="adm-modal-body">
              <div className="adm-order-meta-grid">
                <div>
                  <strong>Khách hàng / Đơn vị:</strong> {viewingOrder.customerName}
                </div>
                <div>
                  <strong>Điện thoại:</strong> {viewingOrder.customerPhone}
                </div>
                <div>
                  <strong>Địa chỉ giao lắp:</strong> {viewingOrder.customerAddress}
                </div>
                <div>
                  <strong>Chi nhánh xử lý:</strong> {viewingOrder.branch} ·{' '}
                  <strong>VAT:</strong> {viewingOrder.needVat ? 'Có xuất VAT' : 'Không'}
                </div>
                <div>
                  <strong>Thanh toán:</strong>{' '}
                  {viewingOrder.payMethod === 'bank' ? 'Chuyển khoản / VietQR' : 'COD'}
                </div>
                <div>
                  <strong>Nhân viên phụ trách:</strong> {viewingOrder.assignedTo}
                </div>
              </div>

              <table className="adm-table adm-table-compact" style={{ marginTop: 14 }}>
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Tên sản phẩm</th>
                    <th>SL</th>
                    <th>Đơn giá</th>
                    <th>Thành tiền</th>
                  </tr>
                </thead>
                <tbody>
                  {viewingOrder.items.map((it) => (
                    <tr key={`${viewingOrder.id}-${it.productId}`}>
                      <td>{it.sku}</td>
                      <td>{it.name}</td>
                      <td>{it.quantity}</td>
                      <td>{formatVND(it.price)}</td>
                      <td style={{ fontWeight: 700 }}>{formatVND(it.price * it.quantity)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="adm-order-total-row">
                <span>Ghi chú: {viewingOrder.note || 'Không có ghi chú'}</span>
                <strong>Tổng cộng: {formatVND(viewingOrder.totalAmount)}</strong>
              </div>

              <div className="adm-modal-actions">
                <button
                  type="button"
                  className="adm-btn-secondary"
                  onClick={() => window.print()}
                >
                  <Printer size={14} /> In phiếu đơn hàng
                </button>
                <button
                  type="button"
                  className="adm-btn-primary"
                  onClick={() => setViewingOrder(null)}
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Order Modal */}
      {creating && (
        <div className="adm-modal-backdrop" onClick={() => setCreating(false)}>
          <div className="adm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-head">
              <h3>Tạo Đơn hàng Doanh nghiệp / B2B mới</h3>
              <button type="button" onClick={() => setCreating(false)}>
                <X size={16} />
              </button>
            </div>
            <form className="adm-modal-form" onSubmit={handleCreateSubmit}>
              <div className="adm-form-grid">
                <label className="adm-field adm-field-full">
                  <span>Tên công ty / Khách hàng *</span>
                  <input
                    required
                    value={newCustomer}
                    onChange={(e) => setNewCustomer(e.target.value)}
                    placeholder="VD: Công ty Cổ phần Tập đoàn..."
                  />
                </label>
                <label className="adm-field">
                  <span>Số điện thoại *</span>
                  <input
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="0913 383 837"
                  />
                </label>
                <label className="adm-field">
                  <span>Chi nhánh xử lý</span>
                  <select
                    value={newBranch}
                    onChange={(e) =>
                      setNewBranch(e.target.value as 'Hà Nội' | 'Đà Nẵng' | 'TP.HCM')
                    }
                  >
                    <option value="Hà Nội">Hà Nội</option>
                    <option value="Đà Nẵng">Đà Nẵng</option>
                    <option value="TP.HCM">TP.HCM</option>
                  </select>
                </label>
                <label className="adm-field adm-field-full">
                  <span>Chọn sản phẩm</span>
                  <select
                    value={newProductId}
                    onChange={(e) => setNewProductId(e.target.value)}
                  >
                    {products.slice(0, 80).map((p) => (
                      <option key={p.id} value={p.id}>
                        [{p.sku}] {p.name} — {formatVND(p.price)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="adm-field">
                  <span>Số lượng</span>
                  <input
                    type="number"
                    min={1}
                    value={newQty}
                    onChange={(e) => setNewQty(Number(e.target.value))}
                  />
                </label>
                <label className="adm-field">
                  <span>Địa chỉ giao hàng</span>
                  <input
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    placeholder="Số nhà, quận/huyện, tỉnh thành..."
                  />
                </label>
                <label className="adm-field adm-field-full">
                  <span>Ghi chú giao lắp / VAT</span>
                  <textarea
                    rows={2}
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                  />
                </label>
              </div>
              <div className="adm-modal-actions">
                <button
                  type="button"
                  className="adm-btn-secondary"
                  onClick={() => setCreating(false)}
                >
                  Hủy
                </button>
                <button type="submit" className="adm-btn-primary">
                  Tạo đơn hàng
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
