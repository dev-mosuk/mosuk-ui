import { createContext } from 'react';

export interface ChatViewportContextProps {
  isAtBottom: boolean;
  scrollToBottom: () => void;
}
export const ChatViewportContext =
  createContext<ChatViewportContextProps | null>(null);
