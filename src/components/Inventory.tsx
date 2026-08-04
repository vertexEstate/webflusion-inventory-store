import React, { useMemo, useState } from 'react';
import { XIcon } from 'lucide-react';
import { useProjects } from '../admin/useProjects';
import { useHomeFilters, initialFilters } from '../context/HomeFilterContext';
import { InventoryFilters } from './InventoryFilters';
import { ProjectCard } from './ProjectCard';

export function Inventory() {
  const projects = useProjects();
  const { filters, setFilters, resetFilters } = useHomeFilters();
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const filteredProjects = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    const next = projects.filter((project) => {
      const matchesQuery =
        !query ||
        [project.name, project.category, project.industry, ...project.stack].join(' ').toLowerCase().includes(query);
      const matchesCategory = filters.category === 'All' || project.category === filters.category;
      const matchesTech = filters.technology === 'All' || project.stack.includes(filters.technology);
      const matchesIndustry = filters.industry === 'All' || project.industry === filters.industry;
      const matchesPrice =
        filters.price === 'All' ||
        (filters.price === 'Under $2,000' && project.price < 2000) ||
        (filters.price === '$2,000 – $2,500' && project.price >= 2000 && project.price <= 2500) ||
        (filters.price === '$2,500+' && project.price > 2500);
      return matchesQuery && matchesCategory && matchesTech && matchesIndustry && matchesPrice;
    });

    return [...next].sort((a, b) => {
      if (filters.sort === 'Price: Low to High') return a.price - b.price;
      if (filters.sort === 'Price: High to Low') return b.price - a.price;
      if (filters.sort === 'Performance') return b.performance - a.performance;
      return b.addedAt - a.addedAt;
    });
  }, [filters, projects]);

  const isFiltered = JSON.stringify(filters) !== JSON.stringify(initialFilters);

  return (
    <section id="featured" className="relative scroll-mt-28 pt-28 pb-8 sm:pt-32">
      <div className="relative mx-auto max-w-wf px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 text-[10px] uppercase tracking-[0.3em] text-gray-500">Website Inventory</div>
            <h1 className="font-display italic text-5xl font-normal tracking-tight text-white sm:text-7xl">
              Featured collection.
            </h1>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-gray-500 lg:text-right">
            Explore launch-ready websites, dashboards, and custom web systems — all available to preview and book.
          </p>
        </div>

        <InventoryFilters filters={filters} onChange={setFilters} view={view} onViewChange={setView} />

        <div className="mt-6 flex items-center justify-between gap-4 border-b border-white/6 pb-4">
          <p className="text-sm text-gray-400">
            <span className="font-semibold text-white">{filteredProjects.length}</span> websites available
          </p>
          {isFiltered && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs text-gray-400 transition hover:text-white">
              <XIcon className="h-3.5 w-3.5" /> Clear filters
            </button>
          )}
        </div>

        {filteredProjects.length > 0 ? (
          <div
            className={`mt-6 ${view === 'grid' ? 'grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3' : 'space-y-4'}`}>
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} view={view} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl wf-glass px-6 py-20 text-center">
            <p className="font-display text-xl font-medium text-white">No websites match those filters.</p>
            <button type="button" onClick={resetFilters} className="mt-3 text-sm text-wfaccent hover:text-white">
              Reset inventory
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
