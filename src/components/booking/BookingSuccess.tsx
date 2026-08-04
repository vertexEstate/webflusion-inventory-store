import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2Icon, MessageSquareIcon, MailIcon, ArrowLeftIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BookingSuccessProps {
  bookingId: string;
  phone: string;
  smsSent: boolean;
  smsMessage: string;
  templateName?: string;
}

export function BookingSuccess({ bookingId, phone, smsSent, smsMessage, templateName }: BookingSuccessProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-lg text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center border border-emerald-500/30 bg-emerald-500/10">
        <CheckCircle2Icon className="h-8 w-8 text-emerald-400" />
      </div>

      <h2 className="mt-6 font-display italic text-4xl text-white">Booking confirmed.</h2>
      <p className="mt-3 text-sm text-gray-500">
        Reference <span className="font-mono text-wfaccent">{bookingId}</span>
        {templateName && (
          <>
            {' '}
            · <span className="text-white">{templateName}</span>
          </>
        )}
      </p>

      <div className="mt-8 space-y-4 text-left">
        <div className="border border-[#1A1A1A] bg-[#0A0A0A] p-5">
          <div className="flex items-center gap-2 text-[9px] uppercase tracking-widest text-gray-500">
            <MessageSquareIcon className="h-3.5 w-3.5" /> SMS confirmation
            {smsSent ? (
              <span className="ml-auto text-emerald-400">Delivered</span>
            ) : (
              <span className="ml-auto text-wfaccent">Queued</span>
            )}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-gray-400">To: {phone}</p>
          <div className="mt-3 border border-[#222] bg-[#050505] p-4 font-mono text-xs leading-relaxed text-gray-300">
            {smsMessage}
          </div>
          {!smsSent && (
            <p className="mt-3 text-[10px] text-gray-600">
              SMS delivery requires server setup. Your booking is saved — our team will also email you shortly.
            </p>
          )}
        </div>

        <div className="border border-[#1A1A1A] bg-[#0A0A0A] p-5">
          <div className="flex items-center gap-2 text-[9px] uppercase tracking-widest text-gray-500">
            <MailIcon className="h-3.5 w-3.5" /> What happens next
          </div>
          <ul className="mt-3 space-y-2 text-sm text-gray-400">
            <li>1. Webflusion team reviews your signed agreement</li>
            <li>2. We contact you within 24 hours</li>
            <li>3. We replace demo content with your real info & custom design</li>
            <li>4. Your website goes live</li>
          </ul>
        </div>
      </div>

      <Link
        to="/"
        className="mt-10 inline-flex items-center gap-2 bg-white px-8 py-3 text-[10px] font-semibold uppercase tracking-widest text-black hover:bg-gray-200">
        <ArrowLeftIcon className="h-3.5 w-3.5" /> Back to Marketplace
      </Link>
    </motion.div>
  );
}
