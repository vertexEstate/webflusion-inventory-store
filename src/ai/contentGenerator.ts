import { BusinessType, GeneratedContent, PersonalizationAnswers } from './types';
import { getImagesForType } from './placeholderImages';

function biz(answers: PersonalizationAnswers) {
  return answers.businessName || 'Your Business';
}

function loc(answers: PersonalizationAnswers) {
  return [answers.city, answers.country].filter(Boolean).join(', ') || 'your area';
}

const INDUSTRY_COPY: Record<
  BusinessType,
  {
    hero: string;
    about: string;
    services: { title: string; description: string }[];
    features: { title: string; description: string }[];
    faqs: { question: string; answer: string }[];
    cta: string;
  }
> = {
  'Real Estate': {
    hero: 'Find Your Dream Property',
    about: 'We connect buyers, sellers, and investors with exceptional properties. Our experienced agents deliver personalized service at every step.',
    services: [
      { title: 'Property Sales', description: 'Expert guidance through buying and selling residential and commercial properties.' },
      { title: 'Rentals', description: 'Curated rental listings with seamless tenant placement services.' },
      { title: 'Investment Advisory', description: 'Strategic insights for property investors seeking strong returns.' },
    ],
    features: [
      { title: 'Local Expertise', description: 'Deep knowledge of neighborhood trends and market values.' },
      { title: 'Verified Listings', description: 'Every property vetted for quality and transparency.' },
      { title: 'End-to-End Support', description: 'From first viewing to closing, we handle the details.' },
    ],
    faqs: [
      { question: 'How do I schedule a viewing?', answer: 'Contact us by phone or WhatsApp to book a private showing at your convenience.' },
      { question: 'Do you help with financing?', answer: 'We partner with trusted lenders to guide you through mortgage options.' },
    ],
    cta: 'Browse Properties',
  },
  Restaurant: {
    hero: 'A Culinary Experience Worth Savoring',
    about: 'We craft memorable dining experiences with fresh ingredients, bold flavors, and warm hospitality in every dish we serve.',
    services: [
      { title: 'Dine-In', description: 'Enjoy our full menu in a beautifully designed atmosphere.' },
      { title: 'Takeaway', description: 'Order your favorites for pickup at your convenience.' },
      { title: 'Private Events', description: 'Host celebrations with custom menus and dedicated service.' },
    ],
    features: [
      { title: 'Fresh Ingredients', description: 'Locally sourced produce and premium quality proteins.' },
      { title: 'Award-Winning Chef', description: 'Creative dishes inspired by global culinary traditions.' },
      { title: 'Warm Ambiance', description: 'A space designed for memorable moments.' },
    ],
    faqs: [
      { question: 'Do you take reservations?', answer: 'Yes — call us or book online to reserve your table.' },
      { question: 'Do you accommodate dietary restrictions?', answer: 'Absolutely. Let our team know and we will customize your meal.' },
    ],
    cta: 'Reserve a Table',
  },
  'Marketing Agency': {
    hero: 'Grow Your Brand. Dominate Your Market.',
    about: 'We build data-driven marketing strategies that elevate brands, generate leads, and deliver measurable ROI for ambitious businesses.',
    services: [
      { title: 'Brand Strategy', description: 'Position your brand to stand out in competitive markets.' },
      { title: 'Digital Campaigns', description: 'Performance-focused ads across search, social, and display.' },
      { title: 'Content & SEO', description: 'Content that ranks, converts, and builds authority.' },
    ],
    features: [
      { title: 'Proven Results', description: 'Campaigns backed by analytics and continuous optimization.' },
      { title: 'Dedicated Team', description: 'Strategists, designers, and specialists on every account.' },
      { title: 'Transparent Reporting', description: 'Clear dashboards showing exactly what is working.' },
    ],
    faqs: [
      { question: 'What industries do you work with?', answer: 'We partner with businesses across B2B and B2C sectors.' },
      { question: 'How long before I see results?', answer: 'Most clients see measurable improvements within 60–90 days.' },
    ],
    cta: 'Get a Free Audit',
  },
  'Law Firm': {
    hero: 'Trusted Legal Counsel. Proven Results.',
    about: 'Our experienced attorneys provide strategic legal guidance with integrity, precision, and a commitment to protecting your interests.',
    services: [
      { title: 'Consultation', description: 'Initial case evaluation with clear next-step recommendations.' },
      { title: 'Representation', description: 'Full-service advocacy in court and negotiations.' },
      { title: 'Corporate Advisory', description: 'Legal support for contracts, compliance, and transactions.' },
    ],
    features: [
      { title: 'Experienced Team', description: 'Decades of combined expertise across practice areas.' },
      { title: 'Client-First Approach', description: 'Personalized attention and transparent communication.' },
      { title: 'Proven Track Record', description: 'Successful outcomes for individuals and businesses.' },
    ],
    faqs: [
      { question: 'How much does a consultation cost?', answer: 'We offer a complimentary initial consultation for most matters.' },
      { question: 'What should I bring to my first meeting?', answer: 'Relevant documents, timelines, and a list of questions.' },
    ],
    cta: 'Book Consultation',
  },
  'Software Company': {
    hero: 'Build Smarter. Ship Faster.',
    about: 'We design and develop scalable software solutions that solve real business problems and accelerate digital transformation.',
    services: [
      { title: 'Custom Development', description: 'Tailored applications built for your unique workflows.' },
      { title: 'Cloud Solutions', description: 'Secure, scalable infrastructure on modern cloud platforms.' },
      { title: 'Product Design', description: 'User-centered design from wireframes to launch.' },
    ],
    features: [
      { title: 'Agile Delivery', description: 'Iterative development with regular demos and feedback.' },
      { title: 'Modern Stack', description: 'Built with proven, maintainable technologies.' },
      { title: 'Ongoing Support', description: 'Maintenance, monitoring, and continuous improvement.' },
    ],
    faqs: [
      { question: 'What is your typical project timeline?', answer: 'MVPs typically launch in 8–12 weeks depending on scope.' },
      { question: 'Do you sign NDAs?', answer: 'Yes. Confidentiality is standard on every engagement.' },
    ],
    cta: 'Start Your Project',
  },
  Doctor: {
    hero: 'Compassionate Care You Can Trust',
    about: 'We provide patient-centered medical care combining clinical excellence with a warm, supportive approach to your health.',
    services: [
      { title: 'Consultations', description: 'Thorough evaluations with personalized treatment plans.' },
      { title: 'Preventive Care', description: 'Screenings and wellness programs for long-term health.' },
      { title: 'Follow-Up Care', description: 'Continuous monitoring and adjustment of your care plan.' },
    ],
    features: [
      { title: 'Board Certified', description: 'Credentials and training you can rely on.' },
      { title: 'Modern Facility', description: 'State-of-the-art equipment in a comfortable setting.' },
      { title: 'Flexible Scheduling', description: 'Appointments designed around your availability.' },
    ],
    faqs: [
      { question: 'How do I book an appointment?', answer: 'Call our clinic or use our online booking system.' },
      { question: 'Do you accept insurance?', answer: 'We work with most major insurance providers.' },
    ],
    cta: 'Book Appointment',
  },
  Clinic: {
    hero: 'Quality Healthcare Close to Home',
    about: 'Our clinic delivers accessible, comprehensive care for patients and families with a focus on comfort and clinical excellence.',
    services: [
      { title: 'General Practice', description: 'Primary care for everyday health needs.' },
      { title: 'Specialist Referrals', description: 'Coordinated care with trusted specialist partners.' },
      { title: 'Diagnostics', description: 'On-site testing for faster, accurate results.' },
    ],
    features: [
      { title: 'Experienced Staff', description: 'Qualified doctors and nurses dedicated to your care.' },
      { title: 'Patient Comfort', description: 'A welcoming environment designed to reduce anxiety.' },
      { title: 'Same-Day Appointments', description: 'Urgent care slots available when you need them.' },
    ],
    faqs: [
      { question: 'What are your hours?', answer: 'We are open weekdays with extended evening hours.' },
      { question: 'Is walk-in available?', answer: 'Walk-ins are welcome subject to availability.' },
    ],
    cta: 'Schedule Visit',
  },
  Hospital: {
    hero: 'Advanced Care. Human Touch.',
    about: 'We deliver comprehensive medical services with cutting-edge technology and a commitment to patient safety and recovery.',
    services: [
      { title: 'Emergency Care', description: '24/7 emergency department with rapid response teams.' },
      { title: 'Specialized Units', description: 'Dedicated departments for complex medical needs.' },
      { title: 'Rehabilitation', description: 'Post-treatment recovery programs and support.' },
    ],
    features: [
      { title: 'Accredited Facility', description: 'Meeting the highest standards of medical care.' },
      { title: 'Expert Physicians', description: 'Specialists across all major medical disciplines.' },
      { title: 'Patient Support', description: 'Dedicated coordinators for every admission.' },
    ],
    faqs: [
      { question: 'Where is emergency entrance?', answer: 'Follow signage to the ER entrance on the north side.' },
      { question: 'Can I visit patients anytime?', answer: 'Visiting hours are posted at each department.' },
    ],
    cta: 'Find a Department',
  },
  Gym: {
    hero: 'Transform Your Body. Elevate Your Life.',
    about: 'Our gym provides world-class equipment, expert trainers, and a motivating community to help you reach your fitness goals.',
    services: [
      { title: 'Membership Plans', description: 'Flexible options for every fitness level and schedule.' },
      { title: 'Personal Training', description: 'One-on-one coaching with certified trainers.' },
      { title: 'Group Classes', description: 'High-energy sessions from yoga to HIIT.' },
    ],
    features: [
      { title: 'Premium Equipment', description: 'Latest machines and free weights for every workout.' },
      { title: 'Clean Facilities', description: 'Spotless locker rooms and sanitized equipment.' },
      { title: 'Community Events', description: 'Challenges and social events to stay motivated.' },
    ],
    faqs: [
      { question: 'Is there a free trial?', answer: 'Yes — enjoy a complimentary 3-day pass on us.' },
      { question: 'What should I bring?', answer: 'Comfortable clothes, water, and a positive attitude.' },
    ],
    cta: 'Start Free Trial',
  },
  Salon: {
    hero: 'Look Beautiful. Feel Confident.',
    about: 'Our salon offers premium beauty services in a luxurious setting, delivered by talented stylists who understand your unique style.',
    services: [
      { title: 'Hair Styling', description: 'Cuts, color, and treatments by expert stylists.' },
      { title: 'Nail Care', description: 'Manicures, pedicures, and nail art.' },
      { title: 'Spa Treatments', description: 'Relaxing facials, massages, and skincare.' },
    ],
    features: [
      { title: 'Premium Products', description: 'Top-tier brands for lasting results.' },
      { title: 'Skilled Artists', description: 'Stylists trained in the latest techniques.' },
      { title: 'Relaxing Ambiance', description: 'A serene escape from everyday stress.' },
    ],
    faqs: [
      { question: 'How do I book?', answer: 'Call us or book online — walk-ins welcome based on availability.' },
      { question: 'Do you do bridal packages?', answer: 'Yes — we offer complete bridal beauty packages.' },
    ],
    cta: 'Book Appointment',
  },
  Freelancer: {
    hero: 'Expert Work. Delivered On Time.',
    about: 'I help businesses and individuals achieve their goals through focused, high-quality freelance services tailored to your needs.',
    services: [
      { title: 'Project Work', description: 'End-to-end delivery on defined scopes and deadlines.' },
      { title: 'Consulting', description: 'Strategic advice to optimize your processes and outcomes.' },
      { title: 'Retainer Support', description: 'Ongoing partnership for consistent results.' },
    ],
    features: [
      { title: 'Proven Portfolio', description: 'Track record of successful client projects.' },
      { title: 'Clear Communication', description: 'Regular updates and transparent timelines.' },
      { title: 'Flexible Engagement', description: 'Hourly, project-based, or retainer models.' },
    ],
    faqs: [
      { question: 'What is your availability?', answer: 'I typically respond within 24 hours and book 1–2 weeks ahead.' },
      { question: 'Do you sign contracts?', answer: 'Yes — all engagements include clear terms and deliverables.' },
    ],
    cta: 'Hire Me',
  },
  Photographer: {
    hero: 'Capturing Moments That Last Forever',
    about: 'Professional photography services that tell your story with artistry, emotion, and technical excellence.',
    services: [
      { title: 'Portrait Sessions', description: 'Individual, family, and professional headshots.' },
      { title: 'Event Coverage', description: 'Weddings, corporate events, and celebrations.' },
      { title: 'Commercial Shoots', description: 'Product and brand photography for businesses.' },
    ],
    features: [
      { title: 'Creative Vision', description: 'Unique compositions that stand out.' },
      { title: 'Fast Turnaround', description: 'Edited galleries delivered within agreed timelines.' },
      { title: 'Full Packages', description: 'Prints, albums, and digital files included.' },
    ],
    faqs: [
      { question: 'How far in advance should I book?', answer: 'We recommend booking 2–3 months ahead for events.' },
      { question: 'Do you travel?', answer: 'Yes — travel fees apply for locations outside the metro area.' },
    ],
    cta: 'View Portfolio',
  },
  'Ecommerce Store': {
    hero: 'Shop Premium. Delivered Fast.',
    about: 'Discover curated products with seamless shopping, secure checkout, and reliable delivery to your doorstep.',
    services: [
      { title: 'Online Shopping', description: 'Browse thousands of products from any device.' },
      { title: 'Fast Shipping', description: 'Quick dispatch with real-time tracking.' },
      { title: 'Easy Returns', description: 'Hassle-free returns within 30 days.' },
    ],
    features: [
      { title: 'Secure Checkout', description: 'Encrypted payments and buyer protection.' },
      { title: 'Quality Guaranteed', description: 'Every product inspected before shipping.' },
      { title: 'Customer Support', description: 'Friendly help via chat, email, and phone.' },
    ],
    faqs: [
      { question: 'How long does shipping take?', answer: 'Standard delivery is 3–5 business days.' },
      { question: 'What payment methods do you accept?', answer: 'Credit cards, PayPal, and cash on delivery.' },
    ],
    cta: 'Shop Now',
  },
  Builder: {
    hero: 'Building Excellence. Delivering Trust.',
    about: 'We construct quality residential and commercial projects on time and on budget with craftsmanship you can see in every detail.',
    services: [
      { title: 'New Construction', description: 'Ground-up builds tailored to your specifications.' },
      { title: 'Renovations', description: 'Transform existing spaces with modern upgrades.' },
      { title: 'Project Management', description: 'End-to-end oversight from permits to completion.' },
    ],
    features: [
      { title: 'Licensed & Insured', description: 'Fully compliant with local building regulations.' },
      { title: 'Quality Materials', description: 'Premium suppliers for lasting durability.' },
      { title: 'On-Time Delivery', description: 'Realistic timelines with proactive communication.' },
    ],
    faqs: [
      { question: 'Do you provide free estimates?', answer: 'Yes — contact us for a detailed project quote.' },
      { question: 'What areas do you serve?', answer: `We serve ${loc({ city: '', country: '' } as PersonalizationAnswers)} and surrounding regions.` },
    ],
    cta: 'Get a Quote',
  },
  Architect: {
    hero: 'Designing Spaces That Inspire',
    about: 'We create architectural solutions that blend aesthetics, function, and sustainability for residential and commercial clients.',
    services: [
      { title: 'Concept Design', description: 'Initial sketches and 3D visualizations.' },
      { title: 'Construction Docs', description: 'Detailed plans ready for permitting and build.' },
      { title: 'Interior Planning', description: 'Integrated interior design for cohesive spaces.' },
    ],
    features: [
      { title: 'Award-Winning Designs', description: 'Recognized work across diverse project types.' },
      { title: 'Sustainable Focus', description: 'Eco-conscious materials and energy-efficient plans.' },
      { title: 'Client Collaboration', description: 'Your vision at the center of every decision.' },
    ],
    faqs: [
      { question: 'What is the design process?', answer: 'Discovery → Concept → Development → Documentation → Support.' },
      { question: 'Do you handle permits?', answer: 'We coordinate with local authorities on your behalf.' },
    ],
    cta: 'Start a Project',
  },
  'Car Dealer': {
    hero: 'Drive Your Dream Car Today',
    about: 'Browse our premium inventory of new and pre-owned vehicles with flexible financing and trusted after-sales service.',
    services: [
      { title: 'New & Used Sales', description: 'Wide selection across all major brands.' },
      { title: 'Financing', description: 'Competitive rates with quick approval.' },
      { title: 'Trade-In', description: 'Fair valuations for your current vehicle.' },
    ],
    features: [
      { title: 'Certified Pre-Owned', description: 'Rigorous inspections on every used vehicle.' },
      { title: 'Warranty Options', description: 'Extended coverage for peace of mind.' },
      { title: 'Test Drive Anytime', description: 'Schedule a drive at your convenience.' },
    ],
    faqs: [
      { question: 'Can I get pre-approved for financing?', answer: 'Yes — apply online in minutes with no impact to credit.' },
      { question: 'Do you offer servicing?', answer: 'Full service center with factory-trained technicians.' },
    ],
    cta: 'Browse Inventory',
  },
  'Travel Agency': {
    hero: 'Your Journey Starts Here',
    about: 'We craft unforgettable travel experiences with personalized itineraries, exclusive deals, and 24/7 support wherever you go.',
    services: [
      { title: 'Custom Itineraries', description: 'Tailored trips built around your preferences.' },
      { title: 'Group Tours', description: 'Curated group experiences to top destinations.' },
      { title: 'Corporate Travel', description: 'Efficient booking and management for business travel.' },
    ],
    features: [
      { title: 'Best Price Guarantee', description: 'Competitive rates on flights, hotels, and packages.' },
      { title: 'Travel Insurance', description: 'Coverage options for worry-free adventures.' },
      { title: '24/7 Support', description: 'Assistance before, during, and after your trip.' },
    ],
    faqs: [
      { question: 'Can you arrange visas?', answer: 'We assist with visa applications for supported destinations.' },
      { question: 'What if I need to cancel?', answer: 'Cancellation terms vary by package — we will explain upfront.' },
    ],
    cta: 'Plan Your Trip',
  },
  Education: {
    hero: 'Learn. Grow. Succeed.',
    about: 'We empower learners with expert instruction, modern curricula, and a supportive community focused on real-world outcomes.',
    services: [
      { title: 'Courses & Programs', description: 'Structured learning paths for every level.' },
      { title: 'Certification', description: 'Industry-recognized credentials upon completion.' },
      { title: 'Corporate Training', description: 'Custom programs for teams and organizations.' },
    ],
    features: [
      { title: 'Expert Instructors', description: 'Practitioners with real industry experience.' },
      { title: 'Flexible Learning', description: 'Online, in-person, and hybrid options.' },
      { title: 'Career Support', description: 'Guidance to help you apply what you learn.' },
    ],
    faqs: [
      { question: 'Are courses accredited?', answer: 'Many programs carry recognized accreditation — ask about specific courses.' },
      { question: 'Is financial aid available?', answer: 'Scholarships and payment plans may be available.' },
    ],
    cta: 'Enroll Now',
  },
  NGO: {
    hero: 'Together We Make a Difference',
    about: 'We work tirelessly to create positive change in communities through programs that address critical social and environmental needs.',
    services: [
      { title: 'Community Programs', description: 'On-the-ground initiatives that create lasting impact.' },
      { title: 'Volunteer Opportunities', description: 'Join our mission and contribute your time and skills.' },
      { title: 'Partnerships', description: 'Collaborate with us to amplify your social impact.' },
    ],
    features: [
      { title: 'Transparent Impact', description: 'Regular reports showing how donations are used.' },
      { title: 'Local Focus', description: 'Programs designed with community input.' },
      { title: 'Global Network', description: 'Connected to partners worldwide.' },
    ],
    faqs: [
      { question: 'How can I donate?', answer: 'Donate online, by bank transfer, or in person at our office.' },
      { question: 'Can my company partner with you?', answer: 'Yes — we welcome corporate sponsorships and CSR partnerships.' },
    ],
    cta: 'Donate Now',
  },
  Finance: {
    hero: 'Smart Financial Solutions for Your Future',
    about: 'We provide trusted financial advisory, investment management, and planning services to help you build and protect wealth.',
    services: [
      { title: 'Wealth Management', description: 'Personalized portfolios aligned with your goals.' },
      { title: 'Financial Planning', description: 'Retirement, estate, and tax-efficient strategies.' },
      { title: 'Insurance Advisory', description: 'Coverage solutions to protect what matters most.' },
    ],
    features: [
      { title: 'Licensed Advisors', description: 'Certified professionals with fiduciary responsibility.' },
      { title: 'Data-Driven Insights', description: 'Analytics-backed recommendations.' },
      { title: 'Confidential Service', description: 'Your financial information handled with utmost care.' },
    ],
    faqs: [
      { question: 'What is the minimum investment?', answer: 'We work with clients at various levels — contact us to discuss.' },
      { question: 'How often will we meet?', answer: 'Typically quarterly, with additional check-ins as needed.' },
    ],
    cta: 'Schedule Consultation',
  },
  Other: {
    hero: 'Excellence in Everything We Do',
    about: 'We are dedicated to delivering outstanding service and results that exceed expectations for every client we serve.',
    services: [
      { title: 'Core Services', description: 'Professional solutions tailored to your specific needs.' },
      { title: 'Consultation', description: 'Expert advice to guide your decisions.' },
      { title: 'Ongoing Support', description: 'Reliable partnership beyond the initial engagement.' },
    ],
    features: [
      { title: 'Quality Focus', description: 'Attention to detail in every deliverable.' },
      { title: 'Client Satisfaction', description: 'Your success is our top priority.' },
      { title: 'Proven Experience', description: 'Years of trusted service in the industry.' },
    ],
    faqs: [
      { question: 'How do I get started?', answer: 'Contact us for a free initial consultation.' },
      { question: 'What areas do you serve?', answer: 'We serve clients locally and remotely.' },
    ],
    cta: 'Contact Us',
  },
};

