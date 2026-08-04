import React from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { CursorSpotlight } from './components/CursorSpotlight';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { ProjectDetails } from './pages/ProjectDetails';
import { AIPersonalize } from './pages/AIPersonalize';
import { BookWebsite } from './pages/BookWebsite';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { AdminLayout } from './admin/AdminLayout';
import { AdminAuthGate, AdminLoginPage } from './admin/AdminLogin';
import { AdminDashboard } from './admin/pages/AdminDashboard';
import { AdminTemplates } from './admin/pages/AdminTemplates';
import { AdminTemplateForm } from './admin/pages/AdminTemplateForm';

function MarketplaceShell() {
  const { pathname } = useLocation();
  const isStudio = pathname.includes('/personalize') || pathname.includes('/book');

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-black text-gray-400">
      {!isStudio && <CursorSpotlight />}
      {!isStudio && <Navbar />}
      <main className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
          <Route path="/project/:id/personalize" element={<AIPersonalize />} />
          <Route path="/project/:id/book" element={<BookWebsite />} />
          <Route path="/book" element={<BookWebsite />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
        </Routes>
      </main>
      {!isStudio && <Footer />}
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Separate admin system */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route
          path="/admin"
          element={
            <AdminAuthGate>
              <AdminLayout />
            </AdminAuthGate>
          }>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="templates" element={<AdminTemplates />} />
          <Route path="templates/new" element={<AdminTemplateForm />} />
          <Route path="templates/:id/edit" element={<AdminTemplateForm />} />
        </Route>

        {/* Public marketplace */}
        <Route path="/*" element={<MarketplaceShell />} />
      </Routes>
    </BrowserRouter>
  );
}
