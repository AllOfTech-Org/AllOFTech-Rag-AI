import { motion } from 'framer-motion';

const PROMPTS = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    text: 'What services does AllOfTech offer?',
    gradient: 'from-indigo-500/20 to-violet-500/10',
    glowColor: 'rgba(99,102,241,0.3)',
    iconColor: '#818cf8',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    text: 'How can I order a custom RAG chatbot?',
    gradient: 'from-violet-500/20 to-purple-500/10',
    glowColor: 'rgba(139,92,246,0.3)',
    iconColor: '#a78bfa',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    text: 'Tell me about AllOfTech AI/ML solutions',
    gradient: 'from-cyan-500/20 to-blue-500/10',
    glowColor: 'rgba(34,211,238,0.3)',
    iconColor: '#22d3ee',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    text: "What is AllOfTech's privacy policy?",
    gradient: 'from-blue-500/20 to-indigo-500/10',
    glowColor: 'rgba(96,165,250,0.3)',
    iconColor: '#60a5fa',
  },
];

interface StarterPromptsProps {
  onSelect: (prompt: string) => void;
}

export function StarterPrompts({ onSelect }: StarterPromptsProps) {
  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      {/* Hero section */}
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Logo mark with rings */}
        <div className="relative inline-flex mb-6">
          {/* Outer pulse ring */}
          <motion.div
            className="absolute inset-0 rounded-3xl"
            style={{ background: 'linear-gradient(135deg, #6366f1, #22d3ee)' }}
            animate={{ scale: [1, 1.45, 1], opacity: [0.25, 0, 0.25] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeOut' }}
          />
          {/* Mid ring */}
          <motion.div
            className="absolute inset-0 rounded-3xl"
            style={{ background: 'linear-gradient(135deg, #8b5cf6, #22d3ee)' }}
            animate={{ scale: [1, 1.22, 1], opacity: [0.18, 0, 0.18] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeOut', delay: 0.6 }}
          />
          <motion.div
            className="relative w-24 h-24 rounded-3xl overflow-hidden"
            style={{
              boxShadow: '0 0 48px rgba(99,102,241,0.55), 0 8px 32px rgba(0,0,0,0.6)',
              border: '1px solid rgba(99,102,241,0.3)',
            }}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src="/logo.jpg"
              alt="AllOfTech Logo"
              className="w-full h-full object-cover"
              draggable={false}
            />
          </motion.div>
        </div>

        <motion.h2
          className="text-3xl sm:text-4xl font-bold mb-3 tracking-tight"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <span className="text-blue-400">A</span>
          <span className="text-white">ll</span>
          <span className="text-white">Of</span>
          <span className="text-violet-400">T</span>
          <span className="text-white">ech</span>
          {' '}
          <span
            style={{
              background: 'linear-gradient(90deg, #818cf8 0%, #c084fc 40%, #22d3ee 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            AI Assistant
          </span>
        </motion.h2>

        <motion.p
          className="text-slate-400 text-sm max-w-sm mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Your intelligent guide to AllOfTech's services, AI/ML solutions,
          custom chatbot development and more.
        </motion.p>

        {/* Separator line */}
        <motion.div
          className="mt-6 h-px mx-auto"
          style={{
            width: '200px',
            background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.5), transparent)',
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        />
      </motion.div>

      {/* Prompt chips */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {PROMPTS.map((prompt, i) => (
          <motion.button
            key={i}
            onClick={() => onSelect(prompt.text)}
            className={`group relative flex items-start gap-3 p-4 rounded-2xl text-left overflow-hidden transition-all duration-300`}
            style={{
              background: 'rgba(15,23,42,0.6)',
              border: '1px solid rgba(148,163,184,0.08)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.2)',
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{
              y: -3,
              boxShadow: `0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px ${prompt.glowColor}`,
              borderColor: prompt.glowColor,
            }}
            whileTap={{ scale: 0.97 }}
            aria-label={`Ask: ${prompt.text}`}
          >
            {/* Background gradient fill on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${prompt.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

            {/* Icon */}
            <span
              className="relative flex-shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110"
              style={{ color: prompt.iconColor }}
            >
              {prompt.icon}
            </span>

            {/* Text */}
            <span className="relative text-sm text-slate-300 group-hover:text-slate-100 transition-colors leading-relaxed font-medium">
              {prompt.text}
            </span>

            {/* Arrow */}
            <motion.span
              className="relative flex-shrink-0 ml-auto mt-0.5 text-slate-600"
              initial={{ opacity: 0, x: -4 }}
              whileHover={{ opacity: 1, x: 0 }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.span>
          </motion.button>
        ))}
      </div>

      {/* Hint */}
      <motion.p
        className="text-center text-[11px] text-slate-700 mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        Type a message below or select a prompt to get started
      </motion.p>
    </div>
  );
}
