import { Product } from '../types';
import { PRODUCTS as BASE_PRODUCTS } from './products';
import {
  AdminState,
  AdminUser,
  AuditLogEntry,
  CrmCustomer,
  CrmLead,
  OrderRecord,
  PermissionKey,
  RoleDefinition,
  RoleId,
} from '../types/admin';

const STORAGE_KEY = 'thh_admin_crm_state_v1';
const SESSION_KEY = 'thh_admin_session_v1';

// Lightweight deterministic hash for demo credential verification (non-plaintext in localStorage)
export function hashCredential(raw: string): string {
  let h = 2166136261;
  for (let i = 0; i < raw.length; i += 1) {
    h ^= raw.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `thh_${(h >>> 0).toString(16)}`;
}

export const ALL_PERMISSIONS: { key: PermissionKey; group: string; label: string }[] = [
  { key: 'dashboard:view', group: 'Tổng quan', label: 'Xem Dashboard & Báo cáo' },
  { key: 'products:view', group: 'Sản phẩm', label: 'Xem danh sách sản phẩm' },
  { key: 'products:create', group: 'Sản phẩm', label: 'Thêm sản phẩm mới' },
  { key: 'products:edit', group: 'Sản phẩm', label: 'Sửa giá, tồn kho & thông số' },
  { key: 'products:delete', group: 'Sản phẩm', label: 'Xóa sản phẩm' },
  { key: 'orders:view', group: 'Đơn hàng', label: 'Xem đơn hàng & hóa đơn' },
  { key: 'orders:edit', group: 'Đơn hàng', label: 'Xác nhận & cập nhật đơn hàng' },
  { key: 'orders:delete', group: 'Đơn hàng', label: 'Xóa đơn hàng' },
  { key: 'crm:view', group: 'CRM B2B', label: 'Xem Khách hàng & Cơ hội' },
  { key: 'crm:create', group: 'CRM B2B', label: 'Tạo Lead & Khách hàng mới' },
  { key: 'crm:edit', group: 'CRM B2B', label: 'Cập nhật Pipeline & Chuyển đơn' },
  { key: 'crm:delete', group: 'CRM B2B', label: 'Xóa Lead / Khách hàng' },
  { key: 'users:view', group: 'Người dùng & RBAC', label: 'Xem danh sách tài khoản' },
  { key: 'users:manage', group: 'Người dùng & RBAC', label: 'Thêm, sửa, khóa & xóa User' },
  { key: 'roles:manage', group: 'Người dùng & RBAC', label: 'Chỉnh sửa Ma trận Phân quyền' },
];

export const DEFAULT_ROLE_DEFINITIONS: RoleDefinition[] = [
  {
    id: 'super_admin',
    name: 'Super Admin',
    badgeColor: '#B60000',
    description: 'Toàn quyền quản trị hệ thống, sản phẩm, đơn hàng, CRM và phân quyền người dùng.',
    permissions: ALL_PERMISSIONS.map((p) => p.key),
  },
  {
    id: 'manager',
    name: 'Quản lý Kinh doanh',
    badgeColor: '#1D4ED8',
    description: 'Quản lý sản phẩm, đơn hàng, toàn bộ CRM B2B và theo dõi nhân sự (không sửa phân quyền).',
    permissions: [
      'dashboard:view',
      'products:view',
      'products:create',
      'products:edit',
      'orders:view',
      'orders:edit',
      'crm:view',
      'crm:create',
      'crm:edit',
      'users:view',
    ],
  },
  {
    id: 'sales_crm',
    name: 'Kinh doanh CRM',
    badgeColor: '#047857',
    description: 'Chăm sóc khách hàng, quản lý Pipeline báo giá B2B, tạo & cập nhật đơn hàng.',
    permissions: [
      'dashboard:view',
      'products:view',
      'orders:view',
      'orders:edit',
      'crm:view',
      'crm:create',
      'crm:edit',
    ],
  },
  {
    id: 'warehouse',
    name: 'Kho & Kỹ thuật',
    badgeColor: '#B45309',
    description: 'Cập nhật tồn kho sản phẩm và xử lý trạng thái giao hàng / lắp đặt đơn hàng.',
    permissions: ['dashboard:view', 'products:view', 'products:edit', 'orders:view', 'orders:edit'],
  },
];

export const DEFAULT_ROLE_PERMISSIONS: Record<RoleId, PermissionKey[]> = {
  super_admin: DEFAULT_ROLE_DEFINITIONS[0].permissions,
  manager: DEFAULT_ROLE_DEFINITIONS[1].permissions,
  sales_crm: DEFAULT_ROLE_DEFINITIONS[2].permissions,
  warehouse: DEFAULT_ROLE_DEFINITIONS[3].permissions,
};

const SEED_USERS: AdminUser[] = [
  {
    id: 'usr-admin-1',
    name: 'Nguyễn Quang Lợi (GĐ Hệ thống)',
    email: 'admin@tanhongha.vn',
    phone: '0913 383 837',
    branch: 'Hà Nội',
    role: 'super_admin',
    status: 'active',
    passwordHash: hashCredential('Admin@2026'),
    lastLogin: '15/12/2026 09:40',
    createdAt: '01/01/2025',
  },
  {
    id: 'usr-mgr-1',
    name: 'Trần Minh Đức',
    email: 'manager@tanhongha.vn',
    phone: '0912 668 890',
    branch: 'Hà Nội',
    role: 'manager',
    status: 'active',
    passwordHash: hashCredential('Manager@2026'),
    lastLogin: '15/12/2026 08:55',
    createdAt: '12/03/2025',
  },
  {
    id: 'usr-sales-1',
    name: 'Lê Thu Hương',
    email: 'sales@tanhongha.vn',
    phone: '0988 456 789',
    branch: 'TP.HCM',
    role: 'sales_crm',
    status: 'active',
    passwordHash: hashCredential('Sales@2026'),
    lastLogin: '15/12/2026 09:15',
    createdAt: '20/05/2025',
  },
  {
    id: 'usr-wh-1',
    name: 'Phạm Hoàng Nam',
    email: 'kho@tanhongha.vn',
    phone: '0904 321 654',
    branch: 'Đà Nẵng',
    role: 'warehouse',
    status: 'active',
    passwordHash: hashCredential('Kho@2026'),
    lastLogin: '14/12/2026 17:30',
    createdAt: '10/08/2025',
  },
  {
    id: 'usr-sales-2',
    name: 'Đỗ Hải Yến',
    email: 'yen.dh@tanhongha.vn',
    phone: '0976 112 233',
    branch: 'Hà Nội',
    role: 'sales_crm',
    status: 'locked',
    passwordHash: hashCredential('Sales@2026'),
    lastLogin: '02/12/2026 11:20',
    createdAt: '05/09/2025',
  },
];

const SEED_ORDERS: OrderRecord[] = [
  {
    id: 'ord-1001',
    code: 'THH-261215-01',
    customerName: 'Ngân hàng TMCP Ngoại thương VN - CN Hoàn Kiếm',
    customerPhone: '024 3826 8888',
    customerAddress: '198 Trần Quang Khải, Hoàn Kiếm, Hà Nội',
    branch: 'Hà Nội',
    payMethod: 'bank',
    needVat: true,
    items: [
      {
        productId: 'thh-hp-e731dn',
        sku: 'THH-HPE731',
        name: 'Máy Photocopy HP LaserJet Managed MFP E731dn (A3/A4 · 30 trang/phút)',
        price: 58900000,
        quantity: 2,
      },
      {
        productId: 'thh-sol-hp-advance',
        sku: 'THH-SOL-HPADV',
        name: 'Phần mềm HP Advance — Giải pháp Quản lý In ấn & Bảo mật Pull Print',
        price: 18500000,
        quantity: 1,
      },
    ],
    totalAmount: 136300000,
    status: 'confirmed',
    paymentStatus: 'deposited',
    assignedTo: 'Trần Minh Đức',
    note: 'Xuất đủ CO/CQ, lắp đặt thứ 5 tuần này, cài đặt quẹt thẻ nhân viên.',
    source: 'CRM B2B',
    createdAt: '15/12/2026 08:30',
  },
  {
    id: 'ord-1002',
    code: 'THH-261214-08',
    customerName: 'Công ty TNHH Giải pháp Phần mềm FPT Hà Nội',
    customerPhone: '0915 778 990',
    customerAddress: '17 Duy Tân, Cầu Giấy, Hà Nội',
    branch: 'Hà Nội',
    payMethod: 'bank',
    needVat: true,
    items: [
      {
        productId: 'thh-dell-7450',
        sku: 'THH-DL7450',
        name: 'Laptop Dell Latitude 7450 (Core Ultra 7 | 32GB | 512GB)',
        price: 39990000,
        quantity: 3,
      },
      {
        productId: 'thh-hp-w23120cc',
        sku: 'THH-HPW23120',
        name: 'Máy hủy tài liệu HP W23120CC (Hủy vụn 12 tờ · Thùng 23L)',
        price: 4950000,
        quantity: 2,
      },
    ],
    totalAmount: 129870000,
    status: 'shipping',
    paymentStatus: 'paid',
    assignedTo: 'Lê Thu Hương',
    note: 'Đã thanh toán chuyển khoản Vietcombank, kỹ sư đang giao & bàn giao.',
    source: 'Website',
    createdAt: '14/12/2026 15:10',
  },
  {
    id: 'ord-1003',
    code: 'THH-261214-03',
    customerName: 'Bệnh viện Đa khoa Quốc tế Đà Nẵng',
    customerPhone: '0236 382 1199',
    customerAddress: '89 Nguyễn Văn Linh, Hải Châu, Đà Nẵng',
    branch: 'Đà Nẵng',
    payMethod: 'bank',
    needVat: true,
    items: [
      {
        productId: 'thh-ricoh-im3500',
        sku: 'THH-RIC-IM3500',
        name: 'Máy Photocopy Ricoh IM 3500 (A3/A4 · 35 trang/phút)',
        price: 54500000,
        quantity: 1,
      },
    ],
    totalAmount: 54500000,
    status: 'completed',
    paymentStatus: 'paid',
    assignedTo: 'Phạm Hoàng Nam',
    note: 'Đã nghiệm thu và kích hoạt gói bảo trì toàn phần 24 tháng.',
    source: 'Hotline',
    createdAt: '14/12/2026 10:05',
  },
  {
    id: 'ord-1004',
    code: 'THH-261215-04',
    customerName: 'Anh Nguyễn Văn Hùng (Văn phòng Luật An Phát Minh)',
    customerPhone: '0903 445 678',
    customerAddress: '198 Điện Biên Phủ, Quận 3, TP.HCM',
    branch: 'TP.HCM',
    payMethod: 'cod',
    needVat: true,
    items: [
      {
        productId: 'thh-hp-108w',
        sku: 'THH-HP108W',
        name: 'Máy in Laser đen trắng HP Laser 108w (WiFi)',
        price: 3290000,
        quantity: 2,
      },
    ],
    totalAmount: 6580000,
    status: 'new',
    paymentStatus: 'unpaid',
    assignedTo: 'Lê Thu Hương',
    note: 'Khách yêu cầu giao hỏa tốc trong sáng nay & cài đặt in WiFi.',
    source: 'Website',
    createdAt: '15/12/2026 09:22',
  },
];

const SEED_LEADS: CrmLead[] = [
  {
    id: 'lead-01',
    code: 'CRM-2612-01',
    companyOrName: 'Tập đoàn Xây dựng Hòa Bình (B2B)',
    contactName: 'Chị Nguyễn Mai Anh - TP Hành chính',
    phone: '0918 223 445',
    email: 'maianh@hbc-corp.vn',
    productInterest: 'Thuê 05 Máy Photocopy HP E826dn + Phần mềm PaperCut MF',
    estimatedValue: 320000000,
    stage: 'negotiating',
    source: 'Website Báo giá',
    assignedTo: 'Trần Minh Đức',
    note: 'Đã demo PaperCut MF ngày 13/12, khách rất ưng tính năng Find-Me Print. Chờ duyệt HĐ.',
    createdAt: '12/12/2026',
    updatedAt: '15/12/2026 09:00',
  },
  {
    id: 'lead-02',
    code: 'CRM-2612-02',
    companyOrName: 'Ngân hàng MB Bank - Hội sở miền Bắc',
    contactName: 'Anh Trần Quốc Tuấn - Phòng Mua sắm',
    phone: '0909 887 766',
    email: 'tuantq@mbbank-demo.vn',
    productInterest: '20 Máy In Sổ Olivetti PR2 Plus + 10 Bộ lưu điện Santak Online',
    estimatedValue: 265000000,
    stage: 'quoted',
    source: 'Hotline 0913 383 837',
    assignedTo: 'Lê Thu Hương',
    note: 'Đã gửi báo giá chính thức có dấu đỏ & chứng nhận đại lý ủy quyền Olivetti.',
    createdAt: '13/12/2026',
    updatedAt: '14/12/2026 16:40',
  },
  {
    id: 'lead-03',
    code: 'CRM-2612-03',
    companyOrName: 'Trường Đại học Quốc tế RMIT Cơ sở HN',
    contactName: 'Mr. David Nguyen - IT Manager',
    phone: '0936 554 321',
    email: 'it.procurement@edu-vn.org',
    productInterest: 'Giải pháp HP Advance cho 12 máy HP Managed MFP + 03 Konica Minolta bizhub 300i',
    estimatedValue: 410000000,
    stage: 'consulting',
    source: 'Zalo B2B',
    assignedTo: 'Trần Minh Đức',
    note: 'Lên lịch khảo sát hạ tầng mạng LAN & thẻ sinh viên sáng thứ 6.',
    createdAt: '14/12/2026',
    updatedAt: '15/12/2026 08:20',
  },
  {
    id: 'lead-04',
    code: 'CRM-2612-04',
    companyOrName: 'Công ty TNHH Sản xuất Linh kiện Canon Thăng Long',
    contactName: 'Anh Phạm Văn Thắng',
    phone: '0977 123 998',
    email: 'thang.pv@thanglong-mfg.vn',
    productInterest: '02 Máy Photocopy Toshiba e-STUDIO 3025AC Màu A3 & Máy hủy HP',
    estimatedValue: 148000000,
    stage: 'new',
    source: 'Website Báo giá',
    assignedTo: 'Lê Thu Hương',
    note: 'Cần báo giá gấp trong hôm nay kèm phương án thuê 36 tháng.',
    createdAt: '15/12/2026',
    updatedAt: '15/12/2026 09:35',
  },
  {
    id: 'lead-05',
    code: 'CRM-2612-05',
    companyOrName: 'Đại sứ quán Nhật Bản - Bộ phận Hành chính',
    contactName: 'Chị Hoàng Lan Phương',
    phone: '024 3846 3000',
    email: 'admin@embassy-demo.org',
    productInterest: 'Gia hạn hợp đồng thuê 04 máy Fujifilm Apeos 5570 + Bảo trì toàn phần',
    estimatedValue: 192000000,
    stage: 'won',
    source: 'Giới thiệu',
    assignedTo: 'Nguyễn Quang Lợi (GĐ Hệ thống)',
    note: 'Đã ký phụ lục gia hạn 24 tháng thành công.',
    createdAt: '10/12/2026',
    updatedAt: '14/12/2026 11:15',
  },
];

const SEED_CUSTOMERS: CrmCustomer[] = [
  {
    id: 'cus-01',
    name: 'Phòng Hành chính Quản trị',
    company: 'Ngân hàng TMCP Ngoại thương VN - CN Hoàn Kiếm',
    taxCode: '0100112437-001',
    phone: '024 3826 8888',
    email: 'hcqt.hk@vietcombank-demo.vn',
    address: '198 Trần Quang Khải, Hoàn Kiếm, Hà Nội',
    tier: 'VIP Doanh nghiệp',
    totalSpent: 645000000,
    orderCount: 9,
    owner: 'Trần Minh Đức',
    note: 'Khách hàng truyền thống 8 năm, sử dụng hệ thống máy HP MFP & Olivetti PR2 Plus.',
    createdAt: '15/02/2022',
  },
  {
    id: 'cus-02',
    name: 'Nguyễn Minh Quân',
    company: 'Công ty TNHH Giải pháp Phần mềm FPT Hà Nội',
    taxCode: '0101248141',
    phone: '0915 778 990',
    email: 'quan.nm@fsoft-demo.vn',
    address: '17 Duy Tân, Cầu Giấy, Hà Nội',
    tier: 'Dự án',
    totalSpent: 382000000,
    orderCount: 5,
    owner: 'Lê Thu Hương',
    note: 'Thường đặt mua lô Laptop Dell Latitude / HP EliteBook & Máy hủy tài liệu.',
    createdAt: '20/07/2023',
  },
  {
    id: 'cus-03',
    name: 'BS. Lê Văn Thịnh',
    company: 'Bệnh viện Đa khoa Quốc tế Đà Nẵng',
    taxCode: '0401998822',
    phone: '0236 382 1199',
    email: 'vattu@bvqt-dn.vn',
    address: '89 Nguyễn Văn Linh, Hải Châu, Đà Nẵng',
    tier: 'VIP Doanh nghiệp',
    totalSpent: 215000000,
    orderCount: 4,
    owner: 'Phạm Hoàng Nam',
    note: 'Đang dùng Ricoh IM 3500 và dịch vụ bảo trì toàn phần chi nhánh Đà Nẵng.',
    createdAt: '10/01/2024',
  },
  {
    id: 'cus-04',
    name: 'Nguyễn Văn Hùng',
    company: 'Văn phòng Luật An Phát Minh',
    taxCode: '0316543210',
    phone: '0903 445 678',
    email: 'hung.nv@luatapm.vn',
    address: '198 Điện Biên Phủ, Quận 3, TP.HCM',
    tier: 'Khách lẻ',
    totalSpent: 28500000,
    orderCount: 2,
    owner: 'Lê Thu Hương',
    note: 'Quan tâm nâng cấp máy scan 2 mặt & máy in laser WiFi.',
    createdAt: '05/11/2026',
  },
];

const SEED_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'log-1',
    actorName: 'Nguyễn Quang Lợi (GĐ Hệ thống)',
    actorRole: 'super_admin',
    module: 'Sản phẩm',
    action: 'Cập nhật 8 hãng Máy Photocopy & Giải pháp HP Advance / PaperCut',
    timestamp: '15/12/2026 09:42',
  },
  {
    id: 'log-2',
    actorName: 'Trần Minh Đức',
    actorRole: 'manager',
    module: 'CRM',
    action: 'Chuyển cơ hội CRM-2612-01 (Tập đoàn Hòa Bình) sang giai đoạn Đàm phán',
    timestamp: '15/12/2026 09:00',
  },
  {
    id: 'log-3',
    actorName: 'Lê Thu Hương',
    actorRole: 'sales_crm',
    module: 'Đơn hàng',
    action: 'Xác nhận thanh toán chuyển khoản đơn hàng THH-261214-08',
    timestamp: '14/12/2026 16:15',
  },
];

