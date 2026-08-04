import React from 'react';
import { Link } from 'react-router-dom';
import { PackageIcon, PlusIcon, CalendarIcon } from 'lucide-react';
import { useTemplateStore } from '../templateStore';
import { projects as builtInProjects } from '../../data/inventory';
import { useBookingRecordsStore } from '../../booking/store';

export function AdminDashboard() {
  const getAllProjects = useTemplateStore((s) => s.getAllProjects);
  const customTemplates = useTemplateStore((s) => s.customTemplates);
  const hiddenBuiltInIds = useTemplateStore((s) => s.hiddenBuiltInIds);
  const bookings = useBookingRecordsStore((s) => s.records);

  const all = getAllProjects();
  const customCount = customTemplates.length;
  const hiddenCount = hiddenBuiltInIds.length;

  return (
    <div>
      <h1 className="font-display text-3xl text-white">Dashboard</h1>
      <p className="mt-2 text-sm text-gray-500">Manage your website template inventory separately from the storefront.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-4">
        <StatCard label="Live Templates" value={all.length} />
        <StatCard label="Your Uploads" value={customCount} accent />
        <StatCard label="Hidden Built-in" value={hiddenCount} />
        <StatCard label="Bookings" value={bookings.length} accent />
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link
          to="/admin/templates/new"
          className="flex items-center gap-4 border border-[#1A1A1A] bg-[#050505] p-6 transition-colors hover:border-wfaccent/30">
          <PlusIcon className="h-8 w-8 text-wfaccent" />
          <div>
            <p className="text-white">Add New Template</p>
            <p className="mt-1 text-xs text-gray-500">Paste HTML/CSS/JS — auto appears in marketplace</p>
          </div>
        </Link>
        <Link
          to="/admin/templates"
          className="flex items-center gap-4 border border-[#1A1A1A] bg-[#050505] p-6 transition-colors hover:border-white/20">
          <PackageIcon className="h-8 w-8 text-gray-400" />
          <div>
            <p className="text-white">Manage Templates</p>
            <p className="mt-1 text-xs text-gray-500">Edit, hide, or delete templates</p>
          </div>
        </Link>
      </div>

      {bookings.length > 0 && (
        <div className="mt-10 border border-[#1A1A1A] bg-[#050505] p-6">
          <div className="flex items-center gap-2">
            <CalendarIcon className="h-4 w-4 text-wfaccent" />
            <h2 className="text-[10px] uppercase tracking-widest text-gray-500">Recent bookings</h2>
          </div>
          <div className="mt-4 space-y-3">
            {bookings.slice(0, 5).map((b) => (
              <div key={b.id} className="flex flex-wrap items-center justify-between gap-2 border border-[#1A1A1A] bg-[#0A0A0A] px-4 py-3 text-sm">
                <div>
                  <p className="text-white">{b.answers.fullName} · {b.templateName ?? 'Custom'}</p>
                  <p className="text-xs text-gray-500">{b.answers.phone} · {b.answers.email}</p>
                </div>
                <div className="text-right text-xs">
                  <p className="font-mono text-wfaccent">{b.id}</p>
                  <p className="text-gray-600">{b.smsSent ? 'SMS sent' : 'SMS queued'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 border border-[#1A1A1A] bg-[#050505] p-6">
        <h2 className="text-[10px] uppercase tracking-widest text-gray-500">Quick guide</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-gray-400">
          <li>Go to <strong className="text-white">Add Template</strong> and fill in name, price, category.</li>
          <li>Paste your full website HTML in the code box (CSS & JS optional).</li>
          <li>Click <strong className="text-white">Save</strong> — template instantly appears on the marketplace.</li>
          <li>Use <strong className="text-white">Manage Templates</strong> to edit or remove any template.</li>
        </ol>
        <p className="mt-4 text-xs text-gray-600">
          Built-in templates: {builtInProjects.length} · You can hide built-in ones without deleting your uploads.
        </p>
      </div>
    </div>
  );
}

function StatCard({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className="border border-[#1A1A1A] bg-[#050505] p-6">
      <p className="text-[10px] uppercase tracking-widest text-gray-500">{label}</p>
      <p className={`mt-2 font-display text-4xl ${accent ? 'text-wfaccent' : 'text-white'}`}>{value}</p>
    </div>
  );
}
