import React from 'react';
import { motion } from 'framer-motion';
import { CalendarIcon, ChevronRightIcon, ExternalLinkIcon, FileTextIcon, GaugeIcon, SearchCheckIcon, SmartphoneIcon, SparklesIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Project } from '../data/inventory';
import { getPreviewFallbackForProject } from '../utils/images';
import { BookWebsiteLink } from './BookWebsiteModal';
import { BrowserMockup } from './BrowserMockup';

interface ProjectCardProps {
  project: Project;
  view?: 'grid' | 'list';
}

const statusStyles: Record<Project['status'], string> = {
  Available: 'border-white/20 text-white',
  Reserved: 'border-wfaccent/30 text-wfaccent',
  Sold: 'border-white/5 text-gray-500'
};

export function ProjectCard({ project, view = 'grid' }: ProjectCardProps) {
  const isList = view === 'list';

  return (
    <motion.article
      initial={{ opacity: 1, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.42 }}
      className={`group relative overflow-hidden bg-[#050505] border border-[#1A1A1A] p-4 transition-colors duration-500 hover:border-white/20 ${isList ? 'md:flex md:items-stretch md:gap-6' : ''}`}>
      
      <div className={`relative overflow-hidden border border-[#1A1A1A] ${isList ? 'md:w-[42%] md:flex-none' : ''}`}>
        <BrowserMockup
          src={project.preview}
          fallbackSrc={getPreviewFallbackForProject(project)}
          alt={`${project.name} website preview`}
          url={`${project.id}.webflusion.app`}
          className="transition-transform duration-700 group-hover:scale-[1.025]"
        />
      </div>

      <div className="relative flex min-w-0 flex-1 flex-col">
        <div className="mt-5 flex items-start justify-between gap-3 md:mt-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h3 className="truncate font-display text-2xl font-normal text-white">{project.name}</h3>
              <span className={`border px-2 py-1 text-[8px] uppercase tracking-widest ${statusStyles[project.status]}`}>{project.status}</span>
            </div>
            <p className="mt-2 text-[10px] uppercase tracking-widest text-gray-500">{project.category} <span className="px-1 text-[#333]">/</span> {project.industry}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 border border-[#1A1A1A] bg-[#0A0A0A] px-2.5 py-1.5 text-[10px] tracking-widest text-gray-300">
            <GaugeIcon className="h-3 w-3 text-wfaccent" /> {project.performance}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((tech) => <span key={tech} className="border border-[#1A1A1A] bg-[#0A0A0A] px-2 py-1 text-[9px] uppercase tracking-widest text-gray-400">{tech}</span>)}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1.5 border border-[#1A1A1A] bg-[#0A0A0A] px-2 py-1 text-[9px] uppercase tracking-widest text-gray-400"><SearchCheckIcon className="h-3 w-3" /> SEO Ready</span>
          <span className="inline-flex items-center gap-1.5 border border-[#1A1A1A] bg-[#0A0A0A] px-2 py-1 text-[9px] uppercase tracking-widest text-gray-400"><SmartphoneIcon className="h-3 w-3" /> Mobile</span>
          <span className="inline-flex items-center gap-1.5 border border-[#1A1A1A] bg-[#0A0A0A] px-2 py-1 text-[9px] uppercase tracking-widest text-gray-400"><FileTextIcon className="h-3 w-3" /> {project.pages} pages</span>
        </div>

        <div className="my-5 wf-divider" />
        <div className="mt-auto flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[9px] uppercase tracking-[0.2em] text-gray-600">License price</p>
            <p className="mt-1 font-display text-2xl font-normal text-white">${project.price.toLocaleString()}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to={`/project/${project.id}/personalize`} className="inline-flex items-center gap-1.5 bg-wfaccent px-4 py-2 text-[9px] font-semibold uppercase tracking-widest text-black transition-colors hover:bg-yellow-400">
              <SparklesIcon className="h-3 w-3" /> Personalize with AI
            </Link>
            <Link to={`/project/${project.id}`} className="inline-flex items-center gap-1.5 border border-[#222] bg-[#0A0A0A] px-4 py-2 text-[9px] uppercase tracking-widest text-gray-300 transition-colors hover:bg-[#111] hover:text-white"><ExternalLinkIcon className="h-3 w-3" /> Demo</Link>
            <Link to={`/project/${project.id}`} className="inline-flex items-center gap-1.5 border border-[#222] bg-[#0A0A0A] px-4 py-2 text-[9px] uppercase tracking-widest text-gray-300 transition-colors hover:bg-[#111] hover:text-white">Details <ChevronRightIcon className="h-3 w-3" /></Link>
            <BookWebsiteLink
              project={project}
              className={`inline-flex items-center gap-1.5 bg-white px-5 py-2 text-[9px] font-semibold uppercase tracking-widest text-black transition-colors hover:bg-gray-200 ${project.status === 'Sold' ? 'pointer-events-none opacity-40' : ''}`}>
              <CalendarIcon className="h-3 w-3" /> Book
            </BookWebsiteLink>
          </div>
        </div>
      </div>
    </motion.article>);

}