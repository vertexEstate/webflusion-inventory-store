import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { SaveIcon } from 'lucide-react';
import { categories, industries } from '../../data/inventory';
import { useTemplateStore, CustomTemplateInput } from '../templateStore';
import { CustomCodePreview } from '../../components/ai/CustomCodePreview';
import { LivePreviewFrame } from '../../components/ai/LivePreviewFrame';

const DEFAULT_HTML = `<header style="padding:2rem;text-align:center;background:#111;color:#fff;">
  <h1>Your Business Name</h1>
  <p style="color:#aaa;margin-top:0.5rem;">Your tagline goes here</p>
  <button style="margin-top:1.5rem;padding:0.75rem 1.5rem;background:#EAB308;color:#000;border:none;font-weight:bold;cursor:pointer;">
    Get Started
  </button>
</header>
<section style="padding:3rem 2rem;max-width:800px;margin:0 auto;">
  <h2>About Us</h2>
  <p style="color:#555;line-height:1.7;margin-top:1rem;">Write your business description here. This is your custom website template.</p>
</section>
<footer style="padding:2rem;text-align:center;background:#f5f5f5;color:#888;font-size:0.875rem;">
  © 2026 Your Business. Built with Webflusion.
</footer>`;

export function AdminTemplateForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const customTemplates = useTemplateStore((s) => s.customTemplates);
  const addTemplate = useTemplateStore((s) => s.addTemplate);
  const updateTemplate = useTemplateStore((s) => s.updateTemplate);

  const existing = isEdit ? customTemplates.find((t) => t.id === id) : undefined;

  const [form, setForm] = useState<CustomTemplateInput>(() =>
    existing
      ? { ...existing }
      : {
          name: '',
          category: categories[0],
          industry: industries[0],
          preview: '/image.png',
          stack: ['HTML', 'CSS'],
          performance: 95,
          price: 1500,
          pages: 5,
          status: 'Available',
          license: 'Custom',
          featured: false,
          popular: false,
          htmlContent: DEFAULT_HTML,
          cssContent: '',
          jsContent: '',
        }
  );

  const set = (key: keyof CustomTemplateInput, value: unknown) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const previewUrl = useMemo(
    () => (form.name ? `${form.name.toLowerCase().replace(/\s+/g, '-')}.webflusion.app` : 'preview.webflusion.app'),
    [form.name]
  );

  const handleSave = () => {
    if (!form.name.trim()) {
      alert('Template name is required');
      return;
    }
    if (!form.htmlContent?.trim()) {
      alert('HTML code is required');
      return;
    }
    if (isEdit && id) {
      updateTemplate(id, form);
    } else {
      addTemplate(form);
    }
    navigate('/admin/templates');
  };

  if (isEdit && !existing) {
    return <p className="text-gray-500">Template not found. Built-in templates cannot be edited here.</p>;
  }

  return (
    <div>
      <h1 className="font-display text-3xl text-white">{isEdit ? 'Edit Template' : 'Add New Template'}</h1>
      <p className="mt-2 text-sm text-gray-500">Paste your website code — it will appear live in the marketplace instantly.</p>

      <div className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-2">
        {/* Form */}
        <div className="space-y-5">
          <Field label="Template name *">
            <input
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              className={inputClass}
              placeholder="e.g. Luxe Realty Pro"
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Category">
              <select value={form.category} onChange={(e) => set('category', e.target.value)} className={inputClass}>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Industry">
              <select value={form.industry} onChange={(e) => set('industry', e.target.value)} className={inputClass}>
                {industries.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <Field label="Price ($)">
              <input
                type="number"
                value={form.price}
                onChange={(e) => set('price', Number(e.target.value))}
                className={inputClass}
              />
            </Field>
            <Field label="Pages">
              <input
                type="number"
                value={form.pages}
                onChange={(e) => set('pages', Number(e.target.value))}
                className={inputClass}
              />
            </Field>
            <Field label="Performance">
              <input
                type="number"
                min={0}
                max={100}
                value={form.performance}
                onChange={(e) => set('performance', Number(e.target.value))}
                className={inputClass}
              />
            </Field>
          </div>

          <Field label="Tech stack (comma separated)">
            <input
              value={form.stack?.join(', ')}
              onChange={(e) =>
                set(
                  'stack',
                  e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                )
              }
              className={inputClass}
              placeholder="HTML, CSS, JavaScript"
            />
          </Field>

          <Field label="Thumbnail image URL">
            <input
              value={form.preview}
              onChange={(e) => set('preview', e.target.value)}
              className={inputClass}
              placeholder="/image.png or https://..."
            />
          </Field>

          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 text-xs text-gray-400">
              <input type="checkbox" checked={form.featured} onChange={(e) => set('featured', e.target.checked)} />
              Featured
            </label>
            <label className="flex items-center gap-2 text-xs text-gray-400">
              <input type="checkbox" checked={form.popular} onChange={(e) => set('popular', e.target.checked)} />
              Popular
            </label>
          </div>

          <Field label="HTML code *">
            <textarea
              value={form.htmlContent ?? ''}
              onChange={(e) => set('htmlContent', e.target.value)}
              className={`${inputClass} min-h-[200px] font-mono text-xs`}
              placeholder="<div>Your website HTML...</div>"
              spellCheck={false}
            />
          </Field>

          <Field label="CSS (optional)">
            <textarea
              value={form.cssContent ?? ''}
              onChange={(e) => set('cssContent', e.target.value)}
              className={`${inputClass} min-h-[100px] font-mono text-xs`}
              placeholder="body { margin: 0; }"
              spellCheck={false}
            />
          </Field>

          <Field label="JavaScript (optional)">
            <textarea
              value={form.jsContent ?? ''}
              onChange={(e) => set('jsContent', e.target.value)}
              className={`${inputClass} min-h-[80px] font-mono text-xs`}
              placeholder="console.log('Hello');"
              spellCheck={false}
            />
          </Field>

          <button
            type="button"
            onClick={handleSave}
            className="flex w-full items-center justify-center gap-2 bg-white py-3 text-[10px] font-semibold uppercase tracking-widest text-black hover:bg-gray-200">
            <SaveIcon className="h-4 w-4" /> {isEdit ? 'Update Template' : 'Save & Publish to Marketplace'}
          </button>
        </div>

        {/* Live code preview */}
        <div className="xl:sticky xl:top-8 xl:self-start">
          <p className="mb-3 text-[10px] uppercase tracking-widest text-gray-500">Live code preview</p>
          <LivePreviewFrame url={previewUrl} height="min(70vh, 700px)">
            <div className="h-[600px]">
              <CustomCodePreview
                html={form.htmlContent || DEFAULT_HTML}
                css={form.cssContent}
                js={form.jsContent}
              />
            </div>
          </LivePreviewFrame>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-[9px] uppercase tracking-widest text-gray-500">{label}</label>
      {children}
    </div>
  );
}

const inputClass =
  'w-full border border-[#1A1A1A] bg-[#0A0A0A] px-3 py-2.5 text-sm text-white outline-none focus:border-white/30';
