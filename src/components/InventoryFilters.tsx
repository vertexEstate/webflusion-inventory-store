import React from 'react';
import { ListIcon, LayoutGridIcon, SearchIcon } from 'lucide-react';
import { categories, industries, technologies } from '../data/inventory';
export interface FilterState {
  search: string;
  category: string;
  technology: string;
  industry: string;
  price: string;
  sort: string;
}
interface InventoryFiltersProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  view: 'grid' | 'list';
  onViewChange: (view: 'grid' | 'list') => void;
}
const inputClass = 'h-10 w-full appearance-none border border-[#222] bg-[#0A0A0A] px-3 text-[11px] uppercase tracking-wider text-gray-300 outline-none transition focus:border-white/40 focus:ring-1 focus:ring-white/10';
export function InventoryFilters({
  filters,
  onChange,
  view,
  onViewChange
}: InventoryFiltersProps) {
  const update = (field: keyof FilterState, value: string) => onChange({
    ...filters,
    [field]: value
  });
  return <div className="border-y border-[#1A1A1A] bg-[#050505] py-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-[minmax(220px,1.45fr)_repeat(5,minmax(120px,1fr))_auto]">
        <label className="relative block">
          <span className="sr-only">Search websites</span>
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
          <input value={filters.search} onChange={(event) => update('search', event.target.value)} className={`${inputClass} pl-9`} placeholder="Search websites..." />
        </label>
        <FilterSelect label="Category" value={filters.category} options={categories} onChange={(value) => update('category', value)} />
        <FilterSelect label="Technology" value={filters.technology} options={technologies} onChange={(value) => update('technology', value)} />
        <FilterSelect label="Price" value={filters.price} options={['Under $2,000', '$2,000 – $2,500', '$2,500+']} onChange={(value) => update('price', value)} />
        <FilterSelect label="Industry" value={filters.industry} options={industries} onChange={(value) => update('industry', value)} />
        <FilterSelect label="Sort by" value={filters.sort} options={['Newest', 'Price: Low to High', 'Price: High to Low', 'Performance']} onChange={(value) => update('sort', value)} includeAll={false} />
        <div className="flex items-center justify-center gap-1 border border-[#222] bg-[#0A0A0A] p-1" aria-label="View layout">
          <button type="button" aria-label="Grid view" aria-pressed={view === 'grid'} onClick={() => onViewChange('grid')} className={`p-2 transition ${view === 'grid' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}><LayoutGridIcon className="h-4 w-4" /></button>
          <button type="button" aria-label="List view" aria-pressed={view === 'list'} onClick={() => onViewChange('list')} className={`p-2 transition ${view === 'list' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}><ListIcon className="h-4 w-4" /></button>
        </div>
      </div>
    </div>;
}
function FilterSelect({
  label,
  value,
  options,
  onChange,
  includeAll = true






}: {label: string;value: string;options: string[];onChange: (value: string) => void;includeAll?: boolean;}) {
  return <label className="relative block"><span className="sr-only">{label}</span><select value={value} onChange={(event) => onChange(event.target.value)} className={inputClass}>{includeAll && <option value="All">{label}</option>}{options.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>;
}