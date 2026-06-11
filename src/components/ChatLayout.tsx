import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';
import { ErrorBanner } from './ErrorBanner';
import type { Message, ChatError } from '../types/chat';

interface ChatLayoutProps {
  messages: Message[];
  isStreaming: boolean;
  error: ChatError | null;
  input: string;
  inputHelper?: string | null;
  inputFocusSignal?: number;
  onInputChange: (value: string) => void;
  onSend: () => void;
  onStop: () => void;
  onSelectPrompt: (text: string) => void;
  onConfirmLead: () => void;
  onEditLead: () => void;
  isLeadActionLoading: boolean;
  onDismissError: () => void;
  onRetry: () => void;
  apiOffline: boolean;
}

export function ChatLayout({
  messages,
  isStreaming,
  error,
  input,
  inputHelper,
  inputFocusSignal,
  onInputChange,
  onSend,
  onStop,
  onSelectPrompt,
  onConfirmLead,
  onEditLead,
  isLeadActionLoading,
  onDismissError,
  onRetry,
  apiOffline,
}: ChatLayoutProps) {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <MessageList
        messages={messages}
        onSelectPrompt={onSelectPrompt}
        onConfirmLead={onConfirmLead}
        onEditLead={onEditLead}
        isLeadActionLoading={isLeadActionLoading}
      />

      <ErrorBanner
        error={error}
        onDismiss={onDismissError}
        onRetry={onRetry}
      />

      <ChatInput
        value={input}
        onChange={onInputChange}
        onSend={onSend}
        onStop={onStop}
        isStreaming={isStreaming}
        disabled={apiOffline}
        helperText={inputHelper}
        focusSignal={inputFocusSignal}
      />
    </div>
  );
}
