import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ChatError } from '../types/chat';

interface ErrorBannerProps {
  error: ChatError | null;
  onDismiss: () => void;
  onRetry?: () => void;
}

export function ErrorBanner({ error, onDismiss, onRetry }: ErrorBannerProps) {
  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    if (error?.retryAfter) {
      setCountdown(error.retryAfter);
      const interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev === null || prev <= 1) { clearInterval(interval); return null; }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCountdown(null);
    }
  }, [error]);

  const isRateLimit = error?.type === 'rate_limit';
  const isNetwork   = error?.type === 'network';

  const theme = isRateLimit
    ? { bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.25)', text: '#fbbf24', icon: '#f59e0b' }
    : isNetwork
    ? { bg: 'rgba(239,68,68,0.08)',  border: 'rgba(239,68,68,0.25)',  text: '#f87171', icon: '#ef4444' }
    : { bg: 'rgba(251,146,60,0.08)', border: 'rgba(251,146,60,0.25)', text: '#fb923c', icon: '#f97316' };

  return (
    <AnimatePresence>
      {error && (
        <motion.div
          className="mx-4 mb-2 rounded-xl px-4 py-3"
          style={{
            background: theme.bg,
            border: `1px solid ${theme.border}`,
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            boxShadow: `0 4px 24px rgba(0,0,0,0.2), 0 0 0 1px ${theme.border}`,
          }}
          initial={{ opacity: 0, y: 10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.97 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          role="alert"
        >
          <div className="flex items-start gap-3">
            <span className="flex-shrink-0 mt-0.5" style={{ color: theme.icon }}>
              {isNetwork ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 6s4-4 11-4 11 4 11 4M1 10s4-2 11-2 11 2 11 2M1 14s4 0 11 0 11 0 11 0" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              ) : isRateLimit ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              )}
            </span>

            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-200 leading-relaxed">{error.message}</p>
              {isRateLimit && countdown !== null && (
                <p className="text-xs text-slate-400 mt-1">
                  Retry in <span className="font-mono font-bold" style={{ color: theme.text }}>{countdown}s</span>
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              {error.type === 'stream' && onRetry && (
                <button
                  onClick={onRetry}
                  className="text-xs font-semibold px-2.5 py-1 rounded-lg transition-all duration-150 hover:scale-105"
                  style={{
                    color: '#818cf8',
                    background: 'rgba(99,102,241,0.1)',
                    border: '1px solid rgba(99,102,241,0.2)',
                  }}
                  aria-label="Retry"
                >
                  Retry
                </button>
              )}
              <button
                onClick={onDismiss}
                className="text-slate-500 hover:text-slate-300 transition-colors p-1 rounded-lg hover:bg-white/5"
                aria-label="Dismiss"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
