import { Product } from '../types';

export type RoleId = 'super_admin' | 'manager' | 'sales_crm' | 'warehouse';

export type PermissionKey =
  | 'dashboard:view'
  | 'products:view'
  | 'products:create'
  | 'products:edit'
  | 'products:delete'
  | 'orders:view'
  | 'orders:edit'
  | 'orders:delete'
  | 'crm:view'
  | 'crm:create'
  | 'crm:edit'
  | 'crm:delete'
  | 'users:view'
  | 'users:manage'
  | 'roles:manage';

export interface RoleDefinition {
  id: RoleId;
  name: string;
  badgeColor: string;
  description: string;
  permissions: PermissionKey[];
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  branch: 'Hà Nội' | 'Đà Nẵng' | 'TP.HCM';
  role: RoleId;
  status: 'active' | 'locked';
  passwordHash: string;
  lastLogin: string;
  createdAt: string;
}

export type OrderStatus =
  | 'new'
  | 'confirmed'
  | 'shipping'
  | 'completed'
  | 'cancelled';

export type PaymentStatus = 'unpaid' | 'deposited' | 'paid';

export interface OrderItemRecord {
  productId: string;
  sku: string;
  name: string;
  price: number;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  code: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  branch: 'Hà Nội' | 'Đà Nẵng' | 'TP.HCM';
  payMethod: 'cod' | 'bank';
  needVat: boolean;
  items: OrderItemRecord[];
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  assignedTo: string;
  note: string;
  source: 'Website' | 'CRM B2B' | 'Hotline' | 'Showroom';
  createdAt: string;
}

export type LeadStage =
  | 'new'
  | 'consulting'
  | 'quoted'
  | 'negotiating'
  | 'won'
  | 'lost';

export interface CrmLead {
  id: string;
  code: string;
  companyOrName: string;
  contactName: string;
  phone: string;
  email: string;
  productInterest: string;
  estimatedValue: number;
  stage: LeadStage;
  source: 'Website Báo giá' | 'Hotline 0913 383 837' | 'Zalo B2B' | 'Showroom' | 'Giới thiệu';
  assignedTo: string;
  note: string;
  createdAt: string;
  updatedAt: string;
}

export type CustomerTier = 'VIP Doanh nghiệp' | 'Dự án' | 'Đại lý' | 'Khách lẻ';

export interface CrmCustomer {
  id: string;
  name: string;
  company: string;
  taxCode: string;
  phone: string;
  email: string;
  address: string;
  tier: CustomerTier;
  totalSpent: number;
  orderCount: number;
  owner: string;
  note: string;
  createdAt: string;
}

export interface AuditLogEntry {
  id: string;
  actorName: string;
  actorRole: RoleId;
  module: 'Hệ thống' | 'Sản phẩm' | 'Đơn hàng' | 'CRM' | 'Phân quyền';
  action: string;
  timestamp: string;
}

export interface ProductOverrides {
  added: Product[];
  updated: Record<string, Partial<Product>>;
  deletedIds: string[];
}

export interface AdminState {
  productOverrides: ProductOverrides;
  orders: OrderRecord[];
  leads: CrmLead[];
  customers: CrmCustomer[];
  users: AdminUser[];
  rolePermissions: Record<RoleId, PermissionKey[]>;
  auditLogs: AuditLogEntry[];
}
