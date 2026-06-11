import { motion } from 'framer-motion';
import type { Source } from '../types/chat';
import { formatSourceName } from '../utils/sources';

interface SourceBadgeProps {
  source: Source;
  index: number;
}

export function SourceBadge({ source, index }: SourceBadgeProps) {
  const name = formatSourceName(source.source);
  const hasScore = source.score > 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium cursor-default"
      style={{
        background: 'rgba(99,102,241,0.10)',
        border: '1px solid rgba(99,102,241,0.22)',
        color: '#a5b4fc',
        backdropFilter: 'blur(8px)',
        boxShadow: '0 0 8px rgba(99,102,241,0.08)',
      }}
      title={`Source: ${source.source}${hasScore ? ` · Relevance: ${Math.round(source.score * 100)}%` : ''}`}
      whileHover={{
        scale: 1.05,
        boxShadow: '0 0 12px rgba(99,102,241,0.2)',
        borderColor: 'rgba(99,102,241,0.4)',
      }}
    >
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="13 2 13 9 20 9" />
      </svg>
      {name}
      {hasScore && (
        <span className="opacity-50 font-normal" style={{ fontSize: '10px' }}>
          {Math.round(source.score * 100)}%
        </span>
      )}
    </motion.div>
  );
}
