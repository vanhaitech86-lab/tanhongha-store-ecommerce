import React, { useState } from 'react';
import {
  Users,
  ShieldCheck,
  Plus,
  Pencil,
  Lock,
  Unlock,
  Trash2,
  RotateCcw,
  X,
} from 'lucide-react';
import { AdminUser, PermissionKey, RoleId } from '../../types/admin';
import {
  ALL_PERMISSIONS,
  DEFAULT_ROLE_DEFINITIONS,
  formatNowVN,
  hashCredential,
} from '../../data/adminStore';

interface AdminUsersTabProps {
  users: AdminUser[];
  currentUserId: string;
  rolePermissions: Record<RoleId, PermissionKey[]>;
  canManageUsers: boolean;
  canManageRoles: boolean;
  onSaveUser: (user: AdminUser, isNew: boolean) => void;
  onToggleLockUser: (user: AdminUser) => void;
  onDeleteUser: (user: AdminUser) => void;
  onToggleRolePermission: (role: RoleId, perm: PermissionKey) => void;
  onResetRolePermissions: () => void;
}

export const AdminUsersTab: React.FC<AdminUsersTabProps> = ({
  users,
  currentUserId,
  rolePermissions,
  canManageUsers,
  canManageRoles,
  onSaveUser,
  onToggleLockUser,
  onDeleteUser,
  onToggleRolePermission,
  onResetRolePermissions,
}) => {
  const [subTab, setSubTab] = useState<'users' | 'roles'>('users');
  const [editing, setEditing] = useState<{
    user: Partial<AdminUser>;
    rawPassword: string;
    isNew: boolean;
  } | null>(null);

  const getRoleDef = (roleId: RoleId) =>
    DEFAULT_ROLE_DEFINITIONS.find((r) => r.id === roleId) || DEFAULT_ROLE_DEFINITIONS[2];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const u = editing.user;
    if (!u.name?.trim() || !u.email?.trim()) return;
    const passwordHash = editing.rawPassword.trim()
      ? hashCredential(editing.rawPassword.trim())
      : u.passwordHash || hashCredential('Tanhongha@2026');

    const built: AdminUser = {
      id: u.id || `usr-${Date.now()}`,
      name: u.name.trim(),
      email: u.email.trim().toLowerCase(),
      phone: u.phone?.trim() || '',
      branch: (u.branch as AdminUser['branch']) || 'Hà Nội',
      role: (u.role as RoleId) || 'sales_crm',
      status: (u.status as AdminUser['status']) || 'active',
      passwordHash,
      lastLogin: u.lastLogin || 'Chưa đăng nhập',
      createdAt: u.createdAt || formatNowVN().slice(0, 10),
    };
    onSaveUser(built, editing.isNew);
    setEditing(null);
  };

  return (
    <div className="adm-tab-stack">
      <div className="adm-toolbar">
        <div className="adm-toolbar-left">
          <div className="adm-seg-tabs">
            <button
              type="button"
              className={subTab === 'users' ? 'active' : ''}
              onClick={() => setSubTab('users')}
            >
              <Users size={14} /> Tài khoản User ({users.length})
            </button>
            <button
              type="button"
              className={subTab === 'roles' ? 'active' : ''}
              onClick={() => setSubTab('roles')}
            >
              <ShieldCheck size={14} /> Ma trận Phân quyền (RBAC)
            </button>
          </div>
        </div>

        <div className="adm-toolbar-right">
          {subTab === 'users' && canManageUsers && (
            <button
              type="button"
              className="adm-btn-primary"
              onClick={() =>
                setEditing({
                  user: { role: 'sales_crm', branch: 'Hà Nội', status: 'active' },
                  rawPassword: '',
                  isNew: true,
                })
              }
            >
              <Plus size={15} /> Thêm tài khoản User
            </button>
          )}
          {subTab === 'roles' && canManageRoles && (
            <button
              type="button"
              className="adm-btn-secondary"
              onClick={onResetRolePermissions}
            >
              <RotateCcw size={14} /> Khôi phục quyền mặc định
            </button>
          )}
        </div>
      </div>

      {/* USERS TABLE */}
      {subTab === 'users' && (
        <div className="adm-panel">
          <div className="adm-panel-head">
            <h3>Quản lý Tài khoản Nhân sự &amp; Vai trò hệ thống</h3>
          </div>
          <div className="adm-table-scroll">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Họ tên &amp; Email</th>
                  <th>Số điện thoại</th>
                  <th>Chi nhánh</th>
                  <th>Vai trò phân quyền</th>
                  <th>Trạng thái</th>
                  <th>Đăng nhập cuối</th>
                  <th style={{ textAlign: 'right' }}>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const roleDef = getRoleDef(u.role);
                  const isSelf = u.id === currentUserId;
                  return (
                    <tr key={u.id}>
                      <td>
                        <div className="adm-prod-title">
                          {u.name} {isSelf && <span className="adm-self-tag">Bạn</span>}
                        </div>
                        <div className="adm-sub-cell">{u.email}</div>
                      </td>
                      <td>{u.phone || '—'}</td>
                      <td>{u.branch}</td>
                      <td>
                        <span
                          className="adm-badge"
                          style={{
                            background: `${roleDef.badgeColor}18`,
                            color: roleDef.badgeColor,
                          }}
                        >
                          {roleDef.name}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`adm-stock-pill ${
                            u.status === 'active' ? 'in-stock' : 'out-stock'
                          }`}
                        >
                          {u.status === 'active' ? 'Đang hoạt động' : 'Đã khóa'}
                        </span>
                      </td>
                      <td className="adm-sub-cell">{u.lastLogin}</td>
                      <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                        {canManageUsers && (
                          <>
                            <button
                              type="button"
                              className="adm-icon-btn"
                              title="Chỉnh sửa & đổi vai trò"
                              onClick={() =>
                                setEditing({ user: { ...u }, rawPassword: '', isNew: false })
                              }
                            >
                              <Pencil size={14} />
                            </button>
                            {!isSelf && (
                              <>
                                <button
                                  type="button"
                                  className="adm-icon-btn"
                                  title={u.status === 'active' ? 'Tạm khóa tài khoản' : 'Mở khóa'}
                                  onClick={() => onToggleLockUser(u)}
                                >
                                  {u.status === 'active' ? <Lock size={14} /> : <Unlock size={14} />}
                                </button>
                                <button
                                  type="button"
                                  className="adm-icon-btn danger"
                                  title="Xóa tài khoản"
                                  onClick={() => onDeleteUser(u)}
                                >
                                  <Trash2 size={14} />
                                </button>
                              </>
                            )}
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* RBAC PERMISSION MATRIX */}
      {subTab === 'roles' && (
        <div className="adm-panel">
          <div className="adm-panel-head">
            <h3>
              Ma trận Phân quyền theo Vai trò (RBAC) —{' '}
              {canManageRoles ? 'Bấm ô vuông để bật/tắt quyền theo thời gian thực' : 'Chế độ chỉ xem'}
            </h3>
          </div>
          <div className="adm-role-cards-row">
            {DEFAULT_ROLE_DEFINITIONS.map((r) => (
              <div key={r.id} className="adm-role-info-card">
                <span
                  className="adm-badge"
                  style={{ background: `${r.badgeColor}18`, color: r.badgeColor }}
                >
                  {r.name}
                </span>
                <p>{r.description}</p>
                <small>
                  {r.id === 'super_admin'
                    ? `${ALL_PERMISSIONS.length}/${ALL_PERMISSIONS.length} quyền (Toàn quyền)`
                    : `${(rolePermissions[r.id] || []).length}/${ALL_PERMISSIONS.length} quyền được cấp`}
                </small>
              </div>
            ))}
          </div>

          <div className="adm-table-scroll">
            <table className="adm-table adm-rbac-table">
              <thead>
                <tr>
                  <th>Nhóm chức năng</th>
                  <th>Quyền hạn chi tiết</th>
                  {DEFAULT_ROLE_DEFINITIONS.map((r) => (
                    <th key={r.id} style={{ textAlign: 'center' }}>
                      {r.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ALL_PERMISSIONS.map((perm) => (
                  <tr key={perm.key}>
                    <td>
                      <strong>{perm.group}</strong>
                    </td>
                    <td>{perm.label}</td>
                    {DEFAULT_ROLE_DEFINITIONS.map((r) => {
                      const isSuper = r.id === 'super_admin';
                      const checked = isSuper || (rolePermissions[r.id] || []).includes(perm.key);
                      return (
                        <td key={`${r.id}-${perm.key}`} style={{ textAlign: 'center' }}>
                          <input
                            type="checkbox"
                            className="adm-rbac-checkbox"
                            checked={checked}
                            disabled={isSuper || !canManageRoles}
                            onChange={() => onToggleRolePermission(r.id, perm.key)}
                            aria-label={`${r.name} - ${perm.label}`}
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ADD / EDIT USER MODAL */}
      {editing && (
        <div className="adm-modal-backdrop" onClick={() => setEditing(null)}>
          <div className="adm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-head">
              <h3>{editing.isNew ? 'Tạo tài khoản User mới' : 'Chỉnh sửa & Phân quyền User'}</h3>
              <button type="button" onClick={() => setEditing(null)}>
                <X size={16} />
              </button>
            </div>
            <form className="adm-modal-form" onSubmit={handleSubmit}>
              <div className="adm-form-grid">
                <label className="adm-field">
                  <span>Họ và tên *</span>
                  <input
                    required
                    value={editing.user.name || ''}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        user: { ...editing.user, name: e.target.value },
                      })
                    }
                  />
                </label>
                <label className="adm-field">
                  <span>Email đăng nhập *</span>
                  <input
                    required
                    type="email"
                    value={editing.user.email || ''}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        user: { ...editing.user, email: e.target.value },
                      })
                    }
                  />
                </label>
                <label className="adm-field">
                  <span>Số điện thoại</span>
                  <input
                    value={editing.user.phone || ''}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        user: { ...editing.user, phone: e.target.value },
                      })
                    }
                  />
                </label>
                <label className="adm-field">
                  <span>Chi nhánh làm việc</span>
                  <select
                    value={editing.user.branch || 'Hà Nội'}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        user: {
                          ...editing.user,
                          branch: e.target.value as AdminUser['branch'],
                        },
                      })
                    }
                  >
                    <option value="Hà Nội">Hà Nội</option>
                    <option value="Đà Nẵng">Đà Nẵng</option>
                    <option value="TP.HCM">TP.HCM</option>
                  </select>
                </label>
                <label className="adm-field">
                  <span>Vai trò phân quyền (Role)</span>
                  <select
                    value={editing.user.role || 'sales_crm'}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        user: { ...editing.user, role: e.target.value as RoleId },
                      })
                    }
                  >
                    {DEFAULT_ROLE_DEFINITIONS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="adm-field">
                  <span>
                    {editing.isNew ? 'Mật khẩu khởi tạo *' : 'Đặt lại mật khẩu (bỏ trống nếu giữ nguyên)'}
                  </span>
                  <input
                    type="password"
                    required={editing.isNew}
                    minLength={6}
                    value={editing.rawPassword}
                    onChange={(e) => setEditing({ ...editing, rawPassword: e.target.value })}
                    placeholder="Tối thiểu 6 ký tự..."
                  />
                </label>
              </div>
              <div className="adm-modal-actions">
                <button
                  type="button"
                  className="adm-btn-secondary"
                  onClick={() => setEditing(null)}
                >
                  Hủy
                </button>
                <button type="submit" className="adm-btn-primary">
                  {editing.isNew ? 'Tạo tài khoản' : 'Lưu phân quyền'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
