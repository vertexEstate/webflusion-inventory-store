import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, SparklesIcon } from 'lucide-react';
import { useProject } from '../admin/useProjects';
import { usePersonalizationStore } from '../ai/store';
import { generateContent } from '../ai/contentGenerator';
import { getPreviewUrl } from '../ai/projectDemo';
import { WizardProgress } from '../components/ai/WizardProgress';
import { WizardChat } from '../components/ai/WizardChat';
import { WizardInputField } from '../components/ai/WizardInput';
import { WizardReview } from '../components/ai/WizardReview';
import { WizardFinalActions } from '../components/ai/WizardFinalActions';
import { LivePreviewFrame } from '../components/ai/LivePreviewFrame';
import { ThemedLivePreview } from '../components/ai/ThemedLivePreview';
import { AIDesignAssistant } from '../components/ai/AIDesignAssistant';
import { DemoDisclaimerModal } from '../components/ai/DemoDisclaimer';

export function AIPersonalize() {
  const { id } = useParams();
  const project = useProject(id);
  const [previewKey, setPreviewKey] = useState(0);

  const {
    initProject,
    answers,
    generatedContent,
    design,
    wizardMessages,
    chatMessages,
    currentStepIndex,
    phase,
    getSteps,
    getCurrentStep,
    submitIntro,
    submitAnswer,
    goToReview,
    goToPreview,
    sendDesignCommand,
    regenerateContent,
    applyTheme,
  } = usePersonalizationStore();

  useEffect(() => {
    if (id) initProject(id);
  }, [id, initProject]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [phase]);

  const steps = getSteps();
  const currentStep = getCurrentStep();
  const content = generatedContent ?? generateContent(answers);
  const isWizardComplete = currentStepIndex >= steps.length;

  const autosaveLabel = useMemo(() => {
    const last = usePersonalizationStore.getState().lastSaved;
    if (!last) return null;
    return `Autosaved ${new Date(last).toLocaleTimeString()}`;
  }, [answers, currentStepIndex, phase]);

  const previewUrl = project
    ? answers.businessName
      ? `${answers.businessName.toLowerCase().replace(/\s+/g, '-')}.webflusion.app`
      : getPreviewUrl(project)
    : '';

  if (!project) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
        <h1 className="font-display italic text-4xl text-white">Project not found.</h1>
        <Link to="/" className="mt-6 text-[10px] uppercase tracking-widest text-gray-400 hover:text-white">
          Return to Inventory
        </Link>
      </div>
    );
  }

  const handleSubmit = (value: string | string[]) => {
    if (!currentStep) return;

    if (currentStep.id === 'intro') {
      submitIntro(typeof value === 'string' ? value : value.join(' '));
      return;
    }

    submitAnswer(currentStep.field as string, value);

    if (currentStepIndex + 1 >= steps.length) {
      setTimeout(() => goToReview(), 300);
    }
  };

  const handleSkip = () => {
    if (!currentStep) return;
    submitAnswer(currentStep.field as string, '');
    if (currentStepIndex + 1 >= steps.length) {
      setTimeout(() => goToReview(), 300);
    }
  };

  const handleRefresh = () => {
    regenerateContent();
    setPreviewKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen bg-black">
      <DemoDisclaimerModal projectName={project.name} />
      {/* Studio top bar — replaces marketplace navbar on personalize page */}
      <header className="sticky top-0 z-50 border-b border-[#1A1A1A] bg-black/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1800px] items-center justify-between px-4 py-3 md:px-6">
          <Link
            to={`/project/${project.id}`}
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-500 transition-colors hover:text-white">
            <ArrowLeftIcon className="h-3 w-3" /> Back
          </Link>
          <div className="flex items-center gap-2">
            <img src="/Logo_circle_only_white_colour.png" alt="" className="h-5 w-5 opacity-80" />
            <span className="font-display italic text-lg text-white">webflusion.</span>
            <span className="ml-2 hidden text-[9px] uppercase tracking-widest text-gray-600 sm:inline">
              AI Studio
            </span>
          </div>
          <div className="flex items-center gap-2">
            {autosaveLabel && <span className="hidden text-[9px] text-gray-600 md:inline">{autosaveLabel}</span>}
            <div className="flex items-center gap-1.5 border border-wfaccent/20 bg-wfaccent/5 px-2.5 py-1">
              <SparklesIcon className="h-3 w-3 text-wfaccent" />
              <span className="text-[8px] uppercase tracking-widest text-wfaccent">Live Preview</span>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1800px] px-4 py-6 md:px-6 md:py-8">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Live Preview — primary focus */}
        <div className="order-1 xl:order-2 xl:col-span-8">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gray-500">Live Website Preview</p>
                <p className="mt-1 text-xs text-gray-600">Scroll inside the frame · switch device · go fullscreen</p>
              </div>
            </div>
            <LivePreviewFrame
              key={previewKey}
              url={previewUrl}
              onRefresh={handleRefresh}
              height="min(80vh, 900px)">
              <ThemedLivePreview
                answers={answers}
                content={content}
                design={design}
                onThemeChange={(theme) => applyTheme(theme)}
              />
            </LivePreviewFrame>
          </motion.div>
        </div>

        {/* Wizard sidebar */}
        <div className="order-2 xl:order-1 xl:col-span-4">
          <div className="space-y-4 xl:sticky xl:top-24">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-2">
              <h1 className="font-display text-2xl text-white md:text-3xl">
                Personalize <span className="italic">{project.name}</span>
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Answer questions and watch your site update live in the preview.
              </p>
            </motion.div>

            {phase === 'wizard' && (
              <div className="border border-[#1A1A1A] bg-[#050505] p-5">
                {!isWizardComplete && currentStep && (
                  <>
                    <WizardProgress current={currentStepIndex} total={steps.length} />
                    <WizardChat messages={wizardMessages} />
                    <WizardInputField
                      step={currentStep}
                      onSubmit={handleSubmit}
                      onSkip={currentStep.optional ? handleSkip : undefined}
                    />
                  </>
                )}
                {isWizardComplete && (
                  <WizardReview
                    answers={answers}
                    onConfirm={goToPreview}
                    onEdit={() =>
                      usePersonalizationStore.setState({
                        phase: 'wizard',
                        currentStepIndex: Math.max(0, steps.length - 1),
                      })
                    }
                  />
                )}
              </div>
            )}

            {phase === 'review' && (
              <div className="border border-[#1A1A1A] bg-[#050505] p-5">
                <WizardReview
                  answers={answers}
                  onConfirm={goToPreview}
                  onEdit={() => usePersonalizationStore.setState({ phase: 'wizard' })}
                />
              </div>
            )}

            {phase === 'preview' && (
              <WizardFinalActions
                project={project}
                businessName={answers.businessName}
                onContinueEditing={() => usePersonalizationStore.setState({ phase: 'wizard' })}
              />
            )}

            <div className={phase === 'wizard' ? 'h-[240px] xl:h-[320px]' : 'h-[280px]'}>
              <AIDesignAssistant messages={chatMessages} onSend={sendDesignCommand} />
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
