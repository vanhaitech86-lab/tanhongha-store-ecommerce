import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  Users,
  Plus,
  Search,
  Download,
  ArrowRightCircle,
  Trash2,
  Pencil,
  X,
  Phone,
  Mail,
} from 'lucide-react';
import { CrmCustomer, CrmLead, CustomerTier, LeadStage } from '../../types/admin';
import { formatVND } from '../../data/products';
import { exportRowsToCsv, formatNowVN } from '../../data/adminStore';

interface AdminCrmTabProps {
  leads: CrmLead[];
  customers: CrmCustomer[];
  staffNames: string[];
  currentUserName: string;
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
  onSaveLead: (lead: CrmLead, isNew: boolean) => void;
  onDeleteLead: (leadId: string, code: string) => void;
  onConvertLeadToOrder: (lead: CrmLead) => void;
  onSaveCustomer: (customer: CrmCustomer, isNew: boolean) => void;
  onDeleteCustomer: (customerId: string, name: string) => void;
}

const LEAD_STAGES: { id: LeadStage; label: string; color: string }[] = [
  { id: 'new', label: 'Lead mới', color: '#2563EB' },
  { id: 'consulting', label: 'Đang tư vấn', color: '#0891B2' },
  { id: 'quoted', label: 'Đã gửi báo giá', color: '#7C3AED' },
  { id: 'negotiating', label: 'Đàm phán HĐ', color: '#D97706' },
  { id: 'won', label: 'Chốt thành công', color: '#16A34A' },
  { id: 'lost', label: 'Thất bại', color: '#DC2626' },
];

const CUSTOMER_TIERS: CustomerTier[] = ['VIP Doanh nghiệp', 'Dự án', 'Đại lý', 'Khách lẻ'];

