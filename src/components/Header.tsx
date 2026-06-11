import { motion } from 'framer-motion';
import type { ApiStatus } from '../types/chat';

interface HeaderProps {
  apiStatus: ApiStatus;
  onNewChat: () => void;
  hasMessages: boolean;
}

const statusConfig = {
  checking: { color: 'bg-amber-400', ring: 'ring-amber-400/30', glow: '#f59e0b', label: 'Connecting', pulse: true },
  online:   { color: 'bg-emerald-400', ring: 'ring-emerald-400/30', glow: '#34d399', label: 'Online', pulse: false },
  offline:  { color: 'bg-red-400', ring: 'ring-red-400/30', glow: '#f87171', label: 'Offline', pulse: false },
};

export function Header({ apiStatus, onNewChat, hasMessages }: HeaderProps) {
  const cfg = statusConfig[apiStatus];

  return (
    <header className="relative z-20 flex-shrink-0">
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />

      <div
        className="px-4 py-3"
        style={{
          background: 'rgba(2,6,23,0.75)',
          backdropFilter: 'blur(28px)',
          WebkitBackdropFilter: 'blur(28px)',
          borderBottom: '1px solid rgba(99,102,241,0.12)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4), 0 1px 0 rgba(99,102,241,0.08) inset',
        }}
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">

          {/* Brand */}
          <motion.div
            className="flex items-center gap-3 min-w-0"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Logo */}
            <div className="relative flex-shrink-0">
              <motion.div
                className="w-10 h-10 rounded-xl overflow-hidden"
                style={{
                  boxShadow: '0 0 20px rgba(99,102,241,0.4), 0 4px 12px rgba(0,0,0,0.5)',
                  border: '1px solid rgba(99,102,241,0.25)',
                }}
                whileHover={{ scale: 1.08 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <img
                  src="/logo.jpg"
                  alt="AllOfTech Logo"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </motion.div>
              {/* Glow ring */}
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 opacity-15 blur-md pointer-events-none" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-[15px] font-bold tracking-tight leading-none">
                  <span className="text-blue-400">A</span>
                  <span className="text-white">ll</span>
                  <span className="text-white">Of</span>
                  <span className="text-violet-400">T</span>
                  <span className="text-white">ech</span>
                </h1>
                <span
                  className="text-[13px] font-semibold leading-none px-2 py-0.5 rounded-full"
                  style={{
                    background: 'rgba(99,102,241,0.12)',
                    border: '1px solid rgba(99,102,241,0.2)',
                    color: '#a5b4fc',
                  }}
                >
                  AI
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5 truncate hidden sm:flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-indigo-500/60 inline-block" />
                Your End-to-End Partner · RAG Powered
              </p>
            </div>
          </motion.div>

          {/* Right controls */}
          <motion.div
            className="flex items-center gap-2.5 flex-shrink-0"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* API Status pill */}
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
              style={{
                background: 'rgba(15,23,42,0.7)',
                border: '1px solid rgba(148,163,184,0.08)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${cfg.color} ${cfg.pulse ? 'animate-ping' : ''}`}
                />
                <span className={`relative inline-flex rounded-full h-2 w-2 ${cfg.color}`} />
              </span>
              <span className="text-[11px] font-medium text-slate-400 hidden sm:inline">
                {cfg.label}
              </span>
            </div>

            {/* New Chat button */}
            {hasMessages && (
              <motion.button
                onClick={onNewChat}
                className="group flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-semibold text-slate-300 hover:text-white transition-all duration-200"
                style={{
                  background: 'rgba(99,102,241,0.08)',
                  border: '1px solid rgba(99,102,241,0.2)',
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 0 12px rgba(99,102,241,0.08)',
                }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: '0 0 20px rgba(99,102,241,0.25)',
                  borderColor: 'rgba(99,102,241,0.5)',
                }}
                whileTap={{ scale: 0.96 }}
                aria-label="Start a new conversation"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
                <span className="hidden sm:inline">New Chat</span>
              </motion.button>
            )}
          </motion.div>
        </div>
      </div>
    </header>
  );
}
