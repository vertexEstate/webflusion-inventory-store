import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { Project } from '../data/inventory';
import { sectionLink } from '../context/HomeFilterContext';
import { ProjectCard } from './ProjectCard';

interface InventoryShelfProps {
  id: string;
  title: string;
  detail: string;
  projects: Project[];
}

export function InventoryShelf({ id, title, detail, projects }: InventoryShelfProps) {
  return (
    <section id={id} className="scroll-mt-28 py-12 sm:py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#1A1A1A] pb-4">
        <div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-gray-500">Curated inventory</p>
          <h2 className="mt-2 font-display italic text-3xl font-normal text-white">{title}.</h2>
          <p className="mt-2 text-xs text-gray-500">{detail}</p>
        </div>
        <Link to={sectionLink('featured')} className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-400 transition hover:text-white">
          Browse all <ArrowRightIcon className="h-3 w-3 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-500">No templates in this collection right now. Browse the full inventory above.</p>
      )}
    </section>);

}