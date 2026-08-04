import React from 'react';
import { BookingAnswers } from '../../booking/types';

interface BookingReviewProps {
  answers: BookingAnswers;
  templateName?: string;
  templatePrice?: number;
  onContinue: () => void;
}

export function BookingReview({ answers, templateName, templatePrice, onContinue }: BookingReviewProps) {
  const rows: [string, string][] = [
    ['Full Name', answers.fullName],
    ['Email', answers.email],
    ['Phone (SMS)', answers.phone],
    ['Business', answers.businessName],
    ['Industry', answers.businessType],
    ['Location', `${answers.city}, ${answers.country}`],
    ['Timeline', answers.timeline],
    ['Template', templateName ?? 'Custom website project'],
  ];

  if (templatePrice) rows.push(['License Price', `$${templatePrice.toLocaleString()}`]);
  if (answers.requirements) rows.push(['Requirements', answers.requirements]);

  return (
    <div className="space-y-6">
      <div className="border border-[#1A1A1A] bg-[#0A0A0A] p-6">
        <p className="text-[9px] uppercase tracking-widest text-gray-500">Booking summary</p>
        <table className="mt-4 w-full text-sm">
          <tbody>
            {rows.map(([label, val]) => (
              <tr key={label} className="border-b border-[#1A1A1A] last:border-0">
                <td className="py-3 pr-4 text-gray-500">{label}</td>
                <td className="py-3 text-white">{val}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-gray-500">
        Next: review and sign your official Webflusion agreement. An SMS confirmation will be sent to{' '}
        <span className="text-white">{answers.phone}</span>.
      </p>

      <button
        type="button"
        onClick={onContinue}
        className="bg-wfaccent px-8 py-3 text-[10px] font-semibold uppercase tracking-widest text-black hover:bg-yellow-400">
        Continue to Agreement →
      </button>
    </div>
  );
}
