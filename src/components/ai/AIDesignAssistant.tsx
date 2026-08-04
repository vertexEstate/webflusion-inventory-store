import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SendIcon, SparklesIcon } from 'lucide-react';
import { ChatMessage } from '../../ai/types';

interface AIDesignAssistantProps {
  messages: ChatMessage[];
  onSend: (command: string) => void;
}

const SUGGESTIONS = [
  'Make it more premium',
  'Use dark colors',
  'Use blue branding',
  'Rewrite hero',
  'Improve CTA',
  'Make it modern',
];

export function AIDesignAssistant({ messages, onSend }: AIDesignAssistantProps) {
  const [input, setInput] = useState('');
  const listRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSend(input.trim());
    setInput('');
  };

  return (
    <div className="flex h-full flex-col border border-[#1A1A1A] bg-[#050505]">
      <div className="flex items-center gap-2 border-b border-[#1A1A1A] px-4 py-3">
        <SparklesIcon className="h-4 w-4 text-wfaccent" />
        <span className="text-[10px] uppercase tracking-widest text-white">AI Design Assistant</span>
      </div>

      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 && (
          <p className="text-xs leading-relaxed text-gray-500">
            Ask me to change colors, rewrite copy, or adjust the design. Try: "Make it more premium" or "Use blue branding".
          </p>
        )}
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-xs leading-relaxed ${msg.role === 'user' ? 'ml-4 text-right text-gray-400' : 'text-gray-300'}`}>
            <span className={msg.role === 'user' ? 'inline-block bg-[#1A1A1A] px-3 py-2' : ''}>{msg.content}</span>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-[#1A1A1A] p-3">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onSend(s)}
            className="border border-[#222] px-2 py-1 text-[8px] uppercase tracking-wider text-gray-500 transition-colors hover:border-wfaccent/30 hover:text-wfaccent">
            {s}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex border-t border-[#1A1A1A]">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a design command..."
          className="flex-1 bg-transparent px-4 py-3 text-xs text-white outline-none placeholder:text-gray-600"
        />
        <button type="submit" className="px-4 text-wfaccent transition-colors hover:text-white">
          <SendIcon className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
