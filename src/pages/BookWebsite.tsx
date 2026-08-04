import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, CalendarIcon, Loader2Icon, SparklesIcon } from 'lucide-react';
import { useProject } from '../admin/useProjects';
import { useBookingStore } from '../booking/store';
import { WizardChat } from '../components/ai/WizardChat';
import { WizardProgress } from '../components/ai/WizardProgress';
import { BookingInputField } from '../components/booking/BookingInput';
import { BookingReview } from '../components/booking/BookingReview';
import { BookingAgreementDoc } from '../components/booking/BookingAgreementDoc';
import { BookingSuccess } from '../components/booking/BookingSuccess';

export function BookWebsite() {
  const { id } = useParams();
  const project = useProject(id);

  const {
    initBooking,
    answers,
    wizardMessages,
    currentStepIndex,
    phase,
    getSteps,
    getCurrentStep,
    submitAnswer,
    goToAgreement,
    clientSignature,
    clientSignedName,
    agreedToTerms,
    bookingId,
    smsSent,
    smsMessage,
    projectName,
    projectPrice,
    projectLicense,
    setClientSignature,
    setClientSignedName,
    setAgreedToTerms,
    confirmBooking,
  } = useBookingStore();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (id && project) {
      initBooking({
        projectId: project.id,
        projectName: project.name,
        projectPrice: project.price,
        projectLicense: project.license,
        projectIndustry: project.industry,
      });
    } else {
      initBooking();
    }
  }, [id, project?.id]);

  const steps = getSteps();
  const currentStep = getCurrentStep();
  const isWizardDone = phase === 'wizard' && !currentStep;

  const handleSubmit = (value: string) => {
    if (!currentStep) return;
    submitAnswer(currentStep.field, value);
  };

  if (id && !project) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
        <h1 className="font-display italic text-4xl text-white">Template not found.</h1>
        <Link to="/" className="mt-6 text-[10px] uppercase tracking-widest text-gray-400 hover:text-white">
          Return to Inventory
        </Link>
      </div>
    );
  }

  const canSign =
    agreedToTerms && clientSignedName.trim().length > 2 && clientSignature.length > 100;

  return (
    <div className="min-h-screen bg-black pb-24 pt-24">
      <div className="mx-auto max-w-4xl px-6">
        <Link
          to={project ? `/project/${project.id}` : '/'}
          className="mb-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-500 hover:text-white">
          <ArrowLeftIcon className="h-3 w-3" /> {project ? `Back to ${project.name}` : 'Back to Marketplace'}
        </Link>

        <div className="mb-10 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-gray-500">
              <SparklesIcon className="h-3 w-3 text-wfaccent" /> AI Booking Assistant
            </div>
            <h1 className="font-display italic text-4xl text-white sm:text-5xl">
              {project ? `Book ${project.name}` : 'Book a Website'}.
            </h1>
            {project && (
              <p className="mt-2 text-sm text-gray-500">
                ${project.price.toLocaleString()} · {project.license} license · SMS confirmation included
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 border border-[#1A1A1A] bg-[#050505] px-4 py-2 text-[9px] uppercase tracking-widest text-gray-400">
            <CalendarIcon className="h-3.5 w-3.5 text-wfaccent" />
            {phase === 'success' ? 'Complete' : phase === 'agreement' ? 'Sign agreement' : phase === 'review' ? 'Review' : 'Step-by-step'}
          </div>
        </div>

        {phase === 'wizard' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="border border-[#1A1A1A] bg-[#050505] p-6">
                <WizardProgress
                  current={Math.min(currentStepIndex, steps.length - 1)}
                  total={steps.length}
                />
                <WizardChat messages={wizardMessages} />
                {currentStep && !isWizardDone && (
                  <>
                    <p className="mt-6 text-sm font-medium text-white">{currentStep.question}</p>
                    <BookingInputField step={currentStep} onSubmit={handleSubmit} />
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="sticky top-28 border border-[#1A1A1A] bg-[#050505] p-6">
                <p className="text-[9px] uppercase tracking-widest text-gray-500">Booking process</p>
                <ol className="mt-4 space-y-3 text-sm text-gray-400">
                  <li className={currentStepIndex >= 0 ? 'text-white' : ''}>① AI collects your details</li>
                  <li className={phase !== 'wizard' ? 'text-white' : ''}>② Review your summary</li>
                  <li>③ Sign official agreement</li>
                  <li>④ SMS confirmation sent</li>
                </ol>
                {answers.phone && (
                  <p className="mt-6 border-t border-[#1A1A1A] pt-4 text-xs text-gray-500">
                    SMS will be sent to <span className="text-white">{answers.phone}</span>
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {phase === 'review' && (
          <div className="max-w-xl">
            <WizardChat messages={wizardMessages.slice(-2)} />
            <BookingReview
              answers={answers}
              templateName={projectName || project?.name}
              templatePrice={projectPrice || project?.price}
              onContinue={goToAgreement}
            />
          </div>
        )}

        {phase === 'agreement' && (
          <div className="space-y-8">
            <BookingAgreementDoc
              bookingId={bookingId}
              answers={answers}
              templateName={projectName || project?.name}
              templatePrice={projectPrice || project?.price}
              templateLicense={projectLicense || project?.license}
              clientSignature={clientSignature}
              clientSignedName={clientSignedName}
              agreedToTerms={agreedToTerms}
              onSignatureChange={setClientSignature}
              onSignedNameChange={setClientSignedName}
              onAgreedChange={setAgreedToTerms}
            />
            <div className="flex justify-center">
              <button
                type="button"
                disabled={!canSign}
                onClick={() => confirmBooking()}
                className="bg-wfaccent px-10 py-4 text-[10px] font-semibold uppercase tracking-widest text-black hover:bg-yellow-400 disabled:opacity-40">
                Sign & Confirm Booking · Send SMS
              </button>
            </div>
          </div>
        )}

        {phase === 'processing' && (
          <div className="flex flex-col items-center py-24 text-center">
            <Loader2Icon className="h-10 w-10 animate-spin text-wfaccent" />
            <p className="mt-6 text-sm text-gray-400">Processing agreement & sending SMS to {answers.phone}...</p>
          </div>
        )}

        {phase === 'success' && (
          <BookingSuccess
            bookingId={bookingId}
            phone={answers.phone}
            smsSent={smsSent}
            smsMessage={smsMessage}
            templateName={projectName || project?.name}
          />
        )}
      </div>
    </div>
  );
}
