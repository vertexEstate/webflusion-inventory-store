import React from 'react';
import { motion } from 'framer-motion';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TwitterIcon,
  YoutubeIcon,
} from 'lucide-react';
import { GeneratedContent, PersonalizationAnswers, DesignPreferences } from '../../ai/types';
import { SafeImage } from '../SafeImage';
import { SampleContentBadge } from '../ui/Badge';
import { getTextLogo } from '../../ai/store';

interface LiveWebsitePreviewProps {
  answers: PersonalizationAnswers;
  content: GeneratedContent;
  design: DesignPreferences;
}

export function LiveWebsitePreview({ answers, content, design }: LiveWebsitePreviewProps) {
  const primary = answers.brandColors.primary;
  const isLight = design.theme === 'light';
  const bg = isLight ? '#FAFAFA' : design.theme === 'premium-dark' ? '#030303' : '#0A0A0A';
  const text = isLight ? '#1A1A1A' : '#FFFFFF';
  const muted = isLight ? '#666666' : '#A3A3A3';
  const cardBg = isLight ? '#FFFFFF' : '#0A0A0A';
  const border = isLight ? '#E5E5E5' : '#1A1A1A';
  const fontClass =
    design.fontStyle === 'classic'
      ? 'font-display'
      : design.fontStyle === 'modern'
        ? 'font-body'
        : 'font-display italic';

  const logoText = getTextLogo(answers.businessName);

  return (
    <div style={{ backgroundColor: bg, color: text }} className="min-h-full w-full">
      {/* Website nav — single clean row inside preview only */}
      <header
        style={{ borderColor: border, backgroundColor: isLight ? '#FFFFFF' : '#000000' }}
        className="relative z-10 border-b px-5 py-3.5 md:px-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-2.5">
            {answers.logo ? (
              <SafeImage src={answers.logo} alt="Logo" className="h-9 w-9 shrink-0 rounded-sm object-cover" />
            ) : (
              <div
                style={{ backgroundColor: primary }}
                className="flex h-9 w-9 shrink-0 items-center justify-center text-[11px] font-bold text-black">
                {logoText}
              </div>
            )}
            <span className={`truncate text-base md:text-lg ${fontClass}`}>
              {answers.businessName || 'Your Business'}
            </span>
          </div>

          <nav
            className="hidden items-center gap-5 text-[10px] uppercase tracking-[0.18em] lg:flex"
            style={{ color: muted }}>
            <span className="cursor-default transition-colors hover:opacity-80">About</span>
            <span className="cursor-default transition-colors hover:opacity-80">Services</span>
            <span className="cursor-default transition-colors hover:opacity-80">Gallery</span>
            <span className="cursor-default transition-colors hover:opacity-80">Contact</span>
          </nav>

          <button
            style={{ backgroundColor: primary }}
            className="shrink-0 px-4 py-2 text-[9px] font-semibold uppercase tracking-widest text-black md:px-5 md:py-2.5 md:text-[10px]">
            {content.ctaPrimary}
          </button>
        </div>
      </header>

          {/* Hero */}
          <section className="relative overflow-hidden px-6 py-16 md:px-10 md:py-24">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `url(${content.gallery[0]})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${bg}ee, ${bg}cc)` }} />
            <motion.div
              key={content.heroHeading}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative max-w-2xl">
              {answers.tagline && (
                <p style={{ color: primary }} className="mb-3 text-[10px] uppercase tracking-[0.3em]">
                  {answers.tagline}
                </p>
              )}
              <h1 className={`mb-4 text-4xl md:text-5xl ${fontClass}`}>{content.heroHeading}</h1>
              <p className="mb-8 max-w-xl text-base leading-relaxed" style={{ color: muted }}>
                {content.heroDescription}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  style={{ backgroundColor: primary }}
                  className="px-6 py-3 text-[10px] font-semibold uppercase tracking-widest text-black">
                  {content.ctaPrimary}
                </button>
                <button
                  style={{ borderColor: border, color: text }}
                  className="border px-6 py-3 text-[10px] uppercase tracking-widest">
                  {content.ctaSecondary}
                </button>
              </div>
            </motion.div>
          </section>

          {/* Stats */}
          <section style={{ borderColor: border }} className="border-y px-6 py-10 md:px-10">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {content.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p style={{ color: primary }} className={`text-3xl ${fontClass}`}>
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-widest" style={{ color: muted }}>
                    {stat.label}
                  </p>
                  {stat.sample && (
                    <div className="mt-2 flex justify-center">
                      <SampleContentBadge />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* About */}
          <section className="grid gap-10 px-6 py-16 md:grid-cols-2 md:px-10">
            <div>
              <p style={{ color: primary }} className="mb-2 text-[10px] uppercase tracking-[0.3em]">
                About Us
              </p>
              <h2 className={`mb-4 text-3xl ${fontClass}`}>Who We Are</h2>
              <p className="leading-relaxed" style={{ color: muted }}>
                {content.aboutUs}
              </p>
              <div className="mt-6 space-y-3">
                <p className="text-sm">
                  <strong style={{ color: text }}>Mission:</strong>{' '}
                  <span style={{ color: muted }}>{content.mission}</span>
                </p>
                <p className="text-sm">
                  <strong style={{ color: text }}>Vision:</strong>{' '}
                  <span style={{ color: muted }}>{content.vision}</span>
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-sm">
              <SafeImage
                src={content.gallery[1] ?? content.gallery[0]}
                fallbackSrc={content.gallery[0]}
                alt="About"
                className="h-full min-h-[240px] w-full object-cover"
              />
            </div>
          </section>

          {/* Services */}
          <section style={{ backgroundColor: cardBg, borderColor: border }} className="border-y px-6 py-16 md:px-10">
            <p style={{ color: primary }} className="mb-2 text-[10px] uppercase tracking-[0.3em]">
              Services
            </p>
            <h2 className={`mb-10 text-3xl ${fontClass}`}>What We Offer</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {content.services.map((service) => (
                <div key={service.title} style={{ borderColor: border }} className="border p-6">
                  <h3 className={`mb-2 text-xl ${fontClass}`}>{service.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: muted }}>
                    {service.description}
                  </p>
                  {service.sample && (
                    <div className="mt-3">
                      <SampleContentBadge />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Listings (Real Estate) */}
          {content.listings && content.listings.length > 0 && (
            <section className="px-6 py-16 md:px-10">
              <p style={{ color: primary }} className="mb-2 text-[10px] uppercase tracking-[0.3em]">
                Featured Listings
              </p>
              <h2 className={`mb-10 text-3xl ${fontClass}`}>Properties</h2>
              <div className="grid gap-6 md:grid-cols-3">
                {content.listings.map((listing) => (
                  <div key={listing.title} style={{ borderColor: border }} className="overflow-hidden border">
                    <SafeImage src={listing.image} alt={listing.title} className="aspect-video w-full object-cover" />
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className={`text-lg ${fontClass}`}>{listing.title}</h3>
                        {listing.sample && <SampleContentBadge />}
                      </div>
                      <p style={{ color: primary }} className="mt-1 font-semibold">
                        {listing.price}
                      </p>
                      <p className="text-xs" style={{ color: muted }}>
                        {listing.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Features */}
          <section className="px-6 py-16 md:px-10">
            <h2 className={`mb-10 text-3xl ${fontClass}`}>Why Choose Us</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {content.features.map((feature) => (
                <div key={feature.title}>
                  <div style={{ backgroundColor: primary }} className="mb-3 h-1 w-8" />
                  <h3 className={`mb-2 text-lg ${fontClass}`}>{feature.title}</h3>
                  <p className="text-sm" style={{ color: muted }}>
                    {feature.description}
                  </p>
                  {feature.sample && (
                    <div className="mt-2">
                      <SampleContentBadge />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Gallery */}
          <section style={{ backgroundColor: cardBg }} className="px-6 py-16 md:px-10">
            <h2 className={`mb-10 text-3xl ${fontClass}`}>Gallery</h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {content.gallery.map((img, i) => (
                <div key={i} className="aspect-square overflow-hidden">
                  <SafeImage src={img} alt={`Gallery ${i + 1}`} className="h-full w-full object-cover transition-transform hover:scale-105" />
                </div>
              ))}
            </div>
          </section>

          {/* Team */}
          <section className="px-6 py-16 md:px-10">
            <h2 className={`mb-10 text-3xl ${fontClass}`}>Our Team</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {content.team.map((member) => (
                <div key={member.name} className="text-center">
                  <SafeImage src={member.image} alt={member.name} className="mx-auto mb-4 h-32 w-32 rounded-full object-cover" />
                  <h3 className={`text-lg ${fontClass}`}>{member.name}</h3>
                  <p className="text-sm" style={{ color: muted }}>
                    {member.role}
                  </p>
                  {member.sample && (
                    <div className="mt-2 flex justify-center">
                      <SampleContentBadge />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Testimonials */}
          <section style={{ backgroundColor: cardBg, borderColor: border }} className="border-y px-6 py-16 md:px-10">
            <h2 className={`mb-10 text-3xl ${fontClass}`}>Client Reviews</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {content.testimonials.map((t) => (
                <blockquote key={t.name} style={{ borderColor: border }} className="border p-6">
                  <p className="mb-4 text-sm italic leading-relaxed" style={{ color: muted }}>
                    "{t.quote}"
                  </p>
                  <footer>
                    <p className="font-semibold" style={{ color: text }}>
                      {t.name}
                    </p>
                    <p className="text-xs" style={{ color: muted }}>
                      {t.role}
                    </p>
                  </footer>
                  {t.sample && (
                    <div className="mt-3">
                      <SampleContentBadge />
                    </div>
                  )}
                </blockquote>
              ))}
            </div>
          </section>

          {/* FAQs */}
          <section className="px-6 py-16 md:px-10">
            <h2 className={`mb-10 text-3xl ${fontClass}`}>FAQs</h2>
            <div className="mx-auto max-w-2xl space-y-4">
              {content.faqs.map((faq) => (
                <div key={faq.question} style={{ borderColor: border }} className="border p-4">
                  <h3 className="mb-2 font-semibold" style={{ color: text }}>
                    {faq.question}
                  </h3>
                  <p className="text-sm" style={{ color: muted }}>
                    {faq.answer}
                  </p>
                  {faq.sample && (
                    <div className="mt-2">
                      <SampleContentBadge />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section style={{ backgroundColor: cardBg }} className="px-6 py-16 md:px-10">
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <h2 className={`mb-6 text-3xl ${fontClass}`}>Get In Touch</h2>
                <div className="space-y-4">
                  {answers.phone && (
                    <p className="flex items-center gap-3 text-sm" style={{ color: muted }}>
                      <PhoneIcon className="h-4 w-4" style={{ color: primary }} /> {answers.phone}
                    </p>
                  )}
                  {answers.email && (
                    <p className="flex items-center gap-3 text-sm" style={{ color: muted }}>
                      <MailIcon className="h-4 w-4" style={{ color: primary }} /> {answers.email}
                    </p>
                  )}
                  {answers.address && (
                    <p className="flex items-center gap-3 text-sm" style={{ color: muted }}>
                      <MapPinIcon className="h-4 w-4" style={{ color: primary }} /> {answers.address}
                      {answers.city ? `, ${answers.city}` : ''}
                    </p>
                  )}
                </div>
                <div className="mt-6 flex gap-3">
                  {answers.socialLinks.facebook && <FacebookIcon className="h-4 w-4" style={{ color: muted }} />}
                  {answers.socialLinks.instagram && <InstagramIcon className="h-4 w-4" style={{ color: muted }} />}
                  {answers.socialLinks.twitter && <TwitterIcon className="h-4 w-4" style={{ color: muted }} />}
                  {answers.socialLinks.linkedin && <LinkedinIcon className="h-4 w-4" style={{ color: muted }} />}
                  {answers.socialLinks.youtube && <YoutubeIcon className="h-4 w-4" style={{ color: muted }} />}
                </div>
              </div>
              <div style={{ borderColor: border }} className="border p-6">
                <InputPlaceholder primary={primary} />
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer style={{ borderColor: border, backgroundColor: isLight ? '#FFF' : '#050505' }} className="border-t px-6 py-8 md:px-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <p className="text-xs" style={{ color: muted }}>
                {content.footerText}
              </p>
              <div className="flex gap-4 text-[10px] uppercase tracking-widest" style={{ color: muted }}>
                <span>Privacy</span>
                <span>Terms</span>
                <span>Contact</span>
              </div>
            </div>
            <p className="mt-4 text-[9px]" style={{ color: muted }}>
              SEO: {content.seoTitle} — {content.metaDescription.slice(0, 80)}...
            </p>
          </footer>

          {/* Demo watermark */}
          <div
            className="border-t px-6 py-3 text-center md:px-10"
            style={{ borderColor: border, backgroundColor: isLight ? '#F5F5F5' : '#0A0A0A' }}>
            <p className="text-[9px] uppercase tracking-widest" style={{ color: muted }}>
              Demo preview · Webflusion will contact you to build your final site with your info & custom design
            </p>
          </div>
    </div>
  );
}

function InputPlaceholder({ primary }: { primary: string }) {
  return (
    <div className="space-y-3">
      <div className="h-10 w-full rounded border border-[#222] bg-[#0A0A0A]" />
      <div className="h-10 w-full rounded border border-[#222] bg-[#0A0A0A]" />
      <div className="h-24 w-full rounded border border-[#222] bg-[#0A0A0A]" />
      <button style={{ backgroundColor: primary }} className="w-full py-3 text-[10px] font-semibold uppercase tracking-widest text-black">
        Send Message
      </button>
    </div>
  );
}
