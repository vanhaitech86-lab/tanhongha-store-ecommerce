import React, { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';
import {
  SmartFilterPanel,
  FilterCriteria,
  DEFAULT_FILTER_CRITERIA,
} from './SmartFilterPanel';

interface HomeFilterBarProps {
  products?: Product[];
  onApplyFilter: (criteria: FilterCriteria) => void;
}

export const HomeFilterBar: React.FC<HomeFilterBarProps> = ({
  products = PRODUCTS,
  onApplyFilter,
}) => {
  const [criteria, setCriteria] = useState<FilterCriteria>(DEFAULT_FILTER_CRITERIA);

  const brands = useMemo(() => {
    const counts = new Map<string, number>();
    products.forEach((p) => {
      counts.set(p.brand, (counts.get(p.brand) || 0) + 1);
    });
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [products]);

  const handleChange = (next: FilterCriteria) => {
    setCriteria(next);
    onApplyFilter(next);
  };

  return (
    <section className="home-filter-strip" aria-label="Bộ lọc tìm kiếm sản phẩm">
      <SmartFilterPanel
        title="Sản phẩm Tân Hồng Hà"
        resultCount={products.length}
        brands={brands}
        criteria={criteria}
        onChange={handleChange}
        onReset={() => setCriteria(DEFAULT_FILTER_CRITERIA)}
      />
    </section>
  );
};
