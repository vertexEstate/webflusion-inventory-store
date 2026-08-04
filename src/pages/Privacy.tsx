import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function Privacy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="mx-auto max-w-wf px-6 pt-32 pb-24">
      <Link to="/" className="text-[10px] uppercase tracking-widest text-gray-500 hover:text-white">
        ← Back to home
      </Link>
      <h1 className="mt-8 font-display text-4xl text-white">Privacy Policy</h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-gray-400">
        <p>
          Webflusion respects your privacy. Information submitted through booking forms or AI personalization demos is
          used only to contact you about your website project.
        </p>
        <p>
          Demo previews may store your inputs locally in your browser. We do not sell personal data to third parties.
        </p>
        <p>
          Contact:{' '}
          <a href="mailto:webflusion@gmail.com" className="text-wfaccent hover:underline">
            webflusion@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
}
