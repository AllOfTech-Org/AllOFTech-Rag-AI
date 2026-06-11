import { useRef, useEffect, type KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MAX_CHARS = 2000;

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  onStop: () => void;
  isStreaming: boolean;
  disabled?: boolean;
  helperText?: string | null;
  focusSignal?: number;
}

export function ChatInput({
  value,
  onChange,
  onSend,
  onStop,
  isStreaming,
  disabled = false,
  helperText,
  focusSignal = 0,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const charCount = value.length;
  const isOverLimit = charCount > MAX_CHARS;
  const canSend = !isStreaming && !disabled && charCount > 0 && !isOverLimit;

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = `${Math.min(ta.scrollHeight, 180)}px`;
  }, [value]);

  useEffect(() => {
    if (focusSignal === 0 || disabled) return;
    textareaRef.current?.focus();
  }, [disabled, focusSignal]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (canSend) onSend();
    }
  };

  const charFraction = charCount / MAX_CHARS;
  const counterColor =
    isOverLimit ? 'text-red-400'
    : charFraction > 0.85 ? 'text-amber-400'
    : 'text-slate-600';

  return (
    <div className="flex-shrink-0 px-4 pb-5 pt-2">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="relative rounded-2xl overflow-hidden"
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: 'rgba(10,16,36,0.8)',
            border: isOverLimit
              ? '1px solid rgba(239,68,68,0.4)'
              : '1px solid rgba(99,102,241,0.15)',
            backdropFilter: 'blur(32px)',
            WebkitBackdropFilter: 'blur(32px)',
            boxShadow: isStreaming
              ? '0 0 0 1px rgba(99,102,241,0.3), 0 0 40px rgba(99,102,241,0.12), 0 8px 32px rgba(0,0,0,0.4)'
              : '0 8px 32px rgba(0,0,0,0.3)',
            transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
          }}
        >
          {/* Focus glow ring (always via css focus-within) */}
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 focus-within-glow"
            style={{
              boxShadow: '0 0 0 1px rgba(99,102,241,0.4), 0 0 32px rgba(99,102,241,0.1)',
              transition: 'opacity 0.2s',
            }}
          />

          {/* Streaming shimmer bar */}
          {isStreaming && (
            <div className="absolute top-0 left-0 right-0 h-px overflow-hidden">
              <motion.div
                className="h-full w-1/3"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.8), rgba(34,211,238,0.6), transparent)',
                }}
                animate={{ x: ['-100%', '400%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          )}

          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={disabled ? 'API server is offline…' : 'Ask about AllOfTech\'s services, AI/ML solutions, pricing…'}
            disabled={disabled}
            rows={1}
            className="w-full bg-transparent text-slate-200 placeholder-slate-600 text-sm leading-relaxed px-4 pt-4 pb-14 outline-none resize-none"
            style={{ minHeight: '56px' }}
            aria-label="Chat message input"
            aria-describedby="char-counter"
          />

          {/* Bottom bar */}
          <div
            className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-3 py-2"
            style={{ borderTop: '1px solid rgba(148,163,184,0.06)' }}
          >
            {/* Left side */}
            <div className="flex items-center gap-2">
              <span
                id="char-counter"
                className={`text-[11px] font-mono tabular-nums transition-colors duration-200 ${counterColor}`}
                aria-live="polite"
              >
                {charCount > 0 ? `${charCount} / ${MAX_CHARS}` : ''}
              </span>
              {charCount === 0 && !disabled && (
                <span
                  className={`text-[11px] select-none ${
                    helperText ? 'text-indigo-300' : 'hidden text-slate-700 md:inline'
                  }`}
                >
                  {helperText ?? 'Enter to send · Shift+Enter for newline'}
                </span>
              )}
              {isOverLimit && (
                <span className="text-[11px] text-red-400 font-medium">Message too long</span>
              )}
            </div>

            {/* Right side */}
            <AnimatePresence mode="wait">
              {isStreaming ? (
                <motion.button
                  key="stop"
                  onClick={onStop}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold"
                  style={{
                    background: 'rgba(239,68,68,0.1)',
                    border: '1px solid rgba(239,68,68,0.3)',
                    color: '#f87171',
                    boxShadow: '0 0 12px rgba(239,68,68,0.1)',
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ boxShadow: '0 0 20px rgba(239,68,68,0.2)', scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Stop generating response"
                >
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="6" y="6" width="12" height="12" rx="2" />
                    </svg>
                  </motion.span>
                  Stop
                </motion.button>
              ) : (
                <motion.button
                  key="send"
                  onClick={onSend}
                  disabled={!canSend}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200"
                  style={canSend ? {
                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                    color: 'white',
                    boxShadow: '0 4px 16px rgba(99,102,241,0.4)',
                  } : {
                    background: 'rgba(30,41,59,0.6)',
                    color: 'rgba(148,163,184,0.4)',
                    border: '1px solid rgba(148,163,184,0.06)',
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={canSend ? { scale: 1.04, boxShadow: '0 4px 24px rgba(99,102,241,0.6)' } : {}}
                  whileTap={canSend ? { scale: 0.95 } : {}}
                  aria-label="Send message"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                  Send
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
