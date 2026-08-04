import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { InfoIcon, MailIcon, PaletteIcon, PhoneIcon, SparklesIcon, XIcon } from 'lucide-react';

const STORAGE_KEY = 'webflusion-demo-notice-dismissed';

interface DemoDisclaimerModalProps {
  projectName?: string;
  showContact?: boolean;
}

export function DemoDisclaimerModal({ projectName, showContact = true }: DemoDisclaimerModalProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem(STORAGE_KEY);
    if (!dismissed) setOpen(true);
  }, []);

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, '1');
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            className="relative max-w-lg border border-[#1A1A1A] bg-[#050505] p-8 shadow-2xl">
            <button
              type="button"
              onClick={dismiss}
              className="absolute right-4 top-4 text-gray-500 transition-colors hover:text-white"
              aria-label="Close">
              <XIcon className="h-4 w-4" />
            </button>

            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-wfaccent/30 bg-wfaccent/10">
                <SparklesIcon className="h-5 w-5 text-wfaccent" />
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-[0.25em] text-wfaccent">Demo Preview</p>
                <h2 className="font-display text-2xl text-white">This is just a demo.</h2>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-gray-400">
              {projectName ? (
                <>
                  You're previewing <span className="text-white">{projectName}</span> with sample content and placeholder
                  design. This is <strong className="text-white">not</strong> your final website.
                </>
              ) : (
                <>
                  You're viewing a demo with sample content and placeholder design. This is{' '}
                  <strong className="text-white">not</strong> your final website.
                </>
              )}
            </p>

            <ul className="mt-6 space-y-4 border-y border-[#1A1A1A] py-6">
              <li className="flex gap-3 text-sm text-gray-400">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-wfaccent" />
                <span>
                  <strong className="text-white">We will contact you</strong> after you book or request this template to
                  discuss your project in detail.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-gray-400">
                <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-wfaccent" />
                <span>
                  <strong className="text-white">Your real website</strong> will be built properly with your business
                  information, photos, and branding — not AI placeholders.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-gray-400">
                <PaletteIcon className="mt-0.5 h-4 w-4 shrink-0 text-wfaccent" />
                <span>
                  <strong className="text-white">A new custom design</strong> will also be created for you, tailored to
                  your brand and goals.
                </span>
              </li>
            </ul>

            {showContact && (
              <p className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                <MailIcon className="h-3.5 w-3.5" />
                Questions? Reach us at{' '}
                <a href="mailto:webflusion@gmail.com" className="text-wfaccent hover:underline">
                  webflusion@gmail.com
                </a>
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={dismiss}
                className="bg-white px-6 py-3 text-[10px] font-semibold uppercase tracking-widest text-black transition-colors hover:bg-gray-200">
                I Understand — Continue Demo
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function DemoDisclaimerBanner() {
  const [collapsed, setCollapsed] = useState(false);

  if (collapsed) {
    return (
      <button
        type="button"
        onClick={() => setCollapsed(false)}
        className="flex w-full items-center justify-center gap-2 border-b border-wfaccent/20 bg-wfaccent/5 px-3 py-1.5 text-[8px] uppercase tracking-widest text-wfaccent">
        <InfoIcon className="h-3 w-3" /> Demo only — tap to read more
      </button>
    );
  }

  return (
    <div className="relative border-b border-wfaccent/20 bg-wfaccent/5 px-4 py-2.5">
      <button
        type="button"
        onClick={() => setCollapsed(true)}
        className="absolute right-2 top-2 text-gray-500 hover:text-white"
        aria-label="Minimize">
        <XIcon className="h-3 w-3" />
      </button>
      <p className="pr-6 text-[10px] leading-relaxed text-gray-300">
        <span className="font-semibold uppercase tracking-wider text-wfaccent">Demo preview</span> — sample content only.
        After you purchase,{' '}
        <span className="text-white">we will contact you</span> to build your website with your real info and a{' '}
        <span className="text-white">new custom design</span>.
      </p>
    </div>
  );
}

export function DemoDisclaimerInline() {
  return (
    <div className="mb-4 flex gap-3 border border-[#1A1A1A] bg-[#050505] p-4">
      <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-wfaccent" />
      <div className="text-sm leading-relaxed text-gray-500">
        <p className="text-white">This is a demo preview only.</p>
        <p className="mt-1">
          When you're ready, book this template and our team will contact you. We'll replace all sample content with
          your business details and create a fresh custom design for your brand.
        </p>
        <a
          href="mailto:webflusion@gmail.com"
          className="mt-2 inline-block text-[10px] uppercase tracking-widest text-wfaccent hover:underline">
          Contact us anytime
        </a>
      </div>
    </div>
  );
}
