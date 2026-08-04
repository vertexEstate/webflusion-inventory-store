import { BookingRecord } from './types';
import { buildSmsPreview } from './store';

const API_BASE = import.meta.env.VITE_BOOKING_API_URL ?? '';

export interface SubmitResult {
  success: boolean;
  smsSent: boolean;
  smsMessage: string;
  bookingId: string;
}

export async function submitBookingToServer(record: BookingRecord): Promise<SubmitResult> {
  const smsMessage = buildSmsPreview(record);

  const payload = {
    ...record,
    smsMessage,
  };

  if (API_BASE || import.meta.env.DEV) {
    try {
      const res = await fetch(`${API_BASE}/api/booking`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        return {
          success: true,
          smsSent: Boolean(data.smsSent),
          smsMessage: data.smsMessage ?? smsMessage,
          bookingId: data.bookingId ?? record.id,
        };
      }
    } catch {
      /* fall through to local fallback */
    }
  }

  const adminBody = encodeURIComponent(formatAdminEmail(record, smsMessage));
  const adminSubject = encodeURIComponent(`New Booking: ${record.templateName ?? 'Custom'} — ${record.id}`);

  setTimeout(() => {
    window.open(`mailto:webflusion@gmail.com?subject=${adminSubject}&body=${adminBody}`, '_blank');
  }, 300);

  return {
    success: true,
    smsSent: false,
    smsMessage,
    bookingId: record.id,
  };
}

function formatAdminEmail(record: BookingRecord, smsMessage: string): string {
  const a = record.answers;
  return `NEW BOOKING RECEIVED

Reference: ${record.id}
Date: ${new Date(record.agreedAt).toLocaleString()}

CLIENT
Name: ${a.fullName}
Email: ${a.email}
Phone: ${a.phone}
Business: ${a.businessName}
Industry: ${a.businessType}
Location: ${a.city}, ${a.country}
Timeline: ${a.timeline}

TEMPLATE
${record.templateName ?? 'Custom website project'}
Price: ${record.templatePrice ? `$${record.templatePrice.toLocaleString()}` : 'TBD'}
License: ${record.templateLicense ?? 'Custom'}

Requirements:
${a.requirements || 'None specified'}

SMS TO SEND:
${smsMessage}

Client signed: ${record.clientSignedName}
`;
}
