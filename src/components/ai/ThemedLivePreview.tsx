import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { PersonalizationAnswers, DesignPreferences, GeneratedContent } from '../../ai/types';
import {
  getThemeSuggestions,
  themeToBrandColors,
  themeToDesign,
  ThemeSuggestion,
} from '../../ai/themeSuggestions';
import { LiveWebsitePreview } from './LiveWebsitePreview';
import { AIThemePicker } from './AIThemePicker';

interface ThemedLivePreviewProps {
  answers: PersonalizationAnswers;
  content: GeneratedContent;
  design: DesignPreferences;
  onThemeChange?: (theme: ThemeSuggestion, colors: ReturnType<typeof themeToBrandColors>, design: DesignPreferences) => void;
}

export function ThemedLivePreview({ answers, content, design, onThemeChange }: ThemedLivePreviewProps) {
  const themes = useMemo(
    () => getThemeSuggestions(answers.businessType),
    [answers.businessType]
  );

  const [activeThemeId, setActiveThemeId] = useState(() => themes.find((t) => t.recommended)?.id ?? themes[0]?.id ?? '');

  useEffect(() => {
    const recommended = themes.find((t) => t.recommended) ?? themes[0];
    if (recommended && !themes.some((t) => t.id === activeThemeId)) {
      setActiveThemeId(recommended.id);
    }
  }, [themes, activeThemeId]);

  const activeTheme = themes.find((t) => t.id === activeThemeId) ?? themes[0];

  const previewAnswers: PersonalizationAnswers = activeTheme
    ? { ...answers, brandColors: themeToBrandColors(activeTheme) }
    : answers;

  const previewDesign: DesignPreferences = activeTheme ? themeToDesign(activeTheme) : design;

  const handleSelect = (theme: ThemeSuggestion) => {
    setActiveThemeId(theme.id);
    const colors = themeToBrandColors(theme);
    const newDesign = themeToDesign(theme);
    onThemeChange?.(theme, colors, newDesign);
  };

  if (!activeTheme) {
    return <LiveWebsitePreview answers={answers} content={content} design={design} />;
  }

  return (
    <div className="relative min-h-full">
      <motion.div
        key={activeThemeId}
        initial={{ opacity: 0.85 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}>
        <LiveWebsitePreview answers={previewAnswers} content={content} design={previewDesign} />
      </motion.div>
      <AIThemePicker themes={themes} activeThemeId={activeThemeId} onSelect={handleSelect} />
    </div>
  );
}
