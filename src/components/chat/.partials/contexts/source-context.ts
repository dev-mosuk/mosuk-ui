import type { ChatSourceContextProps } from '@/components/chat/.partials/contexts/source-context.interface';
import { createContext, useContext } from 'react';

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
