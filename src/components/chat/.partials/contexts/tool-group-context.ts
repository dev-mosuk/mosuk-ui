import type { ChatToolGroupContextProps } from '@/components/chat/.partials/contexts/tool-group-context.interface';
import { createContext, useContext } from 'react';

export const ChatToolGroupContext =
  createContext<ChatToolGroupContextProps | null>(null);

export function useChatToolGroup(): ChatToolGroupContextProps {
  const context = useContext(ChatToolGroupContext);

  if (!context) {
    throw new Error(
      'Chat.Tool.Group parts must be used within Chat.Tool.Group',
    );
  }

  return context;
}
