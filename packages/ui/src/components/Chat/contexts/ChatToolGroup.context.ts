import { createContext, useContext } from 'react';

export interface ChatToolGroupContextProps {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  contentId: string;
  count: number;
}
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
