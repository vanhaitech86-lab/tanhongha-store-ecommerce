import React, { useMemo, useState } from 'react';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Download,
  RotateCcw,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Product } from '../../types';
import { CATEGORIES } from '../../data/categories';
import { formatVND } from '../../data/products';
import { exportRowsToCsv } from '../../data/adminStore';

interface AdminProductsTabProps {
  products: Product[];
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
  onSaveProduct: (product: Product, isNew: boolean) => void;
  onDeleteProduct: (productId: string, productName: string) => void;
  onQuickToggleStock: (product: Product) => void;
  onResetCatalog: () => void;
}

const EMPTY_FORM: Partial<Product> = {
  name: '',
  sku: '',
  categoryId: 'may-photocopy',
  brand: 'HP',
  price: 0,
  oldPrice: 0,
  discount: 0,
  stock: 'Còn hàng',
  origin: 'Chính hãng Tân Hồng Hà',
  specSummary: '',
  img: './images/tanhongha/hp-mfp-e731dn.jpg',
  fallbackKind: 'printer',
  isNew: true,
};

export const AdminProductsTab: React.FC<AdminProductsTabProps> = ({
  products,
  canCreate,
  canEdit,
  canDelete,
  onSaveProduct,
  onDeleteProduct,
  onQuickToggleStock,
  onResetCatalog,
}) => {
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<{ product: Partial<Product>; isNew: boolean } | null>(
    null,
  );

  const pageSize = 15;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (catFilter !== 'all' && p.categoryId !== catFilter) return false;
      if (stockFilter !== 'all' && p.stock !== stockFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
      );
    });
  }, [products, query, catFilter, stockFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleExport = () => {
    exportRowsToCsv(
      'tanhongha-san-pham.csv',
      ['SKU', 'Tên sản phẩm', 'Danh mục', 'Thương hiệu', 'Giá bán (VNĐ)', 'Giảm (%)', 'Tình trạng'],
      filtered.map((p) => [
        p.sku,
        p.name,
        p.categoryId,
        p.brand,
        p.price,
        p.discount || 0,
        p.stock,
      ]),
    );
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const f = editing.product;
    if (!f.name?.trim() || !f.sku?.trim()) return;
    const price = Math.max(0, Number(f.price) || 0);
    const oldPrice = Math.max(0, Number(f.oldPrice) || 0);
    const autoDiscount =
      oldPrice > price && price > 0 ? Math.round(((oldPrice - price) / oldPrice) * 100) : Number(f.discount) || 0;

    const built: Product = {
      ...(editing.isNew ? {} : (f as Product)),
      id: f.id || `thh-custom-${Date.now()}`,
      name: f.name.trim(),
      sku: f.sku.trim().toUpperCase(),
      categoryId: f.categoryId || 'may-photocopy',
      brand: f.brand?.trim() || 'HP',
      price,
      oldPrice: oldPrice > 0 ? oldPrice : undefined,
      discount: autoDiscount > 0 ? autoDiscount : undefined,
      img: f.img?.trim() || './images/tanhongha/hp-mfp-e731dn.jpg',
      fallbackKind: f.fallbackKind || 'printer',
      stock: (f.stock as Product['stock']) || 'Còn hàng',
      origin: f.origin?.trim() || 'Chính hãng Tân Hồng Hà',
      specSummary: f.specSummary?.trim() || '',
      rating: f.rating || 5,
      reviews: f.reviews || 1,
      isNew: f.isNew ?? true,
      promos: f.promos || [
        'Hàng chính hãng 100% · Xuất đầy đủ CO/CQ & hóa đơn VAT',
        'Hotline / Zalo báo giá dự án Tân Hồng Hà: 0913 383 837',
      ],
    };
    onSaveProduct(built, editing.isNew);
    setEditing(null);
  };

  return (
    <div className="adm-tab-stack">
      <div className="adm-toolbar">
        <div className="adm-toolbar-left">
          <div className="adm-search-box">
            <Search size={15} color="#64748B" />
            <input
              type="text"
              placeholder="Tìm theo tên sản phẩm, mã SKU, thương hiệu..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <select
            className="adm-select"
            value={catFilter}
            onChange={(e) => {
              setCatFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">Tất cả danh mục ({products.length})</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            className="adm-select"
            value={stockFilter}
            onChange={(e) => {
              setStockFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">Tất cả tồn kho</option>
            <option value="Còn hàng">Còn hàng</option>
            <option value="Đặt hàng">Đặt hàng</option>
            <option value="Hết hàng">Hết hàng</option>
          </select>
        </div>

        <div className="adm-toolbar-right">
          <button type="button" className="adm-btn-secondary" onClick={handleExport}>
            <Download size={14} /> Xuất CSV
          </button>
          {canDelete && (
            <button
              type="button"
              className="adm-btn-secondary"
              onClick={onResetCatalog}
              title="Khôi phục danh mục sản phẩm gốc"
            >
              <RotateCcw size={14} /> Khôi phục gốc
            </button>
          )}
          {canCreate && (
            <button
              type="button"
              className="adm-btn-primary"
              onClick={() => setEditing({ product: { ...EMPTY_FORM }, isNew: true })}
            >
              <Plus size={15} /> Thêm sản phẩm
            </button>
          )}
        </div>
      </div>

      <div className="adm-panel">
        <div className="adm-panel-head">
          <h3>
            Danh sách sản phẩm ({filtered.length} kết quả) — Đồng bộ trực tiếp với Website
          </h3>
          <span className="adm-sub-cell">
            Trang {safePage}/{totalPages}
          </span>
        </div>

        <div className="adm-table-scroll">
          <table className="adm-table">
            <thead>
              <tr>
                <th style={{ width: 62 }}>Ảnh</th>
                <th>Sản phẩm &amp; SKU</th>
                <th>Danh mục</th>
                <th>Hãng</th>
                <th>Giá bán</th>
                <th>Tồn kho</th>
                <th style={{ textAlign: 'right' }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map((p) => (
                <tr key={p.id}>
                  <td>
                    <img
                      src={p.img}
                      alt={p.name}
                      className="adm-prod-thumb"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = './images/tanhongha/hp-mfp-e731dn.jpg';
                      }}
                    />
                  </td>
                  <td>
                    <div className="adm-prod-title">{p.name}</div>
                    <div className="adm-sub-cell">
                      SKU: <strong>{p.sku}</strong>
                    </div>
                  </td>
                  <td>
                    <span className="adm-cat-tag">{p.categoryId}</span>
                  </td>
                  <td>{p.brand}</td>
                  <td>
                    <strong style={{ color: '#B60000' }}>{formatVND(p.price)}</strong>
                    {p.oldPrice && p.oldPrice > p.price && (
                      <div className="adm-sub-cell" style={{ textDecoration: 'line-through' }}>
                        {formatVND(p.oldPrice)}
                      </div>
                    )}
                  </td>
                  <td>
                    <button
                      type="button"
                      disabled={!canEdit}
                      onClick={() => canEdit && onQuickToggleStock(p)}
                      className={`adm-stock-pill ${
                        p.stock === 'Còn hàng' ? 'in-stock' : 'out-stock'
                      }`}
                      title={canEdit ? 'Bấm để đổi nhanh trạng thái tồn kho' : 'Chỉ xem'}
                    >
                      {p.stock === 'Còn hàng' ? (
                        <CheckCircle2 size={12} />
                      ) : (
                        <AlertCircle size={12} />
                      )}
                      {p.stock}
                    </button>
                  </td>
                  <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    {canEdit && (
                      <button
                        type="button"
                        className="adm-icon-btn"
                        title="Sửa sản phẩm"
                        onClick={() => setEditing({ product: { ...p }, isNew: false })}
                      >
                        <Pencil size={14} />
                      </button>
                    )}
                    {canDelete && (
                      <button
                        type="button"
                        className="adm-icon-btn danger"
                        title="Xóa sản phẩm"
                        onClick={() => onDeleteProduct(p.id, p.name)}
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

        {totalPages > 1 && (
          <div className="adm-pagination">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              ← Trang trước
            </button>
            <span>
              Trang <strong>{safePage}</strong> / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Trang sau →
            </button>
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      {editing && (
        <div className="adm-modal-backdrop" onClick={() => setEditing(null)}>
          <div className="adm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adm-modal-head">
              <h3>{editing.isNew ? 'Thêm sản phẩm mới lên Website' : 'Chỉnh sửa sản phẩm'}</h3>
              <button type="button" onClick={() => setEditing(null)}>
                <X size={16} />
              </button>
            </div>
            <form className="adm-modal-form" onSubmit={handleSubmitForm}>
              <div className="adm-form-grid">
                <label className="adm-field adm-field-full">
                  <span>Tên sản phẩm *</span>
                  <input
                    required
                    type="text"
                    value={editing.product.name || ''}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        product: { ...editing.product, name: e.target.value },
                      })
                    }
                    placeholder="VD: Máy Photocopy Ricoh IM 4000 Chính Hãng..."
                  />
                </label>

                <label className="adm-field">
                  <span>Mã SKU *</span>
                  <input
                    required
                    type="text"
                    value={editing.product.sku || ''}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        product: { ...editing.product, sku: e.target.value },
                      })
                    }
                    placeholder="THH-RIC-4000"
                  />
                </label>

                <label className="adm-field">
                  <span>Thương hiệu *</span>
                  <input
                    required
                    type="text"
                    value={editing.product.brand || ''}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        product: { ...editing.product, brand: e.target.value },
                      })
                    }
                    placeholder="HP / Canon / Ricoh / PaperCut..."
                  />
                </label>

                <label className="adm-field">
                  <span>Danh mục sản phẩm</span>
                  <select
                    value={editing.product.categoryId || 'may-photocopy'}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        product: { ...editing.product, categoryId: e.target.value },
                      })
                    }
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                    <option value="bo-luu-dien">Bộ Lưu Điện UPS</option>
                    <option value="may-cham-cong">Máy Chấm Công</option>
                    <option value="thiet-bi-vien-thong">Thiết Bị Viễn Thông</option>
                  </select>
                </label>

                <label className="adm-field">
                  <span>Tình trạng kho</span>
                  <select
                    value={editing.product.stock || 'Còn hàng'}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        product: {
                          ...editing.product,
                          stock: e.target.value as Product['stock'],
                        },
                      })
                    }
                  >
                    <option value="Còn hàng">Còn hàng</option>
                    <option value="Đặt hàng">Đặt hàng</option>
                    <option value="Hết hàng">Hết hàng</option>
                  </select>
                </label>

                <label className="adm-field">
                  <span>Giá bán (VNĐ — nhập 0 nếu Liên hệ)</span>
                  <input
                    type="number"
                    min={0}
                    step={10000}
                    value={editing.product.price ?? 0}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        product: { ...editing.product, price: Number(e.target.value) },
                      })
                    }
                  />
                </label>

                <label className="adm-field">
                  <span>Giá niêm yết cũ (VNĐ)</span>
                  <input
                    type="number"
                    min={0}
                    step={10000}
                    value={editing.product.oldPrice ?? 0}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        product: { ...editing.product, oldPrice: Number(e.target.value) },
                      })
                    }
                  />
                </label>

                <label className="adm-field adm-field-full">
                  <span>Đường dẫn ảnh nội bộ (public/images/...)</span>
                  <input
                    type="text"
                    value={editing.product.img || ''}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        product: { ...editing.product, img: e.target.value },
                      })
                    }
                    placeholder="./images/tanhongha/hp-mfp-e731dn.jpg"
                  />
                </label>

                <label className="adm-field adm-field-full">
                  <span>Tóm tắt thông số kỹ thuật</span>
                  <textarea
                    rows={3}
                    value={editing.product.specSummary || ''}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        product: { ...editing.product, specSummary: e.target.value },
                      })
                    }
                    placeholder="Tốc độ, khổ giấy, kết nối LAN/WiFi, bảo hành chính hãng..."
                  />
                </label>
              </div>

              <div className="adm-modal-actions">
                <button
                  type="button"
                  className="adm-btn-secondary"
                  onClick={() => setEditing(null)}
                >
                  Hủy bỏ
                </button>
                <button type="submit" className="adm-btn-primary">
                  {editing.isNew ? 'Đăng sản phẩm lên Website' : 'Lưu thay đổi'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
