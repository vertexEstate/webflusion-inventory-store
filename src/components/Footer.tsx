import React from 'react';
import { Link } from 'react-router-dom';
import { GithubIcon, TwitterIcon, LinkedinIcon, DribbbleIcon } from 'lucide-react';
import { filterLink, sectionLink } from '../context/HomeFilterContext';
import { LogoImage } from './BrowserMockup';

const footerLinks = {
  Browse: [
    { label: 'Featured Websites', href: sectionLink('featured') },
    { label: 'Latest Inventory', href: sectionLink('latest') },
    { label: 'Popular This Week', href: sectionLink('popular') },
    { label: 'Ready to Deploy', href: sectionLink('deploy') },
  ],
  Solutions: [
    { label: 'AI SaaS', href: filterLink({ industry: 'AI SaaS' }) },
    { label: 'Ecommerce', href: filterLink({ industry: 'Ecommerce' }) },
    { label: 'Dashboards', href: filterLink({ category: 'Dashboard' }) },
    { label: 'Portfolios', href: filterLink({ category: 'Portfolio' }) },
  ],
  'For Buyers': [
    { label: 'How it works', href: sectionLink('how-it-works') },
    { label: 'Custom Builds', href: sectionLink('custom') },
    { label: 'License guide', href: sectionLink('license-guide') },
    { label: 'Support', href: sectionLink('support') },
  ],
  Resources: [
    { label: 'Technology', href: sectionLink('technology') },
    { label: 'Industries', href: sectionLink('industries') },
    { label: 'Contact', href: 'mailto:webflusion@gmail.com' },
    { label: 'Template Admin', href: '/admin/login' },
  ],
};

const socials = [
  { Icon: GithubIcon, href: 'https://github.com' },
  { Icon: TwitterIcon, href: 'https://twitter.com' },
  { Icon: LinkedinIcon, href: 'https://linkedin.com' },
  { Icon: DribbbleIcon, href: 'https://dribbble.com' },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-10">
      <div className="mx-auto max-w-wf px-6">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-3">
              <LogoImage className="h-6 w-6 object-contain opacity-90" />
              <span className="font-display italic text-2xl tracking-wide text-white">webflusion.</span>
            </Link>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-gray-500">
              Curated digital inventory for teams who want a premium website before the first sprint begins.
            </p>
            <p className="mt-3 text-[10px] uppercase tracking-widest text-gray-400">
              <a href="mailto:webflusion@gmail.com" className="transition-colors hover:text-white">
                webflusion@gmail.com
              </a>
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg wf-glass text-gray-400 transition-colors hover:text-white"
                  aria-label="social link">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white">{title}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith('mailto:') || l.href.startsWith('http') || l.href.startsWith('/admin') ? (
                      <a href={l.href} className="text-sm text-gray-500 transition-colors hover:text-white">
                        {l.label}
                      </a>
                    ) : (
                      <Link to={l.href} className="text-sm text-gray-500 transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="my-10 wf-divider" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-gray-600">© {new Date().getFullYear()} Webflusion. All rights reserved.</p>
          <div className="flex items-center gap-6 text-xs text-gray-600">
            <Link to="/privacy" className="transition-colors hover:text-gray-300">
              Privacy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-gray-300">
              Terms
            </Link>
            <Link to="/admin/login" className="transition-colors hover:text-gray-300">
              Template Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
