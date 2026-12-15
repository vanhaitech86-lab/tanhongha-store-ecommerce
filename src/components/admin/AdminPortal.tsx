import React, { useMemo, useState } from 'react';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Briefcase,
  ShieldCheck,
  LogOut,
  ArrowLeft,
  Menu,
  X,
  Lock,
  UserCheck,
} from 'lucide-react';
import { COMPANY } from '../../data/company';
import { Product } from '../../types';
import {
  AdminState,
  AdminUser,
  CrmCustomer,
  CrmLead,
  OrderRecord,
  PermissionKey,
  RoleId,
} from '../../types/admin';
import {
  DEFAULT_ROLE_DEFINITIONS,
  DEFAULT_ROLE_PERMISSIONS,
  formatNowVN,
  hasRolePermission,
  hashCredential,
  loadAdminSessionUserId,
  saveAdminSessionUserId,
} from '../../data/adminStore';
import { AdminDashboardTab } from './AdminDashboardTab';
import { AdminProductsTab } from './AdminProductsTab';
import { AdminOrdersTab } from './AdminOrdersTab';
import { AdminCrmTab } from './AdminCrmTab';
import { AdminUsersTab } from './AdminUsersTab';

type AdminTabId = 'dashboard' | 'products' | 'orders' | 'crm' | 'users';

