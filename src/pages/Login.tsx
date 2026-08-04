import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogoImage } from '../components/BrowserMockup';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setMessage('Please enter your email.');
      return;
    }
    setMessage('Thanks! Buyer accounts are coming soon. Browse templates or contact us to get started.');
    setTimeout(() => navigate('/'), 2500);
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center px-6 py-24">
      <div className="w-full max-w-md border border-[#1A1A1A] bg-[#050505] p-10 sm:p-14">
        <div className="mb-10 text-center">
          <LogoImage className="mx-auto mb-6 h-12 w-12 object-contain" alt="Webflusion Logo" />
          <h1 className="font-display italic text-3xl text-white">Welcome back.</h1>
          <p className="mt-3 text-[10px] uppercase tracking-widest text-gray-500">Sign in to your account</p>
        </div>

        {message && (
          <p className="mb-6 border border-wfaccent/20 bg-wfaccent/5 p-4 text-sm text-gray-300">{message}</p>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-[9px] uppercase tracking-widest text-gray-500">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#222] bg-[#0A0A0A] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-white/40"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label className="mb-2 block text-[9px] uppercase tracking-widest text-gray-500">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#222] bg-[#0A0A0A] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-white/40"
              placeholder="••••••••"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" className="accent-white" />
              <span className="text-[10px] uppercase tracking-widest text-gray-500">Remember me</span>
            </label>
            <a href="mailto:webflusion@gmail.com?subject=Password Reset" className="text-[10px] uppercase tracking-widest text-gray-400 transition-colors hover:text-white">
              Forgot password?
            </a>
          </div>

          <button type="submit" className="mt-4 w-full bg-white px-6 py-4 text-[10px] font-semibold uppercase tracking-widest text-black transition-colors hover:bg-gray-200">
            Sign In
          </button>
        </form>

        <div className="mt-8 border-t border-[#1A1A1A] pt-8 text-center">
          <p className="text-[10px] uppercase tracking-widest text-gray-500">
            Don't have an account?{' '}
            <a href="mailto:webflusion@gmail.com?subject=New Account Inquiry" className="ml-1 text-white hover:underline">
              Contact Us
            </a>
          </p>
          <Link to="/" className="mt-4 inline-block text-[10px] uppercase tracking-widest text-wfaccent hover:underline">
            Browse templates instead →
          </Link>
        </div>
      </div>
    </div>
  );
}
