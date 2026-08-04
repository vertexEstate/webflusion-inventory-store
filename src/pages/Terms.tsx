import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function Terms() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="mx-auto max-w-wf px-6 pt-32 pb-24">
      <Link to="/" className="text-[10px] uppercase tracking-widest text-gray-500 hover:text-white">
        ← Back to home
      </Link>
      <h1 className="mt-8 font-display text-4xl text-white">Terms of Service</h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-gray-400">
        <p>
          Website templates and demos on Webflusion are for preview purposes. Final websites are delivered after
          booking, consultation, and agreement on scope and pricing.
        </p>
        <p>
          AI-generated demo content, sample testimonials, and placeholder images are not included in the final product
          unless explicitly agreed.
        </p>
        <p>
          By using this marketplace you agree to contact Webflusion for official purchases and custom development work.
        </p>
        <p>
          Questions:{' '}
          <a href="mailto:webflusion@gmail.com" className="text-wfaccent hover:underline">
            webflusion@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
}
