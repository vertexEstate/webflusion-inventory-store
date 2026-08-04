import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { LockIcon } from 'lucide-react';
import { useTemplateStore } from './templateStore';

export function AdminLoginPage() {
  const authed = useTemplateStore((s) => s.adminAuthed);
  const login = useTemplateStore((s) => s.login);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  if (authed) return <Navigate to="/admin/dashboard" replace />;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      navigate('/admin/dashboard');
    } else {
      setError('Incorrect password');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-4">
      <div className="w-full max-w-md border border-[#1A1A1A] bg-[#050505] p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center border border-wfaccent/30 bg-wfaccent/10">
            <LockIcon className="h-5 w-5 text-wfaccent" />
          </div>
          <div>
            <h1 className="font-display text-2xl text-white">Template Admin</h1>
            <p className="text-[10px] uppercase tracking-widest text-gray-500">Separate management system</p>
          </div>
        </div>

        <p className="mb-6 text-sm text-gray-500">
          Add, edit, and remove website templates. Paste your HTML/CSS/JS code and it appears automatically in the
          marketplace.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-[9px] uppercase tracking-widest text-gray-500">Admin password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#1A1A1A] bg-[#0A0A0A] px-4 py-3 text-sm text-white outline-none focus:border-white/30"
              placeholder="Enter admin password"
              autoFocus
            />
          </div>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button
            type="submit"
            className="w-full bg-white py-3 text-[10px] font-semibold uppercase tracking-widest text-black hover:bg-gray-200">
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-[9px] text-gray-600">Default password: webflusion</p>
      </div>
    </div>
  );
}

export function AdminAuthGate({ children }: { children: React.ReactNode }) {
  const authed = useTemplateStore((s) => s.adminAuthed);
  if (!authed) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}
