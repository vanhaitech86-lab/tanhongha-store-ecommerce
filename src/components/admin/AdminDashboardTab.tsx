import React from 'react';
import {
  TrendingUp,
  ShoppingBag,
  Users,
  Package,
  Clock,
  CheckCircle2,
  Briefcase,
  Activity,
  ArrowRight,
} from 'lucide-react';
import { Product } from '../../types';
import { AdminState, OrderStatus } from '../../types/admin';
import { formatVND } from '../../data/products';

interface AdminDashboardTabProps {
  state: AdminState;
  liveProducts: Product[];
  onNavigateTab: (tab: 'products' | 'orders' | 'crm' | 'users') => void;
}

const ORDER_STATUS_META: Record<OrderStatus, { label: string; color: string }> = {
  new: { label: 'Mới tiếp nhận', color: '#2563EB' },
  confirmed: { label: 'Đã xác nhận', color: '#7C3AED' },
  shipping: { label: 'Đang giao / Lắp đặt', color: '#D97706' },
  completed: { label: 'Hoàn thành', color: '#16A34A' },
  cancelled: { label: 'Đã hủy', color: '#DC2626' },
};

export const AdminDashboardTab: React.FC<AdminDashboardTabProps> = ({
  state,
  liveProducts,
  onNavigateTab,
}) => {
  const validOrders = state.orders.filter((o) => o.status !== 'cancelled');
  const totalRevenue = validOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrders = state.orders.filter(
    (o) => o.status === 'new' || o.status === 'confirmed' || o.status === 'shipping',
  ).length;
  const pipelineValue = state.leads
    .filter((l) => l.stage !== 'lost')
    .reduce((sum, l) => sum + l.estimatedValue, 0);
  const inStockCount = liveProducts.filter((p) => p.stock === 'Còn hàng').length;

  const statusCounts = (['new', 'confirmed', 'shipping', 'completed', 'cancelled'] as OrderStatus[]).map(
    (st) => ({
      status: st,
      ...ORDER_STATUS_META[st],
      count: state.orders.filter((o) => o.status === st).length,
    }),
  );
  const maxOrderCount = Math.max(1, ...statusCounts.map((s) => s.count));

  const branchSales = (['Hà Nội', 'Đà Nẵng', 'TP.HCM'] as const).map((branch) => {
    const rev = validOrders
      .filter((o) => o.branch === branch)
      .reduce((s, o) => s + o.totalAmount, 0);
    return { branch, rev };
  });
  const maxBranchRev = Math.max(1, ...branchSales.map((b) => b.rev));

  return (
    <div className="adm-tab-stack">
      {/* 4 KPI Summary Cards */}
      <div className="adm-kpi-grid">
        <div className="adm-kpi-card">
          <div className="adm-kpi-icon" style={{ background: '#FEF2F2', color: '#B60000' }}>
            <TrendingUp size={22} />
          </div>
          <div className="adm-kpi-meta">
            <span>Doanh thu đơn hàng</span>
            <strong>{formatVND(totalRevenue)}</strong>
            <small>{validOrders.length} đơn hợp lệ đang ghi nhận</small>
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-icon" style={{ background: '#EFF6FF', color: '#1D4ED8' }}>
            <ShoppingBag size={22} />
          </div>
          <div className="adm-kpi-meta">
            <span>Đơn hàng cần xử lý</span>
            <strong>{pendingOrders} đơn</strong>
            <small>Tổng {state.orders.length} đơn hàng trên hệ thống</small>
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-icon" style={{ background: '#ECFDF5', color: '#047857' }}>
            <Briefcase size={22} />
          </div>
          <div className="adm-kpi-meta">
            <span>Giá trị Pipeline CRM</span>
            <strong>{formatVND(pipelineValue)}</strong>
            <small>
              {state.leads.length} cơ hội B2B · {state.customers.length} khách hàng
            </small>
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-icon" style={{ background: '#FFFBEB', color: '#B45309' }}>
            <Package size={22} />
          </div>
          <div className="adm-kpi-meta">
            <span>Sản phẩm trên Website</span>
            <strong>{liveProducts.length} SP</strong>
            <small>
              {inStockCount} sẵn hàng · {liveProducts.length - inStockCount} đặt hàng/hết
            </small>
          </div>
        </div>
      </div>

      {/* 2-Column Analytics */}
      <div className="adm-2col-grid">
        <div className="adm-panel">
          <div className="adm-panel-head">
            <h3>
              <Clock size={16} color="#1D4ED8" /> Phân bổ trạng thái Đơn hàng
            </h3>
            <button type="button" className="adm-link-btn" onClick={() => onNavigateTab('orders')}>
              Quản lý đơn <ArrowRight size={13} />
            </button>
          </div>
          <div className="adm-bars-list">
            {statusCounts.map((item) => (
              <div key={item.status} className="adm-bar-row">
                <div className="adm-bar-label">
                  <span>{item.label}</span>
                  <strong>{item.count} đơn</strong>
                </div>
                <div className="adm-bar-track">
                  <div
                    className="adm-bar-fill"
                    style={{
                      width: `${Math.max(6, (item.count / maxOrderCount) * 100)}%`,
                      background: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="adm-panel">
          <div className="adm-panel-head">
            <h3>
              <CheckCircle2 size={16} color="#047857" /> Doanh thu theo Chi nhánh Tân Hồng Hà
            </h3>
            <button type="button" className="adm-link-btn" onClick={() => onNavigateTab('crm')}>
              Mở CRM B2B <ArrowRight size={13} />
            </button>
          </div>
          <div className="adm-bars-list">
            {branchSales.map((b) => (
              <div key={b.branch} className="adm-bar-row">
                <div className="adm-bar-label">
                  <span>Chi nhánh {b.branch}</span>
                  <strong>{formatVND(b.rev)}</strong>
                </div>
                <div className="adm-bar-track">
                  <div
                    className="adm-bar-fill"
                    style={{
                      width: `${Math.max(8, (b.rev / maxBranchRev) * 100)}%`,
                      background: 'linear-gradient(90deg, #0C2F6C 0%, #B60000 100%)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom 2-Column: Recent Orders + Audit Activity */}
      <div className="adm-2col-grid">
        <div className="adm-panel">
          <div className="adm-panel-head">
            <h3>
              <ShoppingBag size={16} color="#B60000" /> Đơn hàng mới nhất
            </h3>
            <button type="button" className="adm-link-btn" onClick={() => onNavigateTab('orders')}>
              Xem tất cả <ArrowRight size={13} />
            </button>
          </div>
          <div className="adm-table-scroll">
            <table className="adm-table adm-table-compact">
              <thead>
                <tr>
                  <th>Mã đơn</th>
                  <th>Khách hàng</th>
                  <th>Tổng tiền</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {state.orders.slice(0, 5).map((ord) => (
                  <tr key={ord.id}>
                    <td>
                      <strong>{ord.code}</strong>
                      <div className="adm-sub-cell">{ord.createdAt}</div>
                    </td>
                    <td>
                      <div className="adm-cell-ellipsis">{ord.customerName}</div>
                      <div className="adm-sub-cell">{ord.customerPhone}</div>
                    </td>
                    <td style={{ fontWeight: 800, color: '#B60000', whiteSpace: 'nowrap' }}>
                      {formatVND(ord.totalAmount)}
                    </td>
                    <td>
                      <span
                        className="adm-badge"
                        style={{
                          background: `${ORDER_STATUS_META[ord.status].color}18`,
                          color: ORDER_STATUS_META[ord.status].color,
                        }}
                      >
                        {ORDER_STATUS_META[ord.status].label}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="adm-panel">
          <div className="adm-panel-head">
            <h3>
              <Activity size={16} color="#0C2F6C" /> Nhật ký hoạt động Quản trị &amp; CRM
            </h3>
            <button type="button" className="adm-link-btn" onClick={() => onNavigateTab('users')}>
              <Users size={13} /> Quản lý User
            </button>
          </div>
          <div className="adm-audit-list">
            {state.auditLogs.slice(0, 6).map((log) => (
              <div key={log.id} className="adm-audit-item">
                <div className="adm-audit-dot" />
                <div className="adm-audit-content">
                  <div className="adm-audit-top">
                    <strong>{log.actorName}</strong>
                    <span className="adm-audit-mod">{log.module}</span>
                    <span className="adm-audit-time">{log.timestamp}</span>
                  </div>
                  <p>{log.action}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
