import { Project } from '../data/inventory';

/** Resolve public folder or absolute URLs for Vite deployments */
export function assetUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalized = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${normalized}`;
}

const unsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/** Reliable fallbacks when local public assets fail to load */
export const PREVIEW_FALLBACKS: Record<string, string> = {
  saas: unsplash('photo-1551288049-bebda4e38f71'),
  ecommerce: unsplash('photo-1441986300917-64674bd600d8'),
  realEstate: unsplash('photo-1600596542815-ffad4c1539a9'),
  restaurant: unsplash('photo-1517248135467-4c7edcad34c4'),
  fintech: unsplash('photo-1554224155-6726b3ff858f'),
  healthcare: unsplash('photo-1519494026892-80bbd2d6fd0d'),
  education: unsplash('photo-1523050854058-8df90110c9f1'),
  portfolio: unsplash('photo-1497366216548-37526070297c'),
  travel: unsplash('photo-1488646953014-85cb44e25828'),
  default: unsplash('photo-1497366216548-37526070297c'),
};

const LOCAL_PREVIEWS: Record<string, string> = {
  saas: '/image.png',
  ecommerce: '/image-1.png',
  realEstate: '/a67ff3f3-046e-440a-b7bd-478296cad341.jpg',
  restaurant: '/ff377418-f03a-4979-9b3d-64c3c1ab57dc.jpg',
  fintech: '/82bcad1e-831e-4da8-8b08-b627958841d6.jpg',
  healthcare: '/883bceb2-2801-428e-a180-8725a0d4aec1.jpg',
  education: '/9feff28b-7b0a-424e-b9b7-0bb4de18111c.jpg',
  portfolio: '/image-2.png',
  travel: '/59ddbf49-b0da-40c6-978a-1fa7aabccc7e.jpg',
};

export function getPreviewFallbackForProject(project: Project): string {
  const entry = Object.entries(LOCAL_PREVIEWS).find(([, path]) => path === project.preview);
  const key = entry?.[0] ?? 'default';
  return PREVIEW_FALLBACKS[key] ?? PREVIEW_FALLBACKS.default;
}

export function resolveProjectPreview(project: Project): string {
  return assetUrl(project.preview || '/image.png');
}

export { LOCAL_PREVIEWS as previewAssets };