interface AdminPortalProps {
  state: AdminState;
  liveProducts: Product[];
  onUpdateState: (updater: (prev: AdminState) => AdminState) => void;
  onExitToStorefront: () => void;
  onNotify: (msg: string) => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  state,
  liveProducts,
  onUpdateState,
  onExitToStorefront,
  onNotify,
}) => {
  const [sessionUserId, setSessionUserId] = useState<string | null>(() => loadAdminSessionUserId());
  const [activeTab, setActiveTab] = useState<AdminTabId>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Login form state
  const [emailInput, setEmailInput] = useState('admin@tanhongha.vn');
  const [passwordInput, setPasswordInput] = useState('Admin@2026');
  const [loginError, setLoginError] = useState<string | null>(null);

  const currentUser: AdminUser | null = useMemo(() => {
    if (!sessionUserId) return null;
    const found = state.users.find((u) => u.id === sessionUserId);
    if (!found || found.status === 'locked') return null;
    return found;
  }, [sessionUserId, state.users]);

  const can = (perm: PermissionKey) =>
    currentUser ? hasRolePermission(state, currentUser.role, perm) : false;

  const pushLog = (
    prev: AdminState,
    module: 'Hệ thống' | 'Sản phẩm' | 'Đơn hàng' | 'CRM' | 'Phân quyền',
    action: string,
    actor?: AdminUser,
  ): AdminState['auditLogs'] => {
    const who = actor || currentUser;
    return [
      {
        id: `log-${Date.now()}`,
        actorName: who?.name || 'Hệ thống',
        actorRole: who?.role || 'super_admin',
        module,
        action,
        timestamp: formatNowVN(),
      },
      ...prev.auditLogs,
    ].slice(0, 60);
  };

  const completeLogin = (user: AdminUser) => {
    saveAdminSessionUserId(user.id);
    setSessionUserId(user.id);
    setLoginError(null);
    onUpdateState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === user.id ? { ...u, lastLogin: formatNowVN() } : u)),
      auditLogs: pushLog(prev, 'Hệ thống', `Đăng nhập cổng Quản trị & CRM (${user.email})`, user),
    }));
    onNotify(`Chào mừng ${user.name} đăng nhập Quản trị & CRM!`);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const email = emailInput.trim().toLowerCase();
    const matched = state.users.find((u) => u.email.toLowerCase() === email);
    if (!matched) {
      setLoginError('Không tìm thấy tài khoản với email này.');
      return;
    }
    if (matched.status === 'locked') {
      setLoginError('Tài khoản này đang bị tạm khóa. Vui lòng liên hệ Super Admin.');
      return;
    }
    if (matched.passwordHash !== hashCredential(passwordInput)) {
      setLoginError('Mật khẩu chưa chính xác. Bạn có thể chọn nhanh 1 vai trò demo bên dưới.');
      return;
    }
    completeLogin(matched);
  };

  const handleLogout = () => {
    saveAdminSessionUserId(null);
    setSessionUserId(null);
    setActiveTab('dashboard');
    onNotify('Đã đăng xuất khỏi trang Quản trị.');
  };

  // ==================== LOGIN GATE ====================
  if (!currentUser) {
    const quickAccounts = state.users.filter((u) => u.status === 'active').slice(0, 4);
    return (
      <div className="adm-login-screen">
        <div className="adm-login-card">
          <div className="adm-login-brand">
            <img src={COMPANY.logo} alt="Tân Hồng Hà Group" />
            <div>
              <strong>{COMPANY.groupName}</strong>
              <span>CỔNG QUẢN TRỊ WEBSITE &amp; ENTERPRISE CRM</span>
            </div>
          </div>

          <form className="adm-login-form" onSubmit={handleLoginSubmit}>
            <h2>Đăng nhập Quản trị (RBAC)</h2>
            <p>Quản lý Sản phẩm · Đơn hàng · CRM B2B · Phân quyền User theo vai trò.</p>

            {loginError && <div className="adm-login-error">{loginError}</div>}

            <label className="adm-field">
              <span>Email nhân viên</span>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="admin@tanhongha.vn"
              />
            </label>

            <label className="adm-field">
              <span>Mật khẩu</span>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
              />
            </label>

            <button type="submit" className="adm-btn-primary adm-login-submit">
              <Lock size={15} /> Đăng nhập Quản trị &amp; CRM
            </button>
          </form>

          <div className="adm-demo-roles">
            <div className="adm-demo-title">Hoặc đăng nhập nhanh để kiểm thử phân quyền từng vai trò:</div>
            <div className="adm-demo-grid">
              {quickAccounts.map((acc) => {
                const rDef = DEFAULT_ROLE_DEFINITIONS.find((r) => r.id === acc.role);
                return (
                  <button
                    key={acc.id}
                    type="button"
                    className="adm-demo-role-btn"
                    onClick={() => completeLogin(acc)}
                  >
                    <UserCheck size={14} color={rDef?.badgeColor || '#B60000'} />
                    <div>
                      <strong>{rDef?.name}</strong>
                      <span>{acc.email}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button type="button" className="adm-back-store-link" onClick={onExitToStorefront}>
            <ArrowLeft size={14} /> Quay lại Website Bán hàng Tân Hồng Hà
          </button>
        </div>
      </div>
    );
  }

  // ==================== AUTHENTICATED PORTAL ====================
  const roleDef =
    DEFAULT_ROLE_DEFINITIONS.find((r) => r.id === currentUser.role) || DEFAULT_ROLE_DEFINITIONS[0];
  const staffNames = state.users.filter((u) => u.status === 'active').map((u) => u.name);

  const allNavItems: {
    id: AdminTabId;
    label: string;
    icon: React.ReactNode;
    perm: PermissionKey;
    badge?: number;
  }[] = [
    {
      id: 'dashboard',
      label: 'Tổng quan & Báo cáo',
      icon: <LayoutDashboard size={17} />,
      perm: 'dashboard:view',
    },
    {
      id: 'products',
      label: 'Quản lý Sản phẩm',
      icon: <Package size={17} />,
      perm: 'products:view',
      badge: liveProducts.length,
    },
    {
      id: 'orders',
      label: 'Quản lý Đơn hàng',
      icon: <ShoppingBag size={17} />,
      perm: 'orders:view',
      badge: state.orders.filter((o) => o.status === 'new').length || undefined,
    },
    {
      id: 'crm',
      label: 'CRM Khách hàng & B2B',
      icon: <Briefcase size={17} />,
      perm: 'crm:view',
      badge: state.leads.filter((l) => l.stage === 'new').length || undefined,
    },
    {
      id: 'users',
      label: 'User & Phân quyền',
      icon: <ShieldCheck size={17} />,
      perm: 'users:view',
      badge: state.users.length,
    },
  ];
  const navItems = allNavItems.filter((item) => can(item.perm));

  const effectiveTab: AdminTabId = navItems.some((n) => n.id === activeTab)
    ? activeTab
    : navItems[0]?.id || 'dashboard';

  return (
    <div className="adm-shell">
      {/* Left Sidebar */}
      <aside className={`adm-sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="adm-sidebar-brand">
          <img src={COMPANY.logo} alt="Tân Hồng Hà" />
          <div>
            <strong>TÂN HỒNG HÀ</strong>
            <span>ADMIN &amp; CRM PORTAL</span>
          </div>
          <button
            type="button"
            className="adm-mobile-close"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="adm-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`adm-nav-item ${effectiveTab === item.id ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge !== undefined && <em className="adm-nav-badge">{item.badge}</em>}
            </button>
          ))}
        </nav>

        <div className="adm-sidebar-footer">
          <button type="button" className="adm-side-action" onClick={onExitToStorefront}>
            <ArrowLeft size={15} /> Xem Website bán hàng
          </button>
          <button type="button" className="adm-side-action logout" onClick={handleLogout}>
            <LogOut size={15} /> Đăng xuất / Đổi vai trò
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="adm-main">
        <header className="adm-topbar">
          <div className="adm-topbar-left">
            <button
              type="button"
              className="adm-mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={18} />
            </button>
            <div>
              <h1>{navItems.find((n) => n.id === effectiveTab)?.label || 'Quản trị hệ thống'}</h1>
              <span className="adm-topbar-sub">
                Đồng bộ trực tiếp với Website · Chi nhánh {currentUser.branch}
              </span>
            </div>
          </div>

          <div className="adm-topbar-user">
            <span
              className="adm-badge"
              style={{ background: `${roleDef.badgeColor}18`, color: roleDef.badgeColor }}
            >
              {roleDef.name}
            </span>
            <div className="adm-user-meta">
              <strong>{currentUser.name}</strong>
              <span>{currentUser.email}</span>
            </div>
          </div>
        </header>

        <div className="adm-content">
          {effectiveTab === 'dashboard' && (
            <AdminDashboardTab
              state={state}
              liveProducts={liveProducts}
              onNavigateTab={(t) => {
                if (navItems.some((n) => n.id === t)) setActiveTab(t);
                else onNotify('Vai trò hiện tại không có quyền truy cập phân hệ này.');
              }}
            />
          )}

          {effectiveTab === 'products' && (
            <AdminProductsTab
              products={liveProducts}
              canCreate={can('products:create')}
              canEdit={can('products:edit')}
              canDelete={can('products:delete')}
              onSaveProduct={(product, isNew) => {
                onUpdateState((prev) => ({
                  ...prev,
                  productOverrides: isNew
                    ? {
                        ...prev.productOverrides,
                        added: [product, ...prev.productOverrides.added],
                      }
                    : {
                        ...prev.productOverrides,
                        updated: { ...prev.productOverrides.updated, [product.id]: product },
                      },
                  auditLogs: pushLog(
                    prev,
                    'Sản phẩm',
                    `${isNew ? 'Thêm mới' : 'Cập nhật'} sản phẩm "${product.name}" (${product.sku})`,
                  ),
                }));
                onNotify(
                  isNew
                    ? `Đã đăng sản phẩm "${product.name}" lên Website!`
                    : `Đã cập nhật sản phẩm "${product.name}"!`,
                );
              }}
              onDeleteProduct={(productId, productName) => {
                onUpdateState((prev) => ({
                  ...prev,
                  productOverrides: {
                    ...prev.productOverrides,
                    deletedIds: [...prev.productOverrides.deletedIds, productId],
                  },
                  auditLogs: pushLog(prev, 'Sản phẩm', `Xóa sản phẩm "${productName}" khỏi Website`),
                }));
                onNotify(`Đã xóa sản phẩm "${productName}".`);
              }}
              onQuickToggleStock={(p) => {
                const nextStock = p.stock === 'Còn hàng' ? 'Đặt hàng' : 'Còn hàng';
                onUpdateState((prev) => ({
                  ...prev,
                  productOverrides: {
                    ...prev.productOverrides,
                    updated: {
                      ...prev.productOverrides.updated,
                      [p.id]: { ...(prev.productOverrides.updated[p.id] || {}), stock: nextStock },
                    },
                  },
                  auditLogs: pushLog(
                    prev,
                    'Sản phẩm',
                    `Đổi trạng thái kho "${p.sku}" thành "${nextStock}"`,
                  ),
                }));
                onNotify(`Đã chuyển "${p.sku}" sang ${nextStock}.`);
              }}
              onResetCatalog={() => {
                onUpdateState((prev) => ({
                  ...prev,
                  productOverrides: { added: [], updated: {}, deletedIds: [] },
                  auditLogs: pushLog(prev, 'Sản phẩm', 'Khôi phục toàn bộ danh mục sản phẩm gốc'),
                }));
                onNotify('Đã khôi phục danh mục sản phẩm gốc Tân Hồng Hà.');
              }}
            />
          )}

          {effectiveTab === 'orders' && (
            <AdminOrdersTab
              orders={state.orders}
              products={liveProducts}
              staffNames={staffNames}
              currentUserName={currentUser.name}
              canEdit={can('orders:edit')}
              canDelete={can('orders:delete')}
              onUpdateOrder={(orderId, patch, logAction) => {
                onUpdateState((prev) => ({
                  ...prev,
                  orders: prev.orders.map((o) => (o.id === orderId ? { ...o, ...patch } : o)),
                  auditLogs: pushLog(prev, 'Đơn hàng', logAction),
                }));
                onNotify(logAction);
              }}
              onCreateOrder={(order: OrderRecord) => {
                onUpdateState((prev) => ({
                  ...prev,
                  orders: [order, ...prev.orders],
                  auditLogs: pushLog(
                    prev,
                    'Đơn hàng',
                    `Tạo đơn hàng B2B mới ${order.code} cho "${order.customerName}"`,
                  ),
                }));
                onNotify(`Đã tạo đơn hàng ${order.code}!`);
              }}
              onDeleteOrder={(orderId, code) => {
                onUpdateState((prev) => ({
                  ...prev,
                  orders: prev.orders.filter((o) => o.id !== orderId),
                  auditLogs: pushLog(prev, 'Đơn hàng', `Xóa đơn hàng ${code}`),
                }));
                onNotify(`Đã xóa đơn hàng ${code}.`);
              }}
            />
          )}

          {effectiveTab === 'crm' && (
            <AdminCrmTab
              leads={state.leads}
              customers={state.customers}
              staffNames={staffNames}
              currentUserName={currentUser.name}
              canCreate={can('crm:create')}
              canEdit={can('crm:edit')}
              canDelete={can('crm:delete')}
              onSaveLead={(lead: CrmLead, isNew: boolean) => {
                onUpdateState((prev) => ({
                  ...prev,
                  leads: isNew
                    ? [lead, ...prev.leads]
                    : prev.leads.map((l) => (l.id === lead.id ? lead : l)),
                  auditLogs: pushLog(
                    prev,
                    'CRM',
                    `${isNew ? 'Tạo mới' : 'Cập nhật'} cơ hội ${lead.code} (${lead.companyOrName})`,
                  ),
                }));
                onNotify(
                  isNew ? `Đã thêm cơ hội ${lead.code}!` : `Đã cập nhật cơ hội ${lead.code}.`,
                );
              }}
              onDeleteLead={(leadId, code) => {
                onUpdateState((prev) => ({
                  ...prev,
                  leads: prev.leads.filter((l) => l.id !== leadId),
                  auditLogs: pushLog(prev, 'CRM', `Xóa cơ hội ${code}`),
                }));
                onNotify(`Đã xóa cơ hội ${code}.`);
              }}
              onConvertLeadToOrder={(lead) => {
                const ordCode = `THH-CRM-${String(state.orders.length + 1).padStart(3, '0')}`;
                const newOrd: OrderRecord = {
                  id: `ord-${Date.now()}`,
                  code: ordCode,
                  customerName: lead.companyOrName,
                  customerPhone: lead.phone,
                  customerAddress: `Liên hệ: ${lead.contactName}`,
                  branch: currentUser.branch,
                  payMethod: 'bank',
                  needVat: true,
                  items: [
                    {
                      productId: `crm-${lead.id}`,
                      sku: lead.code,
                      name: lead.productInterest,
                      price: lead.estimatedValue,
                      quantity: 1,
                    },
                  ],
                  totalAmount: lead.estimatedValue,
                  status: 'confirmed',
                  paymentStatus: 'unpaid',
                  assignedTo: lead.assignedTo,
                  note: `Chuyển đổi tự động từ CRM ${lead.code}. ${lead.note}`,
                  source: 'CRM B2B',
                  createdAt: formatNowVN(),
                };
                onUpdateState((prev) => ({
                  ...prev,
                  leads: prev.leads.map((l) =>
                    l.id === lead.id ? { ...l, stage: 'won', updatedAt: formatNowVN() } : l,
                  ),
                  orders: [newOrd, ...prev.orders],
                  auditLogs: pushLog(
                    prev,
                    'CRM',
                    `Chốt & chuyển cơ hội ${lead.code} thành Đơn hàng ${ordCode}`,
                  ),
                }));
                onNotify(`Đã chuyển cơ hội ${lead.code} thành Đơn hàng ${ordCode}!`);
              }}
              onSaveCustomer={(customer: CrmCustomer, isNew: boolean) => {
                onUpdateState((prev) => ({
                  ...prev,
                  customers: isNew
                    ? [customer, ...prev.customers]
                    : prev.customers.map((c) => (c.id === customer.id ? customer : c)),
                  auditLogs: pushLog(
                    prev,
                    'CRM',
                    `${isNew ? 'Thêm' : 'Cập nhật'} khách hàng "${customer.company}"`,
                  ),
                }));
                onNotify(`Đã lưu hồ sơ khách hàng "${customer.company}".`);
              }}
              onDeleteCustomer={(customerId, name) => {
                onUpdateState((prev) => ({
                  ...prev,
                  customers: prev.customers.filter((c) => c.id !== customerId),
                  auditLogs: pushLog(prev, 'CRM', `Xóa hồ sơ khách hàng "${name}"`),
                }));
                onNotify(`Đã xóa khách hàng "${name}".`);
              }}
            />
          )}

          {effectiveTab === 'users' && (
            <AdminUsersTab
              users={state.users}
              currentUserId={currentUser.id}
              rolePermissions={state.rolePermissions}
              canManageUsers={can('users:manage')}
              canManageRoles={can('roles:manage')}
              onSaveUser={(user, isNew) => {
                onUpdateState((prev) => ({
                  ...prev,
                  users: isNew
                    ? [user, ...prev.users]
                    : prev.users.map((u) => (u.id === user.id ? user : u)),
                  auditLogs: pushLog(
                    prev,
                    'Phân quyền',
                    `${isNew ? 'Tạo tài khoản' : 'Cập nhật phân quyền'} "${user.name}" (${user.role})`,
                  ),
                }));
                onNotify(
                  isNew
                    ? `Đã tạo tài khoản "${user.email}"!`
                    : `Đã cập nhật phân quyền cho "${user.name}".`,
                );
              }}
              onToggleLockUser={(u) => {
                const nextStatus = u.status === 'active' ? 'locked' : 'active';
                onUpdateState((prev) => ({
                  ...prev,
                  users: prev.users.map((x) =>
                    x.id === u.id ? { ...x, status: nextStatus } : x,
                  ),
                  auditLogs: pushLog(
                    prev,
                    'Phân quyền',
                    `${nextStatus === 'locked' ? 'Khóa' : 'Mở khóa'} tài khoản "${u.email}"`,
                  ),
                }));
                onNotify(
                  nextStatus === 'locked'
                    ? `Đã tạm khóa tài khoản ${u.email}.`
                    : `Đã mở khóa tài khoản ${u.email}.`,
                );
              }}
              onDeleteUser={(u) => {
                onUpdateState((prev) => ({
                  ...prev,
                  users: prev.users.filter((x) => x.id !== u.id),
                  auditLogs: pushLog(prev, 'Phân quyền', `Xóa tài khoản "${u.email}"`),
                }));
                onNotify(`Đã xóa tài khoản ${u.email}.`);
              }}
              onToggleRolePermission={(role: RoleId, perm: PermissionKey) => {
                onUpdateState((prev) => {
                  const curr = prev.rolePermissions[role] || [];
                  const exists = curr.includes(perm);
                  const nextPerms = exists
                    ? curr.filter((p) => p !== perm)
                    : [...curr, perm];
                  return {
                    ...prev,
                    rolePermissions: { ...prev.rolePermissions, [role]: nextPerms },
                    auditLogs: pushLog(
                      prev,
                      'Phân quyền',
                      `${exists ? 'Thu hồi' : 'Cấp'} quyền "${perm}" cho vai trò ${role}`,
                    ),
                  };
                });
              }}
              onResetRolePermissions={() => {
                onUpdateState((prev) => ({
                  ...prev,
                  rolePermissions: { ...DEFAULT_ROLE_PERMISSIONS },
                  auditLogs: pushLog(prev, 'Phân quyền', 'Khôi phục Ma trận Phân quyền RBAC mặc định'),
                }));
                onNotify('Đã khôi phục phân quyền RBAC mặc định.');
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