export function createInitialAdminState(): AdminState {
  return {
    productOverrides: { added: [], updated: {}, deletedIds: [] },
    orders: SEED_ORDERS,
    leads: SEED_LEADS,
    customers: SEED_CUSTOMERS,
    users: SEED_USERS,
    rolePermissions: { ...DEFAULT_ROLE_PERMISSIONS },
    auditLogs: SEED_AUDIT_LOGS,
  };
}

export function loadAdminState(): AdminState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialAdminState();
    const parsed = JSON.parse(raw) as Partial<AdminState>;
    const base = createInitialAdminState();
    return {
      productOverrides: parsed.productOverrides || base.productOverrides,
      orders: Array.isArray(parsed.orders) ? parsed.orders : base.orders,
      leads: Array.isArray(parsed.leads) ? parsed.leads : base.leads,
      customers: Array.isArray(parsed.customers) ? parsed.customers : base.customers,
      users: Array.isArray(parsed.users) && parsed.users.length > 0 ? parsed.users : base.users,
      rolePermissions: parsed.rolePermissions || base.rolePermissions,
      auditLogs: Array.isArray(parsed.auditLogs) ? parsed.auditLogs : base.auditLogs,
    };
  } catch {
    return createInitialAdminState();
  }
}

export function saveAdminState(state: AdminState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function loadAdminSessionUserId(): string | null {
  try {
    return window.localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

export function saveAdminSessionUserId(userId: string | null): void {
  try {
    if (userId) window.localStorage.setItem(SESSION_KEY, userId);
    else window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore
  }
}

export function applyProductOverrides(state: AdminState): Product[] {
  const { added, updated, deletedIds } = state.productOverrides;
  const deletedSet = new Set(deletedIds);
  const mergedBase = BASE_PRODUCTS.filter((p) => !deletedSet.has(p.id)).map((p) =>
    updated[p.id] ? { ...p, ...updated[p.id] } : p,
  );
  const mergedAdded = added
    .filter((p) => !deletedSet.has(p.id))
    .map((p) => (updated[p.id] ? { ...p, ...updated[p.id] } : p));
  return [...mergedAdded, ...mergedBase];
}

export function formatNowVN(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function hasRolePermission(
  state: AdminState,
  role: RoleId,
  perm: PermissionKey,
): boolean {
  if (role === 'super_admin') return true;
  const perms = state.rolePermissions[role] || [];
  return perms.includes(perm);
}

export function exportRowsToCsv(filename: string, headers: string[], rows: (string | number)[][]): void {
  const escapeCell = (val: string | number) => {
    const s = String(val ?? '');
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  const csvContent =
    '\uFEFF' + [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
