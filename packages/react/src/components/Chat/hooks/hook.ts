import { ChatContext } from '@/components/Chat/contexts/context';
import type { UseChatProps } from '@/components/Chat/hooks/hook.interface';
import { useContext } from 'react';

export function useChat(): UseChatProps {
  const context = useContext(ChatContext);

  if (!context) {
    throw new Error('useChat must be used within Chat.Composer');
  }

  return context;
}
