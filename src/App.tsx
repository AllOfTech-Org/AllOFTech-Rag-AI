import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimatedCanvas } from './components/AnimatedCanvas';
import { BackgroundOrbs } from './components/BackgroundOrbs';
import { Header } from './components/Header';
import { ChatLayout } from './components/ChatLayout';
import { useChat } from './hooks/useChat';
import { useApiHealth } from './hooks/useApiHealth';

export default function App() {
  const { status: apiStatus } = useApiHealth();
  const [inputFocusSignal, setInputFocusSignal] = useState(0);
  const {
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
  } = useChat();

  const handleSend = useCallback(() => {
    const trimmed = input.trim();
    if (trimmed) {
      sendMessage(trimmed);
      setInput('');
    }
  }, [input, sendMessage, setInput]);

  const handleSelectPrompt = useCallback(
    (text: string) => {
      sendMessage(text);
    },
    [sendMessage]
  );

  const handleEditLead = useCallback(() => {
    editLeadDetails();
    setInputFocusSignal((current) => current + 1);
  }, [editLeadDetails]);

  const apiOffline = apiStatus === 'offline';

  return (
    <div className="relative flex flex-col h-screen overflow-hidden" style={{ background: '#020617' }}>

      {/* Layer 0: Canvas particles + comets */}
      <AnimatedCanvas />

      {/* Layer 1: Soft glow orbs */}
      <BackgroundOrbs />

      {/* Offline notification strip */}
      <AnimatePresence>
        {apiOffline && (
          <motion.div
            className="absolute top-0 left-0 right-0 z-50 flex items-center justify-center gap-2 py-2 px-4 text-xs font-medium"
            style={{
              background: 'rgba(239,68,68,0.07)',
              borderBottom: '1px solid rgba(239,68,68,0.18)',
              backdropFilter: 'blur(12px)',
              color: '#f87171',
            }}
            initial={{ opacity: 0, y: -28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -28 }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 6s4-4 11-4 11 4 11 4M1 10s4-2 11-2 11 2 11 2M1 14s4 0 11 0 11 0 11 0" />
              <line x1="1" y1="1" x2="23" y2="23" />
            </svg>
            Cannot connect to the AllOfTech Assistant — make sure the API server is running on port 7860.
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main layout — z-10 sits above canvas/orbs */}
      <div
        className="relative z-10 flex flex-col h-full"
        style={{ paddingTop: apiOffline ? '36px' : '0' }}
      >
        <Header
          apiStatus={apiStatus}
          onNewChat={newChat}
          hasMessages={messages.length > 0}
        />

        <main className="flex-1 flex flex-col overflow-hidden">
          <ChatLayout
            messages={messages}
            isStreaming={isStreaming}
            error={error}
            input={input}
            inputHelper={inputHelper}
            inputFocusSignal={inputFocusSignal}
            onInputChange={setInput}
            onSend={handleSend}
            onStop={stopStreaming}
            onSelectPrompt={handleSelectPrompt}
            onConfirmLead={confirmLeadRequest}
            onEditLead={handleEditLead}
            isLeadActionLoading={isLeadActionLoading}
            onDismissError={clearError}
            onRetry={retryLast}
            apiOffline={apiOffline}
          />
        </main>

        {/* Footer */}
        <footer
          className="relative z-10 flex-shrink-0 py-2.5 text-center"
          style={{ borderTop: '1px solid rgba(99,102,241,0.06)' }}
        >
          <p className="text-[11px] text-slate-700 flex items-center justify-center gap-2 flex-wrap">
            <span>Powered by</span>
            <a
              href="https://www.alloftech.site"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-indigo-400"
              style={{ color: '#6366f1' }}
            >
              AllOfTech
            </a>
            <span className="text-slate-800">·</span>
            <a
              href="mailto:contact.alloftech@gmail.com"
              className="text-slate-700 hover:text-indigo-400 transition-colors"
            >
              contact.alloftech@gmail.com
            </a>
            <span className="text-slate-800">·</span>
            <a
              href="https://www.facebook.com/AllOfTech.official"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-700 hover:text-indigo-400 transition-colors"
            >
              Facebook
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