export const AdminCrmTab: React.FC<AdminCrmTabProps> = ({
  leads,
  customers,
  staffNames,
  currentUserName,
  canCreate,
  canEdit,
  canDelete,
  onSaveLead,
  onDeleteLead,
  onConvertLeadToOrder,
  onSaveCustomer,
  onDeleteCustomer,
}) => {
  const [subTab, setSubTab] = useState<'pipeline' | 'customers'>('pipeline');
  const [query, setQuery] = useState('');
  const [tierFilter, setTierFilter] = useState('all');
  const [editingLead, setEditingLead] = useState<{ lead: Partial<CrmLead>; isNew: boolean } | null>(
    null,
  );
  const [editingCustomer, setEditingCustomer] = useState<{
    customer: Partial<CrmCustomer>;
    isNew: boolean;
  } | null>(null);

  const filteredLeads = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return leads;
    return leads.filter(
      (l) =>
        l.companyOrName.toLowerCase().includes(q) ||
        l.contactName.toLowerCase().includes(q) ||
        l.phone.toLowerCase().includes(q) ||
        l.productInterest.toLowerCase().includes(q),
    );
  }, [leads, query]);

  const filteredCustomers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return customers.filter((c) => {
      if (tierFilter !== 'all' && c.tier !== tierFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.taxCode.toLowerCase().includes(q)
      );
    });
  }, [customers, query, tierFilter]);

  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLead) return;
    const f = editingLead.lead;
    if (!f.companyOrName?.trim() || !f.phone?.trim()) return;
    const now = formatNowVN();
    const built: CrmLead = {
      id: f.id || `lead-${Date.now()}`,
      code: f.code || `CRM-${String(leads.length + 1).padStart(4, '0')}`,
      companyOrName: f.companyOrName.trim(),
      contactName: f.contactName?.trim() || f.companyOrName.trim(),
      phone: f.phone.trim(),
      email: f.email?.trim() || '',
      productInterest: f.productInterest?.trim() || 'Tư vấn thiết bị văn phòng',
      estimatedValue: Math.max(0, Number(f.estimatedValue) || 0),
      stage: (f.stage as LeadStage) || 'new',
      source: f.source || 'Website Báo giá',
      assignedTo: f.assignedTo || currentUserName,
      note: f.note?.trim() || '',
      createdAt: f.createdAt || now.slice(0, 10),
      updatedAt: now,
    };
    onSaveLead(built, editingLead.isNew);
    setEditingLead(null);
  };

  const handleSubmitCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCustomer) return;
    const f = editingCustomer.customer;
    if (!f.name?.trim() || !f.phone?.trim()) return;
    const built: CrmCustomer = {
      id: f.id || `cus-${Date.now()}`,
      name: f.name.trim(),
      company: f.company?.trim() || f.name.trim(),
      taxCode: f.taxCode?.trim() || '',
      phone: f.phone.trim(),
      email: f.email?.trim() || '',
      address: f.address?.trim() || '',
      tier: (f.tier as CustomerTier) || 'Dự án',
      totalSpent: Math.max(0, Number(f.totalSpent) || 0),
      orderCount: Math.max(0, Number(f.orderCount) || 0),
      owner: f.owner || currentUserName,
      note: f.note?.trim() || '',
      createdAt: f.createdAt || formatNowVN().slice(0, 10),
    };
    onSaveCustomer(built, editingCustomer.isNew);
    setEditingCustomer(null);
  };

  return (
    <div className="adm-tab-stack">
      {/* Sub-tabs & Toolbar */}
      <div className="adm-toolbar">
        <div className="adm-toolbar-left">
          <div className="adm-seg-tabs">
            <button
              type="button"
              className={subTab === 'pipeline' ? 'active' : ''}
              onClick={() => setSubTab('pipeline')}
            >
              <Briefcase size={14} /> Pipeline Cơ hội &amp; Báo giá ({leads.length})
            </button>
            <button
              type="button"
              className={subTab === 'customers' ? 'active' : ''}
              onClick={() => setSubTab('customers')}
            >
              <Users size={14} /> Danh bạ Khách hàng ({customers.length})
            </button>
          </div>

          <div className="adm-search-box">
            <Search size={15} color="#64748B" />
            <input
              type="text"
              placeholder={
                subTab === 'pipeline'
                  ? 'Tìm công ty, người liên hệ, sản phẩm quan tâm...'
                  : 'Tìm tên khách, công ty, MST, SĐT...'
              }
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {subTab === 'customers' && (
            <select
              className="adm-select"
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value)}
            >
              <option value="all">Tất cả phân hạng</option>
              {CUSTOMER_TIERS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="adm-toolbar-right">
          <button
            type="button"
            className="adm-btn-secondary"
            onClick={() => {
              if (subTab === 'pipeline') {
                exportRowsToCsv(
                  'tanhongha-crm-pipeline.csv',
                  ['Mã', 'Đơn vị', 'Liên hệ', 'SĐT', 'Sản phẩm quan tâm', 'Giá trị dự kiến', 'Giai đoạn', 'Phụ trách'],
                  filteredLeads.map((l) => [
                    l.code,
                    l.companyOrName,
                    l.contactName,
                    l.phone,
                    l.productInterest,
                    l.estimatedValue,
                    LEAD_STAGES.find((s) => s.id === l.stage)?.label || l.stage,
                    l.assignedTo,
                  ]),
                );
              } else {
                exportRowsToCsv(
                  'tanhongha-crm-khach-hang.csv',
                  ['Khách hàng', 'Công ty', 'MST', 'SĐT', 'Email', 'Phân hạng', 'Tổng chi tiêu', 'Số đơn'],
                  filteredCustomers.map((c) => [
                    c.name,
                    c.company,
                    c.taxCode,
                    c.phone,
                    c.email,
                    c.tier,
                    c.totalSpent,
                    c.orderCount,
                  ]),
                );
              }
            }}
          >
            <Download size={14} /> Xuất CSV
          </button>

          {canCreate && (
            <button
              type="button"
              className="adm-btn-primary"
              onClick={() => {
                if (subTab === 'pipeline') {
                  setEditingLead({
                    lead: { stage: 'new', source: 'Website Báo giá', assignedTo: currentUserName },
                    isNew: true,
                  });
                } else {
                  setEditingCustomer({
                    customer: { tier: 'Dự án', owner: currentUserName },
                    isNew: true,
                  });
                }
              }}
            >
              <Plus size={15} />
              {subTab === 'pipeline' ? 'Thêm Cơ hội B2B' : 'Thêm Khách hàng'}
            </button>
          )}
        </div>
      </div>

      {/* PIPELINE VIEW */}
      {subTab === 'pipeline' && (
        <>
          <div className="adm-kanban-grid">
            {LEAD_STAGES.filter((st) => st.id !== 'lost').map((st) => {
              const stageLeads = filteredLeads.filter((l) => l.stage === st.id);
              const stageSum = stageLeads.reduce((s, l) => s + l.estimatedValue, 0);
              return (
                <div key={st.id} className="adm-kanban-col">
                  <div className="adm-kanban-head" style={{ borderTopColor: st.color }}>
                    <div>
                      <strong>{st.label}</strong>
                      <span className="adm-kanban-count">{stageLeads.length}</span>
                    </div>
                    <small>{formatVND(stageSum)}</small>
                  </div>

                  <div className="adm-kanban-cards">
                    {stageLeads.map((lead) => (
                      <div key={lead.id} className="adm-lead-card">
                        <div className="adm-lead-top">
                          <span className="adm-lead-code">{lead.code}</span>
                          <span className="adm-lead-source">{lead.source}</span>
                        </div>
                        <div className="adm-lead-company">{lead.companyOrName}</div>
                        <div className="adm-lead-interest">{lead.productInterest}</div>
                        <div className="adm-lead-val">{formatVND(lead.estimatedValue)}</div>
                        <div className="adm-lead-contact">
                          <span>
                            <Phone size={11} /> {lead.phone}
                          </span>
                          <span>{lead.assignedTo.split(' ').slice(-2).join(' ')}</span>
                        </div>

                        {canEdit && (
                          <div className="adm-lead-actions">
                            <select
                              className="adm-inline-select"
                              style={{ flex: 1, fontSize: 11.5 }}
                              value={lead.stage}
                              onChange={(e) =>
                                onSaveLead(
                                  {
                                    ...lead,
                                    stage: e.target.value as LeadStage,
                                    updatedAt: formatNowVN(),
                                  },
                                  false,
                                )
                              }
                            >
                              {LEAD_STAGES.map((opt) => (
                                <option key={opt.id} value={opt.id}>
                                  → {opt.label}
                                </option>
                              ))}
                            </select>

                            <button
                              type="button"
                              className="adm-icon-btn"
                              title="Chỉnh sửa cơ hội"
                              onClick={() => setEditingLead({ lead: { ...lead }, isNew: false })}
                            >
                              <Pencil size={13} />
                            </button>

                            <button
                              type="button"
                              className="adm-icon-btn success"
                              title="Chuyển thành Đơn hàng ngay"
                              onClick={() => onConvertLeadToOrder(lead)}
                            >
                              <ArrowRightCircle size={13} />
                            </button>

                            {canDelete && (
                              <button
                                type="button"
                                className="adm-icon-btn danger"
                                title="Xóa cơ hội"
                                onClick={() => onDeleteLead(lead.id, lead.code)}
                              >
                                <Trash2 size={13} />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* CUSTOMERS VIEW */}
      {subTab === 'customers' && (
        <div className="adm-panel">
          <div className="adm-panel-head">
            <h3>Danh bạ Khách hàng Doanh nghiệp &amp; Cá nhân ({filteredCustomers.length})</h3>
          </div>
          <div className="adm-table-scroll">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Đơn vị / Khách hàng</th>
                  <th>Liên hệ</th>
                  <th>Phân hạng</th>
                  <th>Tổng chi tiêu</th>
                  <th>Phụ trách</th>
                  <th>Ghi chú chăm sóc</th>
                  <th style={{ textAlign: 'right' }}>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((cus) => (
                  <tr key={cus.id}>
                    <td>
                      <div className="adm-prod-title">{cus.company}</div>
                      <div className="adm-sub-cell">
                        {cus.name} {cus.taxCode ? `· MST: ${cus.taxCode}` : ''}
                      </div>
                    </td>
                    <td>
                      <div>
                        <Phone size={11} /> {cus.phone}
                      </div>
                      {cus.email && (
                        <div className="adm-sub-cell">
                          <Mail size={11} /> {cus.email}
                        </div>
                      )}
                    </td>
                    <td>
                      <span
                        className="adm-badge"
                        style={{
                          background:
                            cus.tier === 'VIP Doanh nghiệp'
                              ? '#FEF2F2'
                              : cus.tier === 'Dự án'
                                ? '#EFF6FF'
                                : '#F1F5F9',
                          color:
                            cus.tier === 'VIP Doanh nghiệp'
                              ? '#B60000'
                              : cus.tier === 'Dự án'
                                ? '#1D4ED8'
                                : '#334155',
                        }}
                      >
                        {cus.tier}
                      </span>
                    </td>
                    <td>
                      <strong style={{ color: '#B60000' }}>{formatVND(cus.totalSpent)}</strong>
                      <div className="adm-sub-cell">{cus.orderCount} đơn hàng</div>
                    </td>
                    <td>{cus.owner}</td>
                    <td>
                      <div className="adm-cell-ellipsis">{cus.note || '—'}</div>
                    </td>
                    <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                      {canEdit && (
                        <button
                          type="button"
                          className="adm-icon-btn"
                          onClick={() =>
                            setEditingCustomer({ customer: { ...cus }, isNew: false })
                          }
                        >
                          <Pencil size={14} />
                        </button>
                      )}
                      {canDelete && (
                        <button
                          type="button"
                          className="adm-icon-btn danger"
                          onClick={() => onDeleteCustomer(cus.id, cus.company)}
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
      )}

      {/* LEAD MODAL */}
      {editingLead && (
        <div className="adm-modal-backdrop" onClick={() => setEditingLead(null)}>
          <div className="adm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-head">
              <h3>{editingLead.isNew ? 'Thêm Cơ hội / Yêu cầu Báo giá B2B' : 'Cập nhật Cơ hội CRM'}</h3>
              <button type="button" onClick={() => setEditingLead(null)}>
                <X size={16} />
              </button>
            </div>
            <form className="adm-modal-form" onSubmit={handleSubmitLead}>
              <div className="adm-form-grid">
                <label className="adm-field adm-field-full">
                  <span>Tên Công ty / Tổ chức *</span>
                  <input
                    required
                    value={editingLead.lead.companyOrName || ''}
                    onChange={(e) =>
                      setEditingLead({
                        ...editingLead,
                        lead: { ...editingLead.lead, companyOrName: e.target.value },
                      })
                    }
                  />
                </label>
                <label className="adm-field">
                  <span>Người liên hệ</span>
                  <input
                    value={editingLead.lead.contactName || ''}
                    onChange={(e) =>
                      setEditingLead({
                        ...editingLead,
                        lead: { ...editingLead.lead, contactName: e.target.value },
                      })
                    }
                  />
                </label>
                <label className="adm-field">
                  <span>Số điện thoại / Zalo *</span>
                  <input
                    required
                    value={editingLead.lead.phone || ''}
                    onChange={(e) =>
                      setEditingLead({
                        ...editingLead,
                        lead: { ...editingLead.lead, phone: e.target.value },
                      })
                    }
                  />
                </label>
                <label className="adm-field">
                  <span>Giá trị dự kiến (VNĐ)</span>
                  <input
                    type="number"
                    min={0}
                    step={500000}
                    value={editingLead.lead.estimatedValue ?? 0}
                    onChange={(e) =>
                      setEditingLead({
                        ...editingLead,
                        lead: { ...editingLead.lead, estimatedValue: Number(e.target.value) },
                      })
                    }
                  />
                </label>
                <label className="adm-field">
                  <span>Giai đoạn Pipeline</span>
                  <select
                    value={editingLead.lead.stage || 'new'}
                    onChange={(e) =>
                      setEditingLead({
                        ...editingLead,
                        lead: { ...editingLead.lead, stage: e.target.value as LeadStage },
                      })
                    }
                  >
                    {LEAD_STAGES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="adm-field">
                  <span>Phụ trách</span>
                  <select
                    value={editingLead.lead.assignedTo || currentUserName}
                    onChange={(e) =>
                      setEditingLead({
                        ...editingLead,
                        lead: { ...editingLead.lead, assignedTo: e.target.value },
                      })
                    }
                  >
                    {staffNames.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="adm-field">
                  <span>Nguồn Lead</span>
                  <select
                    value={editingLead.lead.source || 'Website Báo giá'}
                    onChange={(e) =>
                      setEditingLead({
                        ...editingLead,
                        lead: {
                          ...editingLead.lead,
                          source: e.target.value as CrmLead['source'],
                        },
                      })
                    }
                  >
                    <option value="Website Báo giá">Website Báo giá</option>
                    <option value="Hotline 0913 383 837">Hotline 0913 383 837</option>
                    <option value="Zalo B2B">Zalo B2B</option>
                    <option value="Showroom">Showroom</option>
                    <option value="Giới thiệu">Giới thiệu</option>
                  </select>
                </label>
                <label className="adm-field adm-field-full">
                  <span>Sản phẩm / Giải pháp quan tâm</span>
                  <input
                    value={editingLead.lead.productInterest || ''}
                    onChange={(e) =>
                      setEditingLead({
                        ...editingLead,
                        lead: { ...editingLead.lead, productInterest: e.target.value },
                      })
                    }
                    placeholder="VD: Máy Photo HP E731dn + Phần mềm PaperCut MF..."
                  />
                </label>
                <label className="adm-field adm-field-full">
                  <span>Ghi chú chăm sóc</span>
                  <textarea
                    rows={3}
                    value={editingLead.lead.note || ''}
                    onChange={(e) =>
                      setEditingLead({
                        ...editingLead,
                        lead: { ...editingLead.lead, note: e.target.value },
                      })
                    }
                  />
                </label>
              </div>
              <div className="adm-modal-actions">
                <button
                  type="button"
                  className="adm-btn-secondary"
                  onClick={() => setEditingLead(null)}
                >
                  Hủy
                </button>
                <button type="submit" className="adm-btn-primary">
                  Lưu Cơ hội
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CUSTOMER MODAL */}
      {editingCustomer && (
        <div className="adm-modal-backdrop" onClick={() => setEditingCustomer(null)}>
          <div className="adm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-head">
              <h3>{editingCustomer.isNew ? 'Thêm Khách hàng CRM' : 'Cập nhật hồ sơ Khách hàng'}</h3>
              <button type="button" onClick={() => setEditingCustomer(null)}>
                <X size={16} />
              </button>
            </div>
            <form className="adm-modal-form" onSubmit={handleSubmitCustomer}>
              <div className="adm-form-grid">
                <label className="adm-field adm-field-full">
                  <span>Tên Công ty / Đơn vị</span>
                  <input
                    value={editingCustomer.customer.company || ''}
                    onChange={(e) =>
                      setEditingCustomer({
                        ...editingCustomer,
                        customer: { ...editingCustomer.customer, company: e.target.value },
                      })
                    }
                  />
                </label>
                <label className="adm-field">
                  <span>Người đại diện *</span>
                  <input
                    required
                    value={editingCustomer.customer.name || ''}
                    onChange={(e) =>
                      setEditingCustomer({
                        ...editingCustomer,
                        customer: { ...editingCustomer.customer, name: e.target.value },
                      })
                    }
                  />
                </label>
                <label className="adm-field">
                  <span>Mã số thuế</span>
                  <input
                    value={editingCustomer.customer.taxCode || ''}
                    onChange={(e) =>
                      setEditingCustomer({
                        ...editingCustomer,
                        customer: { ...editingCustomer.customer, taxCode: e.target.value },
                      })
                    }
                  />
                </label>
                <label className="adm-field">
                  <span>Số điện thoại *</span>
                  <input
                    required
                    value={editingCustomer.customer.phone || ''}
                    onChange={(e) =>
                      setEditingCustomer({
                        ...editingCustomer,
                        customer: { ...editingCustomer.customer, phone: e.target.value },
                      })
                    }
                  />
                </label>
                <label className="adm-field">
                  <span>Email</span>
                  <input
                    type="email"
                    value={editingCustomer.customer.email || ''}
                    onChange={(e) =>
                      setEditingCustomer({
                        ...editingCustomer,
                        customer: { ...editingCustomer.customer, email: e.target.value },
                      })
                    }
                  />
                </label>
                <label className="adm-field">
                  <span>Phân hạng</span>
                  <select
                    value={editingCustomer.customer.tier || 'Dự án'}
                    onChange={(e) =>
                      setEditingCustomer({
                        ...editingCustomer,
                        customer: {
                          ...editingCustomer.customer,
                          tier: e.target.value as CustomerTier,
                        },
                      })
                    }
                  >
                    {CUSTOMER_TIERS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="adm-field">
                  <span>Nhân viên phụ trách</span>
                  <select
                    value={editingCustomer.customer.owner || currentUserName}
                    onChange={(e) =>
                      setEditingCustomer({
                        ...editingCustomer,
                        customer: { ...editingCustomer.customer, owner: e.target.value },
                      })
                    }
                  >
                    {staffNames.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="adm-field adm-field-full">
                  <span>Ghi chú chăm sóc</span>
                  <textarea
                    rows={3}
                    value={editingCustomer.customer.note || ''}
                    onChange={(e) =>
                      setEditingCustomer({
                        ...editingCustomer,
                        customer: { ...editingCustomer.customer, note: e.target.value },
                      })
                    }
                  />
                </label>
              </div>
              <div className="adm-modal-actions">
                <button
                  type="button"
                  className="adm-btn-secondary"
                  onClick={() => setEditingCustomer(null)}
                >
                  Hủy
                </button>
                <button type="submit" className="adm-btn-primary">
                  Lưu Khách hàng
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
