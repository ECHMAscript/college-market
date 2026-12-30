import type { CategoryId, Condition, Listing } from '@/data/types';

export type Sort = 'newest' | 'priceLow' | 'priceHigh' | 'rating';

export interface Filters {
  query: string;
  schoolId: string | null;
  category: CategoryId | null;
  minPrice: string;
  maxPrice: string;
  conditions: Condition[];
  maxDistance: number | null;
  maxHours: number | null;
  sort: Sort;
}

export const emptyFilters: Filters = {
  query: '', schoolId: null, category: null, minPrice: '', maxPrice: '',
  conditions: [], maxDistance: null, maxHours: null, sort: 'newest',
};

const order: Record<Sort, (a: Listing, b: Listing) => number> = {
  newest: (a, b) => a.hoursAgo - b.hoursAgo,
  priceLow: (a, b) => a.price - b.price,
  priceHigh: (a, b) => b.price - a.price,
  rating: (a, b) => b.seller.rating - a.seller.rating || b.seller.reviewCount - a.seller.reviewCount,
};

export function applyFilters(listings: Listing[], f: Filters): Listing[] {
  const words = f.query.toLowerCase().split(/\s+/).filter(Boolean);
  const min = f.minPrice === '' ? 0 : Number(f.minPrice);
  const max = f.maxPrice === '' ? Infinity : Number(f.maxPrice);
  return listings
    .filter((l) => {
      const title = l.title.toLowerCase();
      return (
        words.every((w) => title.includes(w)) &&
        (!f.schoolId || l.schoolId === f.schoolId) &&
        (!f.category || l.category === f.category) &&
        l.price >= min && l.price <= max &&
        (f.conditions.length === 0 || (!!l.condition && f.conditions.includes(l.condition))) &&
        (f.maxDistance === null || l.distance <= f.maxDistance) &&
        (f.maxHours === null || l.hoursAgo <= f.maxHours)
      );
    })
    .sort(order[f.sort]);
}

/** Filters set inside the panel, not counting search, category or sort. */
export const panelFilterCount = (f: Filters) =>
  Number(f.minPrice !== '' || f.maxPrice !== '') + Number(f.conditions.length > 0) +
  Number(f.maxDistance !== null) + Number(f.maxHours !== null);
