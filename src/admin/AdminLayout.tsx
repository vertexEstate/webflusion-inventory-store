import React from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboardIcon, LogOutIcon, PackageIcon, PlusIcon } from 'lucide-react';
import { useTemplateStore } from '../admin/templateStore';

const nav = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboardIcon },
  { to: '/admin/templates', label: 'Templates', icon: PackageIcon },
  { to: '/admin/templates/new', label: 'Add Template', icon: PlusIcon },
];

export function AdminLayout() {
  const logout = useTemplateStore((s) => s.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  return (
    <div className="flex min-h-screen bg-black text-gray-400">
      <aside className="fixed inset-y-0 left-0 z-40 flex w-56 flex-col border-r border-[#1A1A1A] bg-[#050505]">
        <div className="border-b border-[#1A1A1A] px-5 py-6">
          <Link to="/" className="font-display italic text-xl text-white">
            webflusion.
          </Link>
          <p className="mt-1 text-[9px] uppercase tracking-widest text-wfaccent">Template Admin</p>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2.5 text-[10px] uppercase tracking-widest transition-colors ${
                  isActive ? 'bg-wfaccent/10 text-wfaccent' : 'text-gray-500 hover:bg-[#0A0A0A] hover:text-white'
                }`
              }>
              <Icon className="h-3.5 w-3.5" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-[#1A1A1A] p-3">
          <Link
            to="/"
            className="mb-2 block px-3 py-2 text-[10px] uppercase tracking-widest text-gray-500 hover:text-white">
            View Marketplace →
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 px-3 py-2 text-[10px] uppercase tracking-widest text-gray-500 hover:text-white">
            <LogOutIcon className="h-3.5 w-3.5" /> Logout
          </button>
        </div>
      </aside>

      <main className="ml-56 flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
