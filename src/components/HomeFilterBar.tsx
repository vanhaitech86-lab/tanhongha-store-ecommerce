import React, { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import {
  SmartFilterPanel,
  FilterCriteria,
  DEFAULT_FILTER_CRITERIA,
} from './SmartFilterPanel';

interface HomeFilterBarProps {
  onApplyFilter: (criteria: FilterCriteria) => void;
}

export const HomeFilterBar: React.FC<HomeFilterBarProps> = ({ onApplyFilter }) => {
  const [criteria, setCriteria] = useState<FilterCriteria>(DEFAULT_FILTER_CRITERIA);

  const brands = useMemo(() => {
    const counts = new Map<string, number>();
    PRODUCTS.forEach((p) => {
      counts.set(p.brand, (counts.get(p.brand) || 0) + 1);
    });
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, []);

  const handleChange = (next: FilterCriteria) => {
    setCriteria(next);
    onApplyFilter(next);
  };

  return (
    <section className="home-filter-strip" aria-label="Bộ lọc tìm kiếm sản phẩm">
      <SmartFilterPanel
        title="Sản phẩm Tân Hồng Hà"
        resultCount={PRODUCTS.length}
        brands={brands}
        criteria={criteria}
        onChange={handleChange}
        onReset={() => setCriteria(DEFAULT_FILTER_CRITERIA)}
      />
    </section>
  );
};
