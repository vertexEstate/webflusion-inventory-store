import { useMemo } from 'react';
import { useTemplateStore } from '../admin/templateStore';

export function useProjects() {
  const customTemplates = useTemplateStore((s) => s.customTemplates);
  const hiddenBuiltInIds = useTemplateStore((s) => s.hiddenBuiltInIds);
  const getAllProjects = useTemplateStore((s) => s.getAllProjects);

  return useMemo(() => getAllProjects(), [customTemplates, hiddenBuiltInIds, getAllProjects]);
}

export function useProject(id: string | undefined) {
  const getProjectById = useTemplateStore((s) => s.getProjectById);
  const customTemplates = useTemplateStore((s) => s.customTemplates);
  const hiddenBuiltInIds = useTemplateStore((s) => s.hiddenBuiltInIds);

  return useMemo(
    () => (id ? getProjectById(id) : undefined),
    [id, getProjectById, customTemplates, hiddenBuiltInIds]
  );
}
