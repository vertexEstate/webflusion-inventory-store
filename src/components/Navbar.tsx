import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MenuIcon, XIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GeneralBookModal } from './BookWebsiteModal';
import { NavHashLink } from './NavHashLink';
import { LogoImage } from './BrowserMockup';

const links = [
{ label: 'Inventory', href: '/#featured' },
{ label: 'Latest', href: '/#latest' },
{ label: 'Popular', href: '/#popular' },
{ label: 'Custom Builds', href: '/#custom' }];


export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      
      <nav
        className={`mx-auto flex w-full max-w-wf items-center justify-between px-4 py-4 transition-all duration-500 sm:px-6 ${
        scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'}`
        }>
        
        <Link to="/" className="flex items-center gap-3">
          <LogoImage className="h-6 w-6 object-contain" />
          <span className="font-display italic text-2xl tracking-wide text-white">
            webflusion.
          </span>
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <NavHashLink
              key={link.label}
              to={link.href}
              className="text-[10px] uppercase tracking-[0.2em] text-gray-400 transition-colors hover:text-white">
              {link.label}
            </NavHashLink>
          ))}
        </div>

        <div className="hidden items-center gap-6 md:flex">
          <Link
            to="/login"
            className="text-[10px] uppercase tracking-[0.2em] font-medium text-gray-400 transition-colors hover:text-white">
            Sign in
          </Link>
          <GeneralBookModal
            trigger={
              <span className="bg-white px-6 py-3 text-[10px] uppercase tracking-[0.2em] font-semibold text-black transition-colors hover:bg-gray-200">
                Book a Website
              </span>
            }
          />
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-lg p-2 text-gray-300 md:hidden"
          aria-label="Toggle menu">
          
          {open ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </nav>

      {open &&
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-20 left-4 right-4 border border-[#1A1A1A] bg-[#050505] p-4 md:hidden">
        
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <NavHashLink
                key={link.label}
                to={link.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2 text-[10px] uppercase tracking-widest text-gray-300 hover:bg-white/5 hover:text-white">
                {link.label}
              </NavHashLink>
            ))}
            <Link to="/login" onClick={() => setOpen(false)} className="px-3 py-2 text-[10px] uppercase tracking-widest text-gray-300 hover:bg-white/5 hover:text-white">
              Sign In
            </Link>
            <GeneralBookModal
              trigger={
                <span
                  onClick={() => setOpen(false)}
                  className="mt-2 block bg-white px-4 py-3 text-center text-[10px] uppercase tracking-widest font-semibold text-black">
                  Book a Website
                </span>
              }
            />
          </div>
        </motion.div>
      }
    </motion.header>);

}