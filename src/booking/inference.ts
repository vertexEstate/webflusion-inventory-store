import { BookingAnswers } from './types';

const emailRe = /[\w.+-]+@[\w-]+\.[\w.-]+/;
const phoneRe = /(\+?\d[\d\s\-()]{8,}\d)/;

export function inferFromIntro(text: string): Partial<BookingAnswers> {
  const lower = text.toLowerCase();
  const updates: Partial<BookingAnswers> = { intro: text };

  const email = text.match(emailRe)?.[0];
  if (email) updates.email = email;

  const phone = text.match(phoneRe)?.[0];
  if (phone) updates.phone = phone.trim();

  const cities = ['lahore', 'karachi', 'islamabad', 'rawalpindi', 'dubai', 'london', 'new york'];
  for (const city of cities) {
    if (lower.includes(city)) {
      updates.city = city.charAt(0).toUpperCase() + city.slice(1);
      break;
    }
  }

  if (lower.includes('pakistan') || lower.includes('pk')) updates.country = 'Pakistan';
  if (lower.includes('real estate') || lower.includes('property')) updates.businessType = 'Real Estate';
  if (lower.includes('restaurant') || lower.includes('cafe') || lower.includes('food')) updates.businessType = 'Restaurant & Food';
  if (lower.includes('shop') || lower.includes('store') || lower.includes('ecommerce')) updates.businessType = 'Ecommerce';
  if (lower.includes('clinic') || lower.includes('doctor') || lower.includes('health')) updates.businessType = 'Healthcare';

  return updates;
}

export function getAssistantReply(field: keyof BookingAnswers, value: string, answers: BookingAnswers): string {
  switch (field) {
    case 'intro':
      return inferFromIntro(value).businessType
        ? `Perfect — I picked up that you're in ${inferFromIntro(value).businessType}. I'll pre-fill what I can and ask for the rest.`
        : "Got it! I'll walk you through the remaining details for your agreement.";
    case 'fullName':
      return `Thanks, ${value.split(' ')[0]}! Your name will appear on the official agreement.`;
    case 'email':
      return `Confirmation copies will be sent to ${value}.`;
    case 'phone':
      return `We'll send your booking SMS to ${value} once you sign the agreement.`;
    case 'businessName':
      return `"${value}" — noted. We'll customize the template for this brand.`;
    case 'businessType':
      return `${value} — we have great experience in this space.`;
    case 'city':
      return `${value} — we'll tailor local SEO and content accordingly.`;
    case 'country':
      return `Great, ${value}. Almost done with your profile.`;
    case 'timeline':
      return value.includes('ASAP')
        ? "Understood — we'll prioritize your project in our queue."
        : `Timeline set: ${value}. Our team will confirm exact dates after booking.`;
    case 'requirements':
      return value.trim()
        ? "Excellent details — I've added these to your project brief."
        : 'No problem — you can share more details with our team after booking.';
    default:
      return 'Noted. Next question...';
  }
}
