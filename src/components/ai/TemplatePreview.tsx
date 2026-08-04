import React from 'react';
import { Project } from '../../data/inventory';
import { isCustomCodeTemplate } from '../../admin/templateStore';
import { getPreviewUrl } from '../../ai/projectDemo';
import { CustomCodePreview } from './CustomCodePreview';
import { LivePreviewFrame } from './LivePreviewFrame';
import { TemplateLivePreview } from './TemplateLivePreview';

interface TemplatePreviewProps {
  project: Project;
  height?: string;
  onRefresh?: () => void;
  previewKey?: number;
}

/** Renders custom HTML code or AI demo preview depending on template type */
export function TemplatePreview({ project, height, onRefresh, previewKey }: TemplatePreviewProps) {
  const url = getPreviewUrl(project);

  if (isCustomCodeTemplate(project)) {
    return (
      <LivePreviewFrame key={previewKey} url={url} onRefresh={onRefresh} height={height}>
        <div className="min-h-[600px]">
          <CustomCodePreview
            html={project.htmlContent!}
            css={project.cssContent}
            js={project.jsContent}
            title={project.name}
          />
        </div>
      </LivePreviewFrame>
    );
  }

  return (
    <TemplateLivePreview key={previewKey} project={project} onRefresh={onRefresh} height={height} />
  );
}
