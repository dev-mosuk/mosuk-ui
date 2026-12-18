import { createContext, useContext } from 'react';

export interface ChatSourceContextProps {
  href?: string;
  title?: string;
  description?: string;
  faviconUrl?: string;
  isPreview: boolean;
}
export const ChatSourceContext = createContext<ChatSourceContextProps | null>(
  null,
);

export function useChatSource(): ChatSourceContextProps {
  const context = useContext(ChatSourceContext);

  if (!context) {
    throw new Error('Chat.Source parts must be used within Chat.Source');
  }

  return context;
}
