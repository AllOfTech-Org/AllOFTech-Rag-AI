import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Message } from '../types/chat';
import { LeadConfirmationCard } from './LeadConfirmationCard';
import { SourceBadge } from './SourceBadge';
import { TypingIndicator } from './TypingIndicator';

interface MessageBubbleProps {
  message: Message;
  onConfirmLead: () => void;
  onEditLead: () => void;
  isLeadActionLoading: boolean;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function MessageBubble({
  message,
  onConfirmLead,
  onEditLead,
  isLeadActionLoading,
}: MessageBubbleProps) {
  const isUser = message.role === 'user';
  const isEmpty = message.content === '' && message.isStreaming;

  return (
    <motion.div
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Avatar */}
      <div className="flex-shrink-0 mt-0.5">
        {isUser ? (
          <motion.div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              boxShadow: '0 0 16px rgba(99,102,241,0.4), 0 2px 8px rgba(0,0,0,0.4)',
            }}
            whileHover={{ scale: 1.1 }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </motion.div>
        ) : (
          <motion.div
            className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0"
            style={{
              border: '1px solid rgba(99,102,241,0.3)',
              boxShadow: '0 0 16px rgba(99,102,241,0.2), 0 2px 8px rgba(0,0,0,0.4)',
            }}
            whileHover={{ scale: 1.1 }}
            animate={message.isStreaming ? {
              boxShadow: ['0 0 12px rgba(99,102,241,0.2)', '0 0 24px rgba(99,102,241,0.5)', '0 0 12px rgba(99,102,241,0.2)'],
            } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <img
              src="/logo.jpg"
              alt="AllOfTech"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </motion.div>
        )}
      </div>

      {/* Bubble content */}
      <div className={`flex flex-col gap-2 max-w-[80%] sm:max-w-[72%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`relative rounded-2xl px-4 py-3 ${isUser ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}
          style={isUser ? {
            background: 'linear-gradient(135deg, rgba(99,102,241,0.22) 0%, rgba(139,92,246,0.18) 100%)',
            border: '1px solid rgba(99,102,241,0.28)',
            boxShadow: '0 4px 24px rgba(99,102,241,0.12), 0 1px 0 rgba(255,255,255,0.05) inset',
            backdropFilter: 'blur(12px)',
          } : {
            background: 'rgba(15,23,42,0.65)',
            border: '1px solid rgba(148,163,184,0.10)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.25), 0 1px 0 rgba(255,255,255,0.03) inset',
            backdropFilter: 'blur(20px)',
          }}
        >
          {/* Shimmer on streaming */}
          {message.isStreaming && !isUser && (
            <div
              className="absolute inset-0 rounded-2xl rounded-tl-sm overflow-hidden pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.04) 50%, transparent 100%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 2s infinite',
              }}
            />
          )}

          {isEmpty ? (
            <TypingIndicator />
          ) : isUser ? (
            <p className="text-sm leading-relaxed text-slate-100 whitespace-pre-wrap break-words">
              {message.content}
            </p>
          ) : (
            <div className="prose-chat text-sm text-slate-200 break-words">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
              {message.isStreaming && (
                <motion.span
                  className="inline-block w-0.5 h-[1em] bg-indigo-400 ml-0.5 align-text-bottom rounded-full"
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                />
              )}
            </div>
          )}
        </div>

        {/* Sources */}
        {!isUser && message.sources && message.sources.length > 0 && !message.isStreaming && (
          <motion.div
            className="flex flex-wrap gap-1.5"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <span className="text-[10px] text-slate-600 self-center">Sources:</span>
            {message.sources.map((src, i) => (
              <SourceBadge key={`${src.source}-${i}`} source={src} index={i} />
            ))}
          </motion.div>
        )}

        {!isUser && message.lead?.confirmation_required === true && !message.isStreaming && (
          <LeadConfirmationCard
            lead={message.lead}
            onConfirm={onConfirmLead}
            onEdit={onEditLead}
            isLoading={isLeadActionLoading}
          />
        )}

        {/* Timestamp */}
        <span className="text-[10px] text-slate-700 px-1 select-none">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </motion.div>
  );
}