export function generateContent(answers: PersonalizationAnswers): GeneratedContent {
  const type = (answers.businessType || 'Other') as BusinessType;
  const copy = INDUSTRY_COPY[type] ?? INDUSTRY_COPY.Other;
  const images = getImagesForType(type);
  const name = biz(answers);
  const location = loc(answers);
  const tagline = answers.tagline || `Premium ${type} services in ${location}`;

  const listings =
    type === 'Real Estate'
      ? [
          {
            title: 'Modern Villa',
            price: '$485,000',
            location: location,
            image: images[0],
            sample: true,
          },
          {
            title: 'Downtown Apartment',
            price: '$320,000',
            location: location,
            image: images[1] ?? images[0],
            sample: true,
          },
          {
            title: 'Luxury Penthouse',
            price: '$890,000',
            location: location,
            image: images[2] ?? images[0],
            sample: true,
          },
        ]
      : undefined;

  return {
    heroHeading: answers.tagline ? `${name}` : copy.hero,
    heroDescription: answers.description || `${tagline}. ${copy.about.slice(0, 120)}...`,
    aboutUs: answers.description || copy.about.replace('We', `${name} `).replace('Our', `${name}'s`),
    mission: `To deliver exceptional ${type.toLowerCase()} experiences that exceed expectations for every client in ${location}.`,
    vision: `To be the most trusted ${type.toLowerCase()} name in ${location} and beyond.`,
    services: copy.services.map((s) => ({ ...s, sample: !answers.description })),
    features: copy.features.map((f) => ({ ...f, sample: true })),
    testimonials: [
      {
        name: 'Sarah Mitchell',
        role: 'Verified Client',
        quote: `${name} exceeded every expectation. Professional, responsive, and truly exceptional service.`,
        sample: true,
      },
      {
        name: 'James Chen',
        role: 'Long-term Client',
        quote: `I've worked with many providers, but ${name} stands out for quality and integrity.`,
        sample: true,
      },
      {
        name: 'Amina Hassan',
        role: 'Recent Customer',
        quote: `Highly recommend ${name}. They made the entire process seamless and stress-free.`,
        sample: true,
      },
    ],
    faqs: copy.faqs.map((f) => ({ ...f, sample: true })),
    team: [
      { name: `${answers.firstName || 'Alex'} ${answers.lastName || 'Morgan'}`, role: 'Founder & CEO', image: images[0], sample: !answers.firstName },
      { name: 'Jordan Lee', role: 'Operations Director', image: images[1] ?? images[0], sample: true },
      { name: 'Taylor Brooks', role: 'Client Success', image: images[2] ?? images[0], sample: true },
    ],
    footerText: `© ${new Date().getFullYear()} ${name}. All rights reserved. Crafted with Webflusion.`,
    ctaPrimary: copy.cta,
    ctaSecondary: 'Learn More',
    blogTitles: [
      `Top Trends in ${type} for ${new Date().getFullYear()}`,
      `How to Choose the Right ${type} Partner`,
      `5 Questions to Ask Before You Hire`,
    ],
    metaDescription: `${name} — ${tagline}. Professional ${type.toLowerCase()} services in ${location}. Contact us today.`,
    seoTitle: `${name} | ${type} in ${location}`,
    stats: [
      { value: '500+', label: 'Happy Clients', sample: true },
      { value: '10+', label: 'Years Experience', sample: true },
      { value: '98%', label: 'Satisfaction Rate', sample: true },
      { value: '24/7', label: 'Support Available', sample: true },
    ],
    gallery: images,
    listings,
  };
}

export function regenerateSection(
  section: 'hero' | 'about' | 'services' | 'testimonials' | 'faqs',
  answers: PersonalizationAnswers
): Partial<GeneratedContent> {
  const full = generateContent(answers);
  switch (section) {
    case 'hero':
      return {
        heroHeading: full.heroHeading,
        heroDescription: full.heroDescription,
        ctaPrimary: full.ctaPrimary,
      };
    case 'about':
      return { aboutUs: full.aboutUs, mission: full.mission, vision: full.vision };
    case 'services':
      return { services: full.services, features: full.features };
    case 'testimonials':
      return { testimonials: full.testimonials };
    case 'faqs':
      return { faqs: full.faqs };
    default:
      return {};
  }
}
