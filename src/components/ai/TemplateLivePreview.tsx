import React, { useMemo } from 'react';
import { Project } from '../../data/inventory';
import { generateContent } from '../../ai/contentGenerator';
import { getDemoAnswersForProject, getPreviewUrl } from '../../ai/projectDemo';
import { defaultDesign } from '../../ai/types';
import { LivePreviewFrame } from './LivePreviewFrame';
import { ThemedLivePreview } from './ThemedLivePreview';

interface TemplateLivePreviewProps {
  project: Project;
  answers?: ReturnType<typeof getDemoAnswersForProject>;
  design?: typeof defaultDesign;
  onRefresh?: () => void;
  height?: string;
  className?: string;
}

export function TemplateLivePreview({
  project,
  answers: customAnswers,
  design = defaultDesign,
  onRefresh,
  height,
  className,
}: TemplateLivePreviewProps) {
  const answers = useMemo(
    () => customAnswers ?? getDemoAnswersForProject(project),
    [project, customAnswers]
  );
  const content = useMemo(() => generateContent(answers), [answers]);

  return (
    <LivePreviewFrame
      url={getPreviewUrl(project)}
      onRefresh={onRefresh}
      height={height}
      className={className}>
      <ThemedLivePreview answers={answers} content={content} design={design} />
    </LivePreviewFrame>
  );
}
