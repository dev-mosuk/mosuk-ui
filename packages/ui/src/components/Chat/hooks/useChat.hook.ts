import { ChatContext } from '@/components/Chat/contexts/Chat.context';
import { useContext } from 'react';
import type { ChatContextProps } from '@/components/Chat/contexts/Chat.context';

export type UseChatProps = ChatContextProps;
export function useChat(): UseChatProps {
  const context = useContext(ChatContext);

  if (!context) {
    throw new Error('useChat must be used within Chat.Composer');
  }

  return context;
}
