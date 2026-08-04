import { BookingAnswers, BookingRecord } from './types';

export function buildAgreementSections(record: Partial<BookingRecord> & { answers: BookingAnswers; bookingId: string }) {
  const { answers, bookingId, templateName, templatePrice, templateLicense } = record;
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const price = templatePrice ? `$${templatePrice.toLocaleString()} USD` : 'As quoted by Webflusion';
  const template = templateName ?? 'Custom Website Development Project';
  const license = templateLicense ?? 'Custom';

  return {
    date,
    title: 'Website Template License & Development Agreement',
    reference: bookingId,
    parties: {
      provider: 'Webflusion Digital Studio ("Provider")',
      client: `${answers.fullName} / ${answers.businessName} ("Client")`,
    },
    template,
    price,
    license,
    clauses: [
      {
        heading: '1. Scope of Services',
        body: `Provider agrees to deliver the website project based on the selected template "${template}" (${license} license), customized with Client's business information, branding, and content. Demo/AI-generated content shown during preview will be replaced with Client's authentic materials prior to launch.`,
      },
      {
        heading: '2. Project Timeline',
        body: `Client requested timeline: ${answers.timeline || 'To be confirmed'}. Provider will contact Client within 24 hours of signing to confirm milestones, content collection, and launch date.`,
      },
      {
        heading: '3. Client Responsibilities',
        body: 'Client agrees to provide accurate business information, logos, images, and content in a timely manner. Delays in content delivery may affect the launch schedule.',
      },
      {
        heading: '4. License & Ownership',
        body: `Upon full payment, Client receives rights as defined by the ${license} license tier. Provider retains rights to underlying framework code unless otherwise agreed in writing.`,
      },
      {
        heading: '5. Payment Terms',
        body: `Agreed license fee: ${price}. Payment schedule and methods will be confirmed by Provider's team after this agreement is signed. Work commences upon initial payment or as mutually agreed.`,
      },
      {
        heading: '6. Revisions & Support',
        body: 'Provider includes reasonable design revisions during the build phase. Post-launch support terms will be outlined in the project handoff document.',
      },
      {
        heading: '7. Confidentiality',
        body: 'Both parties agree to keep proprietary business information confidential and use it solely for project delivery.',
      },
      {
        heading: '8. Cancellation',
        body: 'Either party may cancel before development begins with written notice. Fees for work already completed remain payable.',
      },
    ],
    clientDetails: [
      ['Full Name', answers.fullName],
      ['Email', answers.email],
      ['Phone', answers.phone],
      ['Business', answers.businessName],
      ['Industry', answers.businessType],
      ['Location', `${answers.city}, ${answers.country}`],
      ['Special Requirements', answers.requirements || 'None specified'],
    ],
  };
}
