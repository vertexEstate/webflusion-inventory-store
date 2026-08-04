import React, { useEffect } from 'react';
import { SparklesIcon, EyeIcon, CalendarIcon, PaletteIcon } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { sectionLink } from '../context/HomeFilterContext';
import { GeneralBookModal } from './BookWebsiteModal';

const steps = [
  {
    icon: EyeIcon,
    title: 'Browse & Preview',
    description: 'Explore templates, open live previews, and try AI personalization with your business info.',
  },
  {
    icon: SparklesIcon,
    title: 'Personalize with AI',
    description: 'Generate a demo instantly. See your brand, colors, and content before you buy.',
  },
  {
    icon: CalendarIcon,
    title: 'Book Your Template',
    description: 'Submit a booking request. Our team contacts you within 24 hours.',
  },
  {
    icon: PaletteIcon,
    title: 'We Build It Properly',
    description: 'We replace demo content with your real info and create a custom design for launch.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-28 border-y border-[#1A1A1A] bg-[#050505] py-16 sm:py-20">
      <div className="mx-auto max-w-wf px-6">
        <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500">Process</p>
        <h2 className="mt-3 font-display italic text-4xl text-white sm:text-5xl">How it works.</h2>
        <p className="mt-4 max-w-xl text-sm text-gray-500">
          From demo to live website — a simple, premium experience built for teams who want to move fast.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div key={step.title} className="border border-[#1A1A1A] bg-[#0A0A0A] p-6">
              <span className="text-[10px] uppercase tracking-widest text-wfaccent">Step {i + 1}</span>
              <step.icon className="mt-4 h-6 w-6 text-white" />
              <h3 className="mt-4 font-display text-xl text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to={sectionLink('featured')}
            className="bg-white px-6 py-3 text-[10px] font-semibold uppercase tracking-widest text-black hover:bg-gray-200">
            Browse Templates
          </Link>
          <GeneralBookModal
            trigger={
              <span className="border border-[#222] px-6 py-3 text-[10px] uppercase tracking-widest text-white hover:bg-[#111]">
                Book a Website
              </span>
            }
          />
          <a
            href="mailto:webflusion@gmail.com?subject=Webflusion Inquiry"
            className="border border-[#222] px-6 py-3 text-[10px] uppercase tracking-widest text-white hover:bg-[#111]">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

export function LicenseGuide() {
  const licenses = [
    {
      name: 'Custom',
      desc: 'Full ownership build. We adapt the template completely to your brand and requirements.',
    },
    {
      name: 'CMS',
      desc: 'Content-managed setup. Edit pages and content yourself after launch.',
    },
    {
      name: 'Starter Kit',
      desc: 'Developer-friendly foundation. Ideal for teams who want to extend the codebase.',
    },
  ];

  return (
    <section id="license-guide" className="scroll-mt-28 py-16 sm:py-20">
      <div className="mx-auto max-w-wf px-6">
        <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500">For buyers</p>
        <h2 className="mt-3 font-display italic text-4xl text-white">License guide.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {licenses.map((l) => (
            <div key={l.name} className="border border-[#1A1A1A] bg-[#050505] p-6">
              <h3 className="font-display text-2xl text-white">{l.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-500">{l.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-gray-500">
          Questions about licensing?{' '}
          <a href="mailto:webflusion@gmail.com" className="text-wfaccent hover:underline">
            Email webflusion@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
}

export function SupportSection() {
  return (
    <section id="support" className="scroll-mt-28 border-t border-[#1A1A1A] bg-[#050505] py-16">
      <div className="mx-auto max-w-wf px-6 text-center">
        <h2 className="font-display italic text-3xl text-white">Need help choosing?</h2>
        <p className="mx-auto mt-4 max-w-md text-sm text-gray-500">
          Our team helps you pick the right template, personalize your demo, and launch with a custom design.
        </p>
        <a
          href="mailto:webflusion@gmail.com?subject=Webflusion Support"
          className="mt-8 inline-block bg-wfaccent px-8 py-3 text-[10px] font-semibold uppercase tracking-widest text-black hover:bg-yellow-400">
          Get Support
        </a>
      </div>
    </section>
  );
}

export function useHashScroll() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
    return () => clearTimeout(t);
  }, [hash]);
}

export function HomeScrollHandler() {
  useHashScroll();
  return null;
}
