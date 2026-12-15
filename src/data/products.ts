import { Product } from '../types';
import { TANHONGHA_PRODUCTS } from './tanhonghaProducts';
import { OFFICE_CATALOG_PRODUCTS } from './officeCatalogProducts';
import { EXTRA_CATALOG_PRODUCTS } from './extraCatalogProducts';

// 100% sản phẩm chính hãng & ảnh nội bộ Tân Hồng Hà Group (giữ nguyên toàn bộ SP đã có + bổ sung đầy đủ danh mục mới)
const existingSkus = new Set(TANHONGHA_PRODUCTS.map((p) => p.sku));

const officeNonDup = OFFICE_CATALOG_PRODUCTS.filter((p) => {
  if (existingSkus.has(p.sku)) return false;
  existingSkus.add(p.sku);
  return true;
});

const extraNonDup = EXTRA_CATALOG_PRODUCTS.filter((p) => {
  if (existingSkus.has(p.sku)) return false;
  existingSkus.add(p.sku);
  return true;
});

export const PRODUCTS: Product[] = [
  ...TANHONGHA_PRODUCTS,
  ...officeNonDup,
  ...extraNonDup,
];

export function formatVND(amount: number): string {
  if (amount <= 0) return 'Liên hệ báo giá';
  return amount.toLocaleString('vi-VN') + ' đ';
}

const OFFICE_CATEGORY_IDS = new Set([
  'may-photocopy',
  'may-in',
  'may-scan',
  'may-huy',
  'vat-tu-may-photo',
  'bo-luu-dien',
  'may-cham-cong',
  'thiet-bi-vien-thong',
  'may-dem-tien',
  'cho-thue',
  'dich-vu',
]);

export function getProductsForBlock(categoryId: string, subLink?: string): Product[] {
  let list = PRODUCTS.filter((p) => {
    if (categoryId === 'thiet-bi-van-phong') {
      return OFFICE_CATEGORY_IDS.has(p.categoryId);
    }
    if (categoryId === 'may-dem-tien') {
      return p.categoryId === 'may-dem-tien' || p.brand.toLowerCase() === 'olivetti';
    }
    if (categoryId === 'cho-thue') {
      return p.categoryId === 'cho-thue' || p.categoryId === 'dich-vu';
    }
    return p.categoryId === categoryId;
  });

  if (subLink && subLink !== 'Tất cả') {
    const q = subLink.toLowerCase();
    const filtered = list.filter((p) => {
      if (q === 'máy photocopy') return p.categoryId === 'may-photocopy';
      if (q === 'máy in') return p.categoryId === 'may-in';
      if (q === 'máy scan') return p.categoryId === 'may-scan';
      if (q === 'máy hủy') return p.categoryId === 'may-huy';
      if (q === 'vật tư') return p.categoryId === 'vat-tu-may-photo';
      if (q === 'cho thuê') return p.categoryId === 'cho-thue';
      if (q === 'bảo trì') return p.categoryId === 'dich-vu';
      return (
        p.brand.toLowerCase().includes(q) ||
        (p.subCategory && p.subCategory.toLowerCase().includes(q)) ||
        p.name.toLowerCase().includes(q) ||
        (p.specSummary && p.specSummary.toLowerCase().includes(q))
      );
    });
    if (filtered.length > 0) list = filtered;
  }

  return list;
}

export function getProductsBySidebarCategory(categoryId: string): Product[] {
  if (categoryId === 'thiet-bi-van-phong') {
    return PRODUCTS.filter((p) => OFFICE_CATEGORY_IDS.has(p.categoryId));
  }
  if (categoryId === 'may-dem-tien') {
    return PRODUCTS.filter(
      (p) => p.brand.toLowerCase() === 'olivetti' || p.categoryId === 'may-dem-tien',
    );
  }
  if (categoryId === 'cho-thue') {
    return PRODUCTS.filter((p) => p.categoryId === 'cho-thue' || p.categoryId === 'dich-vu');
  }

  const exact = PRODUCTS.filter((p) => p.categoryId === categoryId);
  return exact.length > 0 ? exact : PRODUCTS;
}
