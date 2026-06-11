import { API_BASE, apiFetch } from './client';
import type { ChatRequest, ChatResponse, HealthResponse } from '../types/chat';

export async function checkHealth(): Promise<HealthResponse> {
  return apiFetch<HealthResponse>('/health');
}

export async function sendMessageFallback(
  request: ChatRequest,
  signal?: AbortSignal
): Promise<ChatResponse> {
  return apiFetch<ChatResponse>('/chat', {
    method: 'POST',
    body: JSON.stringify(request),
    signal,
  });
}

export async function confirmLead(sessionId: string): Promise<ChatResponse> {
  return apiFetch<ChatResponse>(`/lead/${encodeURIComponent(sessionId)}/confirm`, {
    method: 'POST',
  });
}

export async function markLeadSubmitted(sessionId: string): Promise<ChatResponse> {
  return apiFetch<ChatResponse>(`/lead/${encodeURIComponent(sessionId)}/submitted`, {
    method: 'POST',
  });
}

export async function cancelLead(sessionId: string): Promise<ChatResponse> {
  return apiFetch<ChatResponse>(`/lead/${encodeURIComponent(sessionId)}/cancel`, {
    method: 'POST',
  });
}

export async function deleteSession(sessionId: string): Promise<void> {
  await fetch(`${API_BASE}/sessions/${sessionId}`, { method: 'DELETE' });
}

export interface StreamCallbacks {
  onChunk: (chunk: string) => void;
  onDone: (sessionId: string | null) => void;
  onError: (err: Error & { status?: number; retryAfter?: number }) => void;
  signal?: AbortSignal;
}

export async function sendMessageStream(
  request: ChatRequest,
  callbacks: StreamCallbacks
): Promise<void> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE}/chat/stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
      signal: callbacks.signal,
    });
  } catch (err) {
    if ((err as Error).name === 'AbortError') return;
    const networkError = new Error('network') as Error & { status?: number };
    networkError.status = 0;
    callbacks.onError(networkError);
    return;
  }

  if (!response.ok) {
    if (response.status === 429) {
      const retryAfter = response.headers.get('Retry-After');
      const rateLimitError = new Error('rate_limit') as Error & { status: number; retryAfter?: number };
      rateLimitError.status = 429;
      rateLimitError.retryAfter = retryAfter ? parseInt(retryAfter, 10) : undefined;
      callbacks.onError(rateLimitError);
      return;
    }
    const httpError = new Error(`HTTP ${response.status}`) as Error & { status: number };
    httpError.status = response.status;
    callbacks.onError(httpError);
    return;
  }

  const sessionId = response.headers.get('X-Session-Id');
  const body = response.body;

  if (!body) {
    callbacks.onDone(sessionId);
    return;
  }

  const reader = body.getReader();
  const decoder = new TextDecoder();

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value, { stream: true });
      callbacks.onChunk(chunk);
    }
    callbacks.onDone(sessionId);
  } catch (err) {
    if ((err as Error).name === 'AbortError') return;
    const streamError = new Error('stream') as Error & { status?: number };
    callbacks.onError(streamError);
  } finally {
    reader.releaseLock();
  }
}
