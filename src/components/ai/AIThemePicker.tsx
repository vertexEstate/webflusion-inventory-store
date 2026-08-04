import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDownIcon, ChevronUpIcon, PaletteIcon, SparklesIcon } from 'lucide-react';
import { ThemeSuggestion } from '../../ai/themeSuggestions';

interface AIThemePickerProps {
  themes: ThemeSuggestion[];
  activeThemeId: string;
  onSelect: (theme: ThemeSuggestion) => void;
}

export function AIThemePicker({ themes, activeThemeId, onSelect }: AIThemePickerProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="pointer-events-none absolute bottom-4 right-4 z-30 max-w-[220px]">
      <div className="pointer-events-auto overflow-hidden border border-[#1A1A1A] bg-[#050505]/95 shadow-2xl backdrop-blur-md">
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="flex w-full items-center justify-between gap-2 border-b border-[#1A1A1A] px-3 py-2.5 text-left transition-colors hover:bg-[#0A0A0A]">
          <div className="flex items-center gap-2">
            <SparklesIcon className="h-3.5 w-3.5 text-wfaccent" />
            <div>
              <p className="text-[8px] uppercase tracking-[0.2em] text-wfaccent">AI Suggested</p>
              <p className="text-[10px] font-medium text-white">Color Themes</p>
            </div>
          </div>
          {expanded ? (
            <ChevronDownIcon className="h-3.5 w-3.5 shrink-0 text-gray-500" />
          ) : (
            <ChevronUpIcon className="h-3.5 w-3.5 shrink-0 text-gray-500" />
          )}
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden">
              <div className="max-h-[240px] space-y-1 overflow-y-auto p-2">
                {themes.map((theme) => {
                  const active = theme.id === activeThemeId;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => onSelect(theme)}
                      className={`flex w-full items-center gap-2.5 border px-2.5 py-2 text-left transition-all ${
                        active
                          ? 'border-wfaccent/50 bg-wfaccent/10'
                          : 'border-transparent hover:border-[#222] hover:bg-[#0A0A0A]'
                      }`}>
                      <div className="flex shrink-0 -space-x-1">
                        {[theme.primary, theme.secondary, theme.accent].map((color, i) => (
                          <span
                            key={i}
                            className="inline-block h-5 w-5 rounded-full border-2 border-[#050505]"
                            style={{ backgroundColor: color, zIndex: 3 - i }}
                          />
                        ))}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-[10px] text-white">{theme.name}</span>
                          {theme.recommended && (
                            <span className="shrink-0 text-[7px] uppercase tracking-wider text-wfaccent">AI</span>
                          )}
                        </div>
                        <span className="text-[8px] uppercase tracking-wider text-gray-500">{theme.tag}</span>
                      </div>
                      {active && <PaletteIcon className="h-3 w-3 shrink-0 text-wfaccent" />}
                    </button>
                  );
                })}
              </div>
              <p className="border-t border-[#1A1A1A] px-3 py-2 text-[8px] leading-relaxed text-gray-600">
                Same content · different theme. Tap a palette to preview instantly.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {!expanded && (
          <div className="flex gap-1 p-2">
            {themes.slice(0, 4).map((theme) => (
              <button
                key={theme.id}
                type="button"
                onClick={() => onSelect(theme)}
                title={theme.name}
                className={`h-6 w-6 rounded-full border-2 transition-transform hover:scale-110 ${
                  theme.id === activeThemeId ? 'border-wfaccent' : 'border-[#333]'
                }`}
                style={{ backgroundColor: theme.primary }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
