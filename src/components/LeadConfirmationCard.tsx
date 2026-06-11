import { motion } from 'framer-motion';
import type { Lead } from '../types/chat';

interface LeadConfirmationCardProps {
  lead: Lead;
  onConfirm: () => void;
  onEdit: () => void;
  isLoading: boolean;
}

const FIELDS: Array<{ label: string; key: keyof Lead }> = [
  { label: 'Service', key: 'service' },
  { label: 'Project details', key: 'project_details' },
  { label: 'Name', key: 'name' },
  { label: 'Email', key: 'email' },
  { label: 'Phone/WhatsApp', key: 'phone' },
  { label: 'Budget', key: 'budget' },
  { label: 'Timeline', key: 'timeline' },
  { label: 'Preferred contact', key: 'preferred_contact' },
];

function formatValue(value: Lead[keyof Lead]): string {
  if (typeof value !== 'string' || value.trim() === '') return 'Not provided';
  return value;
}

export function LeadConfirmationCard({
  lead,
  onConfirm,
  onEdit,
  isLoading,
}: LeadConfirmationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-xl overflow-hidden rounded-2xl"
      style={{
        background: 'rgba(8,14,32,0.9)',
        border: '1px solid rgba(148,163,184,0.14)',
        boxShadow: '0 18px 50px rgba(0,0,0,0.38), 0 1px 0 rgba(255,255,255,0.05) inset',
        backdropFilter: 'blur(32px)',
        WebkitBackdropFilter: 'blur(32px)',
      }}
    >
      <div className="border-b border-white/5 px-4 py-4">
        <div className="flex items-start gap-3">
          <div
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl"
            style={{
              background: 'linear-gradient(135deg, rgba(99,102,241,0.22), rgba(34,211,238,0.12))',
              border: '1px solid rgba(99,102,241,0.28)',
              color: '#a5b4fc',
            }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 11l3 3L22 4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-white">
              Send this request to AllOfTech?
            </h3>
          </div>
        </div>
      </div>

      <div className="grid gap-2.5 px-4 py-4 sm:grid-cols-2">
        {FIELDS.map(({ label, key }) => {
          const value = formatValue(lead[key]);

          return (
            <div
              key={key}
              className="rounded-xl px-3 py-2.5"
              style={{
                background: 'rgba(15,23,42,0.55)',
                border: '1px solid rgba(148,163,184,0.08)',
              }}
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-slate-500">
                {label}
              </p>
              <p
                className={`mt-1 text-sm leading-relaxed ${
                  value === 'Not provided' ? 'text-slate-600' : 'text-slate-200'
                }`}
              >
                {value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="px-4 pb-4">
        <p className="rounded-xl border border-indigo-500/15 bg-indigo-500/5 px-3 py-2.5 text-xs leading-relaxed text-slate-300">
          Please review the details above. Should we send this request to the AllOfTech team so they can contact you?
        </p>
      </div>

      <div className="flex flex-col-reverse gap-2 border-t border-white/5 px-4 py-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onEdit}
          disabled={isLoading}
          className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-300 transition-all duration-200 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          style={{
            background: 'rgba(30,41,59,0.65)',
            border: '1px solid rgba(148,163,184,0.12)',
          }}
        >
          Edit details
        </button>

        <button
          type="button"
          onClick={onConfirm}
          disabled={isLoading}
          className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-70"
          style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            boxShadow: '0 8px 24px rgba(99,102,241,0.28)',
          }}
        >
          {isLoading ? 'Sending request...' : 'Send request to AllOfTech'}
        </button>
      </div>
    </motion.div>
  );
}
