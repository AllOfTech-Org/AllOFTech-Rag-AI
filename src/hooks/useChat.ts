import { useCallback, useRef, useState } from 'react';
import emailjsBrowser from '@emailjs/browser';
import { confirmLead, deleteSession, markLeadSubmitted, sendMessageFallback } from '../api/chat';
import { extractSources, mergeSourcesWithResponse } from '../utils/sources';
import type { ChatError, EmailJSPayload, Message, Source } from '../types/chat';

const SESSION_KEY = 'alloftech_session_id';
const MAX_CHARS = 2000;

function generateId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isLeadActionLoading, setIsLeadActionLoading] = useState(false);
  const [error, setError] = useState<ChatError | null>(null);
  const [input, setInput] = useState('');
  const [inputHelper, setInputHelper] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const sessionId = useRef<string | null>(
    sessionStorage.getItem(SESSION_KEY)
  );

  const clearError = useCallback(() => setError(null), []);

  const storeSessionId = useCallback((newSessionId?: string | null) => {
    if (!newSessionId) return;
    sessionId.current = newSessionId;
    sessionStorage.setItem(SESSION_KEY, newSessionId);
  }, []);

  const buildError = useCallback((err: unknown): ChatError | null => {
    if ((err as Error).name === 'AbortError') return null;

    const status = (err as Error & { status?: number }).status;
    const retryAfter = (err as Error & { retryAfter?: number }).retryAfter;
    const message = (err as Error).message;

    if (message === 'rate_limit' || status === 429) {
      return {
        type: 'rate_limit',
        message: 'You are sending messages too quickly. Please wait before trying again.',
        retryAfter,
      };
    }

    if (status === 0 || message === 'network' || message === 'Failed to fetch') {
      return {
        type: 'network',
        message: 'Cannot connect to the AllOfTech Assistant. Please make sure the API server is running.',
      };
    }

    return {
      type: 'unknown',
      message: 'Something went wrong. Please try again.',
    };
  }, []);

  const stopStreaming = useCallback(() => {
    abortRef.current?.abort();
    setIsStreaming(false);
    setMessages((prev) =>
      prev.map((m) =>
        m.isStreaming ? { ...m, isStreaming: false } : m
      )
    );
  }, []);

  const sendMessage = useCallback(async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed || trimmed.length > MAX_CHARS || isStreaming) return;

    setError(null);
    setInputHelper(null);

    const userMsg: Message = {
      id: generateId(),
      role: 'user',
      content: trimmed,
      timestamp: new Date(),
    };

    const assistantId = generateId();
    const assistantMsg: Message = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      isStreaming: true,
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await sendMessageFallback(
        {
          query: trimmed,
          session_id: sessionId.current,
        },
        controller.signal
      );

      storeSessionId(response.session_id);

      const { cleaned, sources: textSources } = extractSources(response.answer);
      const sources = mergeSourcesWithResponse(textSources, response.sources ?? []);
      const lead = response.lead?.confirmation_required ? response.lead : undefined;
      const emailjs = lead ? response.emailjs ?? undefined : undefined;

      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                content: cleaned,
                sources,
                lead,
                emailjs,
                isStreaming: false,
              }
            : m
        )
      );
    } catch (err) {
      const chatError = buildError(err);
      if (!chatError) return;

      setMessages((prev) =>
        prev.filter((m) => m.id !== assistantId)
      );
      setError(chatError);
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  }, [buildError, isStreaming, storeSessionId]);

  const appendAssistantResponse = useCallback((answer: string, sources: Source[] = []) => {
    const { cleaned, sources: textSources } = extractSources(answer);
    const mergedSources = mergeSourcesWithResponse(textSources, sources);

    setMessages((prev) => [
      ...prev.map((message) => ({ ...message, lead: undefined, emailjs: undefined })),
      {
        id: generateId(),
        role: 'assistant',
        content: cleaned,
        sources: mergedSources,
        timestamp: new Date(),
      },
    ]);
  }, []);

  const confirmLeadRequest = useCallback(async () => {
    const sid = sessionId.current;
    const leadMessage = [...messages].reverse().find(
      (message) => message.lead?.confirmation_required === true
    );

    if (!sid || !leadMessage || isLeadActionLoading) return;

    setError(null);
    setIsLeadActionLoading(true);

    try {
      let emailjsPayload: EmailJSPayload | undefined = leadMessage.emailjs;

      if (!emailjsPayload) {
        const confirmResponse = await confirmLead(sid);
        storeSessionId(confirmResponse.session_id);
        emailjsPayload = confirmResponse.emailjs ?? undefined;
      }

      if (!emailjsPayload) {
        throw new Error('missing_emailjs_payload');
      }

      await emailjsBrowser.send(
        emailjsPayload.service_id,
        emailjsPayload.template_id,
        emailjsPayload.template_params,
        { publicKey: emailjsPayload.public_key }
      );

      const submittedResponse = await markLeadSubmitted(sessionId.current ?? sid);
      storeSessionId(submittedResponse.session_id);
      appendAssistantResponse(submittedResponse.answer, submittedResponse.sources ?? []);
    } catch (err) {
      const chatError = buildError(err) ?? {
        type: 'unknown',
        message: 'We could not send your request yet. Please try again.',
      };

      setError(
        (err as Error).message === 'missing_emailjs_payload'
          ? {
              type: 'unknown',
              message: 'The request is ready, but the email payload was missing. Please try again.',
            }
          : chatError
      );
    } finally {
      setIsLeadActionLoading(false);
    }
  }, [appendAssistantResponse, buildError, isLeadActionLoading, messages, storeSessionId]);

  const editLeadDetails = useCallback(() => {
    setError(null);
    setInputHelper('Tell me what you want to change before we send it.');
    setMessages((prev) =>
      prev.map((message) => ({
        ...message,
        lead: undefined,
        emailjs: undefined,
      }))
    );
  }, []);

  const newChat = useCallback(async () => {
    stopStreaming();
    const sid = sessionId.current;
    if (sid) {
      try {
        await deleteSession(sid);
      } catch {
        // silently ignore if the backend has already expired the session
      }
    }
    sessionId.current = null;
    sessionStorage.removeItem(SESSION_KEY);
    setMessages([]);
    setError(null);
    setInput('');
    setInputHelper(null);
  }, [stopStreaming]);

  const retryLast = useCallback(() => {
    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (!lastUser) return;
    setMessages((prev) => prev.filter((m) => !m.isStreaming));
    setError(null);
    sendMessage(lastUser.content);
  }, [messages, sendMessage]);

  return {
    messages,
    isStreaming,
    isLeadActionLoading,
    error,
    input,
    inputHelper,
    setInput,
    sendMessage,
    stopStreaming,
    newChat,
    retryLast,
    clearError,
    confirmLeadRequest,
    editLeadDetails,
  };
}
