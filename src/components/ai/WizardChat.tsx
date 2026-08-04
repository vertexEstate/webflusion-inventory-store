import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { SparklesIcon } from 'lucide-react';
import { ChatMessage } from '../../ai/types';

interface WizardChatProps {
  messages: ChatMessage[];
}

export function WizardChat({ messages }: WizardChatProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex max-h-[320px] flex-col gap-4 overflow-y-auto pr-2">
      {messages.map((msg) => (
        <motion.div
          key={msg.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
          {msg.role === 'assistant' && (
            <div className="mr-2 mt-1 flex h-6 w-6 shrink-0 items-center justify-center border border-wfaccent/30 bg-wfaccent/10">
              <SparklesIcon className="h-3 w-3 text-wfaccent" />
            </div>
          )}
          <div
            className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed ${
              msg.role === 'user'
                ? 'bg-white text-black'
                : 'border border-[#1A1A1A] bg-[#0A0A0A] text-gray-300'
            }`}>
            {msg.content}
          </div>
        </motion.div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
