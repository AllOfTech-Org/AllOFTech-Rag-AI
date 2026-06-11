export type MessageRole = 'user' | 'assistant';

export interface Source {
  source: string;
  score: number;
}

export type LeadStatus = 'collecting' | 'awaiting_confirmation' | 'submitted';

export interface Lead {
  status: LeadStatus;
  service?: string | null;
  project_details?: string | null;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  budget?: string | null;
  timeline?: string | null;
  preferred_contact?: string | null;
  missing_fields?: string[];
  confirmation_required?: boolean;
}

export interface EmailJSPayload {
  service_id: string;
  template_id: string;
  public_key: string;
  template_params: Record<string, unknown>;
}

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  sources?: Source[];
  lead?: Lead;
  emailjs?: EmailJSPayload;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface ChatRequest {
  query: string;
  session_id: string | null;
}

export interface ChatResponse {
  answer: string;
  session_id: string;
  sources?: Source[];
  blocked?: boolean;
  lead?: Lead | null;
  emailjs?: EmailJSPayload | null;
}

export interface HealthResponse {
  status: string;
  active_sessions: number;
}

export type ApiStatus = 'checking' | 'online' | 'offline';

export interface ChatError {
  type: 'network' | 'rate_limit' | 'stream' | 'unknown';
  message: string;
  retryAfter?: number;
}
