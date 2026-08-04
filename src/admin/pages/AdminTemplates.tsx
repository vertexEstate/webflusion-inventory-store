import React from 'react';
import { Link } from 'react-router-dom';
import { EditIcon, EyeOffIcon, RotateCcwIcon, Trash2Icon, CodeIcon } from 'lucide-react';
import { useTemplateStore } from '../templateStore';
import { projects as builtInProjects } from '../../data/inventory';
import { isCustomCodeTemplate } from '../templateStore';

export function AdminTemplates() {
  const getAllProjects = useTemplateStore((s) => s.getAllProjects);
  const customTemplates = useTemplateStore((s) => s.customTemplates);
  const hiddenBuiltInIds = useTemplateStore((s) => s.hiddenBuiltInIds);
  const deleteTemplate = useTemplateStore((s) => s.deleteTemplate);
  const hideBuiltIn = useTemplateStore((s) => s.hideBuiltIn);
  const restoreBuiltIn = useTemplateStore((s) => s.restoreBuiltIn);

  const live = getAllProjects();

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-white">Templates</h1>
          <p className="mt-2 text-sm text-gray-500">{live.length} live · {customTemplates.length} custom uploads</p>
        </div>
        <Link
          to="/admin/templates/new"
          className="bg-wfaccent px-5 py-2.5 text-[10px] font-semibold uppercase tracking-widest text-black hover:bg-yellow-400">
          + Add Template
        </Link>
      </div>

      <div className="mt-8 space-y-2">
        <h2 className="text-[10px] uppercase tracking-widest text-gray-500">Your custom templates</h2>
        {customTemplates.length === 0 ? (
          <p className="border border-[#1A1A1A] bg-[#050505] p-6 text-sm text-gray-500">
            No custom templates yet.{' '}
            <Link to="/admin/templates/new" className="text-wfaccent hover:underline">
              Add your first website →
            </Link>
          </p>
        ) : (
          customTemplates.map((t) => (
            <TemplateRow
              key={t.id}
              template={t}
              onDelete={() => {
                if (confirm(`Delete "${t.name}" from marketplace?`)) deleteTemplate(t.id);
              }}
            />
          ))
        )}
      </div>

      <div className="mt-10 space-y-2">
        <h2 className="text-[10px] uppercase tracking-widest text-gray-500">Built-in templates</h2>
        {builtInProjects.map((t) => {
          const hidden = hiddenBuiltInIds.includes(t.id);
          return (
            <div
              key={t.id}
              className={`flex flex-wrap items-center justify-between gap-3 border border-[#1A1A1A] bg-[#050505] px-4 py-3 ${hidden ? 'opacity-40' : ''}`}>
              <div className="flex items-center gap-3">
                <img src={t.preview} alt="" className="h-10 w-16 object-cover object-top" />
                <div>
                  <p className="text-sm text-white">{t.name}</p>
                  <p className="text-[9px] uppercase tracking-widest text-gray-600">
                    Built-in · {t.category} · ${t.price}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Link
                  to={`/project/${t.id}`}
                  target="_blank"
                  className="border border-[#222] px-3 py-1.5 text-[9px] uppercase tracking-widest text-gray-400 hover:text-white">
                  Preview
                </Link>
                {hidden ? (
                  <button
                    type="button"
                    onClick={() => restoreBuiltIn(t.id)}
                    className="flex items-center gap-1 border border-[#222] px-3 py-1.5 text-[9px] uppercase tracking-widest text-gray-400 hover:text-white">
                    <RotateCcwIcon className="h-3 w-3" /> Restore
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => hideBuiltIn(t.id)}
                    className="flex items-center gap-1 border border-[#222] px-3 py-1.5 text-[9px] uppercase tracking-widest text-gray-400 hover:text-white">
                    <EyeOffIcon className="h-3 w-3" /> Hide
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TemplateRow({
  template,
  onDelete,
}: {
  template: ReturnType<typeof useTemplateStore.getState>['customTemplates'][0];
  onDelete: () => void;
}) {
  const hasCode = isCustomCodeTemplate(template);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border border-[#1A1A1A] bg-[#050505] px-4 py-3">
      <div className="flex items-center gap-3">
        <img src={template.preview} alt="" className="h-10 w-16 object-cover object-top" />
        <div>
          <div className="flex items-center gap-2">
            <p className="text-sm text-white">{template.name}</p>
            {hasCode && (
              <span className="flex items-center gap-1 border border-wfaccent/30 bg-wfaccent/10 px-1.5 py-0.5 text-[8px] uppercase text-wfaccent">
                <CodeIcon className="h-2.5 w-2.5" /> Code
              </span>
            )}
          </div>
          <p className="text-[9px] uppercase tracking-widest text-gray-600">
            Custom · {template.category} · ${template.price}
          </p>
        </div>
      </div>
      <div className="flex gap-2">
        <Link
          to={`/project/${template.id}`}
          target="_blank"
          className="border border-[#222] px-3 py-1.5 text-[9px] uppercase tracking-widest text-gray-400 hover:text-white">
          Preview
        </Link>
        <Link
          to={`/admin/templates/${template.id}/edit`}
          className="flex items-center gap-1 border border-[#222] px-3 py-1.5 text-[9px] uppercase tracking-widest text-gray-400 hover:text-white">
          <EditIcon className="h-3 w-3" /> Edit
        </Link>
        <button
          type="button"
          onClick={onDelete}
          className="flex items-center gap-1 border border-red-900/50 px-3 py-1.5 text-[9px] uppercase tracking-widest text-red-400 hover:bg-red-950/30">
          <Trash2Icon className="h-3 w-3" /> Delete
        </button>
      </div>
    </div>
  );
}
