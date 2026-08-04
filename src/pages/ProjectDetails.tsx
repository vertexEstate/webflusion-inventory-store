import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeftIcon, CalendarIcon, ExternalLinkIcon, SparklesIcon, CodeIcon } from 'lucide-react';
import { useProject } from '../admin/useProjects';
import { isCustomCodeTemplate } from '../admin/templateStore';
import { BrowserMockup } from '../components/BrowserMockup';
import { getPreviewFallbackForProject } from '../utils/images';
import { TemplatePreview } from '../components/ai/TemplatePreview';
import { DemoDisclaimerModal, DemoDisclaimerInline } from '../components/ai/DemoDisclaimer';
import { BookWebsiteButton } from '../components/BookWebsiteModal';

export function ProjectDetails() {
  const { id } = useParams();
  const project = useProject(id);
  const [previewKey, setPreviewKey] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
        <h1 className="font-display italic text-4xl text-white">Project not found.</h1>
        <Link to="/" className="mt-6 text-[10px] uppercase tracking-widest text-gray-400 hover:text-white">
          Return to Inventory
        </Link>
      </div>
    );
  }

  const scrollToPreview = () => {
    document.getElementById('live-preview')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mx-auto max-w-wf px-6 pt-32 pb-24">
      <DemoDisclaimerModal projectName={project.name} />
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-500 transition-colors hover:text-white">
        <ArrowLeftIcon className="h-3 w-3" /> Back to Inventory
      </Link>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <BrowserMockup
            src={project.preview}
            fallbackSrc={getPreviewFallbackForProject(project)}
            alt={project.name}
            url={`${project.id}.webflusion.app`}
            className="border border-[#1A1A1A]"
          />

          <div id="live-preview" className="mt-16 scroll-mt-32">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display italic text-3xl text-white">Live Preview.</h2>
                <p className="mt-2 text-sm text-gray-500">
                  Scroll through the full website — switch desktop, tablet, or mobile view.
                </p>
              </div>
              <Link
                to={`/project/${project.id}/personalize`}
                className="inline-flex items-center gap-2 bg-wfaccent px-4 py-2 text-[9px] font-semibold uppercase tracking-widest text-black transition-colors hover:bg-yellow-400">
                <SparklesIcon className="h-3 w-3" /> Personalize with AI
              </Link>
            </div>

            <DemoDisclaimerInline />

            <TemplatePreview
              key={previewKey}
              project={project}
              previewKey={previewKey}
              onRefresh={() => setPreviewKey((k) => k + 1)}
              height="min(75vh, 820px)"
            />

            <p className="mt-4 text-center text-[9px] uppercase tracking-widest text-gray-600">
              {isCustomCodeTemplate(project)
                ? 'Your uploaded website code · Live preview'
                : 'Demo content shown · Personalize with AI to replace with your business info'}
            </p>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="sticky top-32 border border-[#1A1A1A] bg-[#050505] p-8">
            <div className="mb-6 border-b border-[#1A1A1A] pb-6">
              <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-gray-500">
                {project.category} / {project.industry}
              </p>
              <h1 className="font-display text-4xl text-white">{project.name}</h1>
              {project.source === 'custom' && (
                <span className="mt-2 inline-flex items-center gap-1 border border-wfaccent/30 bg-wfaccent/10 px-2 py-0.5 text-[8px] uppercase tracking-widest text-wfaccent">
                  <CodeIcon className="h-3 w-3" /> Custom Upload
                </span>
              )}
            </div>

            <div className="mb-8 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-gray-500">License</span>
                <span className="text-xs text-white">{project.license}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-gray-500">Pages</span>
                <span className="text-xs text-white">{project.pages}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-gray-500">Performance</span>
                <span className="text-xs text-wfaccent">{project.performance}/100</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-gray-500">Status</span>
                <span className="text-xs text-white">{project.status}</span>
              </div>
            </div>

            <div className="mb-8">
              <p className="mb-3 text-[10px] uppercase tracking-widest text-gray-500">Technology Stack</p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#222] bg-[#0A0A0A] px-3 py-1.5 text-[9px] uppercase tracking-widest text-gray-400">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-8 border-t border-[#1A1A1A] pt-6">
              <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-gray-600">License price</p>
              <p className="font-display text-4xl text-white">${project.price.toLocaleString()}</p>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                to={`/project/${project.id}/personalize`}
                className="inline-flex w-full items-center justify-center gap-2 bg-wfaccent px-6 py-4 text-[10px] font-semibold uppercase tracking-widest text-black transition-colors hover:bg-yellow-400">
                <SparklesIcon className="h-4 w-4" /> Personalize with AI
              </Link>
              <button
                type="button"
                onClick={scrollToPreview}
                className="inline-flex w-full items-center justify-center gap-2 border border-[#222] bg-[#0A0A0A] px-6 py-4 text-[10px] uppercase tracking-widest text-white transition-colors hover:bg-[#111]">
                <ExternalLinkIcon className="h-4 w-4" /> View Live Preview
              </button>
              <BookWebsiteButton
                project={project}
                className="inline-flex w-full items-center justify-center gap-2 bg-white px-6 py-4 text-[10px] font-semibold uppercase tracking-widest text-black transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50">
                <CalendarIcon className="h-4 w-4" /> Book This Website
              </BookWebsiteButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
