import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Project, projects as builtInProjects } from '../data/inventory';

export type CustomTemplateInput = Omit<Project, 'addedAt' | 'source'> & {
  id?: string;
};

interface TemplateAdminState {
  customTemplates: Project[];
  hiddenBuiltInIds: string[];
  adminAuthed: boolean;
  addTemplate: (input: CustomTemplateInput) => Project;
  updateTemplate: (id: string, input: Partial<CustomTemplateInput>) => void;
  deleteTemplate: (id: string) => void;
  hideBuiltIn: (id: string) => void;
  restoreBuiltIn: (id: string) => void;
  getAllProjects: () => Project[];
  getProjectById: (id: string) => Project | undefined;
  login: (password: string) => boolean;
  logout: () => void;
}

const ADMIN_PASSWORD = 'webflusion';

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
}

function uniqueId(name: string, existing: string[]) {
  let base = slugify(name) || `template-${Date.now()}`;
  let id = base;
  let n = 1;
  while (existing.includes(id)) {
    id = `${base}-${n++}`;
  }
  return id;
}

export const useTemplateStore = create<TemplateAdminState>()(
  persist(
    (set, get) => ({
      customTemplates: [],
      hiddenBuiltInIds: [],
      adminAuthed: false,

      getAllProjects() {
        const { customTemplates, hiddenBuiltInIds } = get();
        const visibleBuiltIn = builtInProjects
          .filter((p) => !hiddenBuiltInIds.includes(p.id))
          .map((p) => ({ ...p, source: 'built-in' as const }));
        const custom = customTemplates.map((p) => ({ ...p, source: 'custom' as const }));
        return [...custom, ...visibleBuiltIn].sort((a, b) => b.addedAt - a.addedAt);
      },

      getProjectById(id) {
        return get().getAllProjects().find((p) => p.id === id);
      },

      addTemplate(input) {
        const existingIds = get().getAllProjects().map((p) => p.id);
        const id = input.id ? input.id : uniqueId(input.name, existingIds);
        const template: Project = {
          ...input,
          id,
          addedAt: Date.now(),
          source: 'custom',
          performance: input.performance ?? 95,
          status: input.status ?? 'Available',
          license: input.license ?? 'Custom',
          preview: input.preview || '/image.png',
        };
        set((s) => ({ customTemplates: [template, ...s.customTemplates] }));
        return template;
      },

      updateTemplate(id, input) {
        set((s) => ({
          customTemplates: s.customTemplates.map((t) => (t.id === id ? { ...t, ...input, id } : t)),
        }));
      },

      deleteTemplate(id) {
        set((s) => ({
          customTemplates: s.customTemplates.filter((t) => t.id !== id),
        }));
      },

      hideBuiltIn(id) {
        set((s) => ({
          hiddenBuiltInIds: s.hiddenBuiltInIds.includes(id) ? s.hiddenBuiltInIds : [...s.hiddenBuiltInIds, id],
        }));
      },

      restoreBuiltIn(id) {
        set((s) => ({
          hiddenBuiltInIds: s.hiddenBuiltInIds.filter((hid) => hid !== id),
        }));
      },

      login(password) {
        const ok = password === ADMIN_PASSWORD;
        if (ok) set({ adminAuthed: true });
        return ok;
      },

      logout() {
        set({ adminAuthed: false });
      },
    }),
    {
      name: 'webflusion-template-admin',
      partialize: (s) => ({
        customTemplates: s.customTemplates,
        hiddenBuiltInIds: s.hiddenBuiltInIds,
        adminAuthed: s.adminAuthed,
      }),
    }
  )
);

export function buildPreviewDocument(html: string, css = '', js = '') {
  const hasDoctype = /<!doctype/i.test(html);
  if (hasDoctype) return html;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>${css}</style>
</head>
<body>
${html}
<script>${js}<\/script>
</body>
</html>`;
}

export function isCustomCodeTemplate(project: Project) {
  return Boolean(project.htmlContent?.trim());
}
