import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { WandSparklesIcon } from 'lucide-react';
import { industries, Project, technologies } from '../data/inventory';
import { useProjects } from '../admin/useProjects';
import { filterLink, sectionLink } from '../context/HomeFilterContext';
import { GeneralBookModal } from './BookWebsiteModal';
import { ProjectCard } from './ProjectCard';
import { InventoryShelf } from './InventoryShelf';

function pickProjects(projects: Project[], count: number, offset = 0) {
  const sorted = [...projects].sort((a, b) => b.addedAt - a.addedAt);
  const slice = sorted.slice(offset, offset + count);
  if (slice.length >= count) return slice;
  return sorted.slice(0, count);
}

export function MarketplaceCollections() {
  const projects = useProjects();
  const latest = useMemo(() => pickProjects(projects, 3, 0), [projects]);
  const recentlyAdded = useMemo(() => pickProjects(projects, 3, 3), [projects]);
  const popular = useMemo(() => projects.filter((p) => p.popular).slice(0, 3), [projects]);
  const deploy = useMemo(() => projects.filter((p) => p.status === 'Available').slice(0, 3), [projects]);
  const custom = useMemo(() => projects.filter((p) => p.license === 'Custom').slice(0, 3), [projects]);

  return (
    <div className="relative mx-auto max-w-wf px-6 pb-8">
      <InventoryShelf id="latest" title="Latest Inventory" detail="Newly released builds, ready for a closer look." projects={latest} />
      <InventoryShelf id="recent" title="Recently Added" detail="Fresh additions to the marketplace this week." projects={recentlyAdded} />
      <InventoryShelf id="popular" title="Popular This Week" detail="The most viewed, saved, and booked web experiences." projects={popular} />

      <section id="industries" className="scroll-mt-28 py-12 sm:py-16">
        <div className="border border-[#1A1A1A] bg-[#050505] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1A1A1A] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-gray-500">Explore inventory</p>
              <h2 className="mt-2 font-display italic text-3xl font-normal text-white">Industries.</h2>
            </div>
            <p className="text-xs text-gray-500">Click an industry to filter the full inventory.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {industries.map((industry) => (
              <Link
                key={industry}
                to={filterLink({ industry })}
                className="border border-[#222] bg-[#0A0A0A] px-4 py-2 text-[10px] uppercase tracking-widest text-gray-400 transition hover:border-white/30 hover:text-white">
                {industry}
              </Link>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {projects
              .filter((project) => ['Finance', 'Healthcare', 'Travel'].includes(project.industry))
              .slice(0, 3)
              .map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
          </div>
        </div>
      </section>

      <section id="technology" className="scroll-mt-28 py-12 sm:py-16">
        <div className="border border-[#1A1A1A] bg-[#050505] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1A1A1A] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-gray-500">Build system</p>
              <h2 className="mt-2 font-display italic text-3xl font-normal text-white">Technology Filters.</h2>
            </div>
            <Link to={sectionLink('featured')} className="text-[10px] uppercase tracking-widest text-gray-400 transition hover:text-white">
              Open full inventory ↑
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <Link
                key={technology}
                to={filterLink({ technology })}
                className="border border-[#222] bg-[#0A0A0A] px-4 py-2 text-[10px] uppercase tracking-widest text-gray-400 transition hover:border-white/30 hover:text-white">
                {technology}
              </Link>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {projects
              .filter((project) => project.stack.includes('Next.js') || project.stack.includes('React'))
              .slice(0, 3)
              .map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
          </div>
        </div>
      </section>

      <InventoryShelf id="deploy" title="Ready to Deploy" detail="Available today, structured for a fast handoff and launch." projects={deploy} />

      <section id="custom" className="scroll-mt-28 py-12 sm:py-16">
        <div className="border border-[#1A1A1A] bg-[#050505] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1A1A1A] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-gray-500">Made for adaptation</p>
              <h2 className="mt-2 font-display italic text-3xl font-normal text-white">Custom Development.</h2>
            </div>
            <GeneralBookModal
              trigger={
                <span className="text-[10px] uppercase tracking-widest text-wfaccent hover:underline">
                  Book a custom build →
                </span>
              }
            />
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {custom.length > 0 ? (
              custom.map((project) => <ProjectCard key={project.id} project={project} />)
            ) : (
              <p className="col-span-full text-sm text-gray-500">No custom license templates available right now.</p>
            )}
          </div>
        </div>
      </section>

      <section id="solutions" className="scroll-mt-28 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border border-[#1A1A1A] bg-[#050505] p-6">
          <div className="flex items-center gap-3">
            <WandSparklesIcon className="h-5 w-5 text-wfaccent" />
            <p className="text-sm text-gray-400">Every template supports AI personalization before purchase.</p>
          </div>
          <Link to={sectionLink('featured')} className="text-[10px] uppercase tracking-widest text-white hover:text-wfaccent">
            Try a demo →
          </Link>
        </div>
      </section>
    </div>
  );
}
