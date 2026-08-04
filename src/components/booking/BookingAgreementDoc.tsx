import React from 'react';
import { FileTextIcon } from 'lucide-react';
import { buildAgreementSections } from '../../booking/agreementContent';
import { BookingAnswers } from '../../booking/types';
import { SignaturePad } from './SignaturePad';

interface BookingAgreementDocProps {
  bookingId: string;
  answers: BookingAnswers;
  templateName?: string;
  templatePrice?: number;
  templateLicense?: string;
  clientSignature: string;
  clientSignedName: string;
  agreedToTerms: boolean;
  onSignatureChange: (dataUrl: string) => void;
  onSignedNameChange: (name: string) => void;
  onAgreedChange: (v: boolean) => void;
}

export function BookingAgreementDoc({
  bookingId,
  answers,
  templateName,
  templatePrice,
  templateLicense,
  clientSignature,
  clientSignedName,
  agreedToTerms,
  onSignatureChange,
  onSignedNameChange,
  onAgreedChange,
}: BookingAgreementDocProps) {
  const doc = buildAgreementSections({
    bookingId,
    answers,
    templateName,
    templatePrice,
    templateLicense,
  });

  return (
    <div className="mx-auto max-w-2xl">
      <div
        className="relative overflow-hidden border border-[#ddd] bg-[#faf9f6] text-gray-900 shadow-2xl"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.02) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}>
        <div className="border-b border-[#ddd] bg-white/80 px-8 py-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src="/Logo_circle_only_white_colour.png" alt="" className="h-8 w-8 invert" />
              <div>
                <p className="font-display italic text-xl text-black">webflusion.</p>
                <p className="text-[9px] uppercase tracking-widest text-gray-500">Digital Studio</p>
              </div>
            </div>
            <div className="text-right text-[10px] text-gray-500">
              <p>Ref: {doc.reference}</p>
              <p>{doc.date}</p>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-2 border-t border-[#eee] pt-4">
            <FileTextIcon className="h-4 w-4 text-gray-400" />
            <h2 className="text-sm font-semibold uppercase tracking-wider text-black">{doc.title}</h2>
          </div>
        </div>

        <div className="space-y-6 px-8 py-8 text-sm leading-relaxed text-gray-800">
          <div className="grid gap-4 border border-[#e5e5e5] bg-white/60 p-4 sm:grid-cols-2">
            <div>
              <p className="text-[9px] uppercase tracking-widest text-gray-500">Provider</p>
              <p className="mt-1 font-medium">{doc.parties.provider}</p>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-widest text-gray-500">Client</p>
              <p className="mt-1 font-medium">{doc.parties.client}</p>
            </div>
          </div>

          <div className="border border-[#e5e5e5] bg-white/60 p-4">
            <p className="text-[9px] uppercase tracking-widest text-gray-500">Selected template</p>
            <p className="mt-1 font-display text-lg text-black">{doc.template}</p>
            <div className="mt-3 flex flex-wrap gap-6 text-xs">
              <span>
                <strong>License:</strong> {doc.license}
              </span>
              <span>
                <strong>Fee:</strong> {doc.price}
              </span>
            </div>
          </div>

          <div>
            <p className="mb-2 text-[9px] uppercase tracking-widest text-gray-500">Client information</p>
            <table className="w-full border border-[#e5e5e5] bg-white/60 text-xs">
              <tbody>
                {doc.clientDetails.map(([label, val]) => (
                  <tr key={label} className="border-b border-[#eee] last:border-0">
                    <td className="w-1/3 px-3 py-2 font-medium text-gray-600">{label}</td>
                    <td className="px-3 py-2">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {doc.clauses.map((c) => (
            <div key={c.heading}>
              <h3 className="font-semibold text-black">{c.heading}</h3>
              <p className="mt-1 text-gray-700">{c.body}</p>
            </div>
          ))}

          <div className="grid gap-8 border-t border-[#ddd] pt-8 sm:grid-cols-2">
            <div>
              <p className="text-[9px] uppercase tracking-widest text-gray-500">Authorized — Webflusion</p>
              <div className="mt-4 border-b border-gray-400 pb-1">
                <p
                  className="font-['Brush_Script_MT',cursive] text-3xl text-black"
                  style={{ fontFamily: '"Segoe Script", "Brush Script MT", cursive' }}>
                  Webflusion Studio
                </p>
              </div>
              <p className="mt-2 text-xs text-gray-600">Authorized Representative</p>
              <p className="text-xs text-gray-500">{doc.date}</p>
              <img src="/Logo_circle_only_white_colour.png" alt="" className="mt-3 h-6 w-6 invert opacity-60" />
            </div>

            <div>
              <p className="text-[9px] uppercase tracking-widest text-gray-500">Client signature</p>
              <div className="mt-4">
                <SignaturePad value={clientSignature} onChange={onSignatureChange} />
              </div>
              <input
                value={clientSignedName}
                onChange={(e) => onSignedNameChange(e.target.value)}
                placeholder="Type your full name"
                className="mt-3 w-full border border-[#ccc] bg-white px-3 py-2 text-sm text-black outline-none focus:border-black/40"
              />
              <p className="mt-2 text-xs text-gray-500">Date: {doc.date}</p>
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-3 border border-[#e5e5e5] bg-white/80 p-4">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={(e) => onAgreedChange(e.target.checked)}
              className="mt-0.5 accent-black"
            />
            <span className="text-xs leading-relaxed text-gray-700">
              I have read and agree to the Website Template License & Development Agreement. I authorize Webflusion to
              contact me and send booking confirmation to my phone number ({answers.phone}).
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}
