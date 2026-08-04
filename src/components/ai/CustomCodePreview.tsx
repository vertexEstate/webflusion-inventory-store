import React, { useMemo } from 'react';
import { buildPreviewDocument } from '../../admin/templateStore';

interface CustomCodePreviewProps {
  html: string;
  css?: string;
  js?: string;
  className?: string;
  title?: string;
}

export function CustomCodePreview({ html, css = '', js = '', className = '', title = 'Template preview' }: CustomCodePreviewProps) {
  const srcDoc = useMemo(() => buildPreviewDocument(html, css, js), [html, css, js]);

  return (
    <iframe
      title={title}
      srcDoc={srcDoc}
      sandbox="allow-scripts allow-same-origin"
      className={`h-full w-full border-0 bg-white ${className}`}
    />
  );
}
