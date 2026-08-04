export type ProjectStatus = 'Available' | 'Reserved' | 'Sold';
export type ProjectLicense = 'Custom' | 'CMS' | 'Starter Kit';
export type ProjectSource = 'built-in' | 'custom';

export interface Project {
  id: string;
  name: string;
  category: string;
  industry: string;
  preview: string;
  stack: string[];
  performance: number;
  price: number;
  pages: number;
  status: ProjectStatus;
  license: ProjectLicense;
  featured?: boolean;
  popular?: boolean;
  addedAt: number;
  source?: ProjectSource;
  /** Full HTML for custom uploaded templates */
  htmlContent?: string;
  cssContent?: string;
  jsContent?: string;
}

const previews = {
  saas: "/image.png",
  ecommerce: "/image-1.png",
  realEstate: "/a67ff3f3-046e-440a-b7bd-478296cad341.jpg",
  restaurant: "/ff377418-f03a-4979-9b3d-64c3c1ab57dc.jpg",
  fintech: "/82bcad1e-831e-4da8-8b08-b627958841d6.jpg",
  healthcare: "/883bceb2-2801-428e-a180-8725a0d4aec1.jpg",
  education: "/9feff28b-7b0a-424e-b9b7-0bb4de18111c.jpg",
  portfolio: "/image-2.png",
  travel: "/59ddbf49-b0da-40c6-978a-1fa7aabccc7e.jpg"
};

export const projects: Project[] = [
{ id: 'nebula', name: 'Nebula Analytics', category: 'Dashboard', industry: 'AI SaaS', preview: previews.saas, stack: ['Next.js', 'Node.js', 'MongoDB'], performance: 99, price: 2400, pages: 18, status: 'Available', license: 'Custom', featured: true, popular: true, addedAt: 12 },
{ id: 'aurelia', name: 'Aurelia Store', category: 'Storefront', industry: 'Ecommerce', preview: previews.ecommerce, stack: ['React', 'Laravel', 'MongoDB'], performance: 97, price: 1900, pages: 12, status: 'Available', license: 'CMS', featured: true, popular: true, addedAt: 11 },
{ id: 'meridian', name: 'Meridian Estates', category: 'Directory', industry: 'Real Estate', preview: previews.realEstate, stack: ['Next.js', 'Node.js', 'Firebase'], performance: 98, price: 2100, pages: 16, status: 'Reserved', license: 'Custom', featured: true, addedAt: 10 },
{ id: 'ember', name: 'Ember Table', category: 'Booking', industry: 'Restaurant', preview: previews.restaurant, stack: ['React', 'Express', 'MongoDB'], performance: 96, price: 1600, pages: 9, status: 'Available', license: 'CMS', popular: true, addedAt: 9 },
{ id: 'atlas', name: 'Atlas Wealth', category: 'Landing Page', industry: 'Finance', preview: previews.fintech, stack: ['Next.js', 'Tailwind CSS', 'Supabase'], performance: 100, price: 2800, pages: 14, status: 'Available', license: 'Custom', featured: true, popular: true, addedAt: 8 },
{ id: 'luma', name: 'Luma Care', category: 'Booking', industry: 'Healthcare', preview: previews.healthcare, stack: ['React', 'Node.js', 'Firebase'], performance: 98, price: 2200, pages: 11, status: 'Available', license: 'CMS', addedAt: 7 },
{ id: 'arcadia', name: 'Arcadia Learn', category: 'Course Platform', industry: 'Education', preview: previews.education, stack: ['Next.js', 'MongoDB', 'Docker'], performance: 97, price: 3200, pages: 24, status: 'Available', license: 'Custom', popular: true, addedAt: 6 },
{ id: 'studio-zero', name: 'Studio Zero', category: 'Portfolio', industry: 'Creative', preview: previews.portfolio, stack: ['React', 'Framer Motion', 'Tailwind CSS'], performance: 99, price: 1450, pages: 8, status: 'Available', license: 'Starter Kit', addedAt: 5 },
{ id: 'voyage', name: 'Voyage Society', category: 'Marketplace', industry: 'Travel', preview: previews.travel, stack: ['Next.js', 'Supabase', 'Stripe'], performance: 96, price: 2600, pages: 17, status: 'Sold', license: 'Custom', addedAt: 4 },
{ id: 'crest', name: 'Crest Capital', category: 'Landing Page', industry: 'Finance', preview: previews.fintech, stack: ['React', 'Laravel', 'MySQL'], performance: 98, price: 1750, pages: 10, status: 'Available', license: 'CMS', addedAt: 3 },
{ id: 'horizon', name: 'Horizon Clinic', category: 'Directory', industry: 'Healthcare', preview: previews.healthcare, stack: ['Next.js', 'Node.js', 'PostgreSQL'], performance: 97, price: 2350, pages: 15, status: 'Reserved', license: 'Custom', addedAt: 2 },
{ id: 'northstar', name: 'Northstar Academy', category: 'Course Platform', industry: 'Education', preview: previews.education, stack: ['React', 'Supabase', 'Tailwind CSS'], performance: 99, price: 2100, pages: 20, status: 'Available', license: 'Starter Kit', addedAt: 1 }];


export const categories = ['Dashboard', 'Storefront', 'Directory', 'Booking', 'Landing Page', 'Course Platform', 'Portfolio', 'Marketplace'];
export const industries = ['AI SaaS', 'Ecommerce', 'Real Estate', 'Restaurant', 'Finance', 'Healthcare', 'Education', 'Creative', 'Travel'];
export const technologies = ['React', 'Next.js', 'Laravel', 'Node.js', 'MongoDB', 'Supabase', 'Firebase', 'Tailwind CSS'];