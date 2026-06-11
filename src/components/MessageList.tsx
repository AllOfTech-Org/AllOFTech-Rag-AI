import { useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import type { Message } from '../types/chat';
import { MessageBubble } from './MessageBubble';
import { StarterPrompts } from './StarterPrompts';

interface MessageListProps {
  messages: Message[];
  onSelectPrompt: (text: string) => void;
  onConfirmLead: () => void;
  onEditLead: () => void;
  isLeadActionLoading: boolean;
}

export function MessageList({
  messages,
  onSelectPrompt,
  onConfirmLead,
  onEditLead,
  isLeadActionLoading,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages]);

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto"
      role="log"
      aria-live="polite"
      aria-label="Chat messages"
    >
      <div className="min-h-full flex flex-col justify-end">
        {messages.length === 0 ? (
          <div className="flex flex-col justify-center items-center flex-1 py-12 px-4">
            <StarterPrompts onSelect={onSelectPrompt} />
          </div>
        ) : (
          <div className="px-4 py-6 max-w-4xl mx-auto w-full space-y-4">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <MessageBubble
                  key={msg.id}
                  message={msg}
                  onConfirmLead={onConfirmLead}
                  onEditLead={onEditLead}
                  isLeadActionLoading={isLeadActionLoading}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
        <div ref={bottomRef} className="h-px" />
      </div>
    </div>
  );
}
