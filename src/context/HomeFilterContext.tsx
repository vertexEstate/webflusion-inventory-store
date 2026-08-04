import React, { createContext, useCallback, useContext, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FilterState } from '../components/InventoryFilters';

export const initialFilters: FilterState = {
  search: '',
  category: 'All',
  technology: 'All',
  industry: 'All',
  price: 'All',
  sort: 'Newest',
};

interface HomeFilterContextValue {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  applyFilter: (patch: Partial<FilterState>) => void;
  resetFilters: () => void;
  scrollToFeatured: () => void;
}

const HomeFilterContext = createContext<HomeFilterContextValue | null>(null);

export function HomeFilterProvider({ children }: { children: React.ReactNode }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo<FilterState>(() => {
    return {
      search: searchParams.get('search') ?? '',
      category: searchParams.get('category') ?? 'All',
      technology: searchParams.get('technology') ?? 'All',
      industry: searchParams.get('industry') ?? 'All',
      price: searchParams.get('price') ?? 'All',
      sort: searchParams.get('sort') ?? 'Newest',
    };
  }, [searchParams]);

  const setFilters = useCallback(
    (next: FilterState | ((prev: FilterState) => FilterState)) => {
      const resolved = typeof next === 'function' ? next(filters) : next;
      const params = new URLSearchParams();
      if (resolved.search) params.set('search', resolved.search);
      if (resolved.category !== 'All') params.set('category', resolved.category);
      if (resolved.technology !== 'All') params.set('technology', resolved.technology);
      if (resolved.industry !== 'All') params.set('industry', resolved.industry);
      if (resolved.price !== 'All') params.set('price', resolved.price);
      if (resolved.sort !== 'Newest') params.set('sort', resolved.sort);
      setSearchParams(params, { replace: true });
    },
    [filters, setSearchParams]
  );

  const applyFilter = useCallback(
    (patch: Partial<FilterState>) => {
      setFilters({ ...filters, ...patch });
      setTimeout(() => document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    },
    [filters, setFilters]
  );

  const resetFilters = useCallback(() => {
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  const scrollToFeatured = useCallback(() => {
    document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const value = useMemo(
    () => ({ filters, setFilters, applyFilter, resetFilters, scrollToFeatured }),
    [filters, setFilters, applyFilter, resetFilters, scrollToFeatured]
  );

  return <HomeFilterContext.Provider value={value}>{children}</HomeFilterContext.Provider>;
}

export function useHomeFilters() {
  const ctx = useContext(HomeFilterContext);
  if (!ctx) throw new Error('useHomeFilters must be used within HomeFilterProvider');
  return ctx;
}

export function filterLink(patch: Partial<FilterState>, hash = 'featured') {
  const params = new URLSearchParams();
  if (patch.search) params.set('search', patch.search);
  if (patch.category && patch.category !== 'All') params.set('category', patch.category);
  if (patch.technology && patch.technology !== 'All') params.set('technology', patch.technology);
  if (patch.industry && patch.industry !== 'All') params.set('industry', patch.industry);
  if (patch.price && patch.price !== 'All') params.set('price', patch.price);
  const qs = params.toString();
  return `/${qs ? `?${qs}` : ''}#${hash}`;
}

export function sectionLink(hash: string) {
  return `/#${hash}`;
}
