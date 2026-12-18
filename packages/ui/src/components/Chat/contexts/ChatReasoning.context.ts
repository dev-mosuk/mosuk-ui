import { createContext } from 'react';
import type { ChatReasoningStatus } from '@/components/Chat/enums/ChatMessageReasoning.enums';
import type { ReactNode } from 'react';

export interface ChatReasoningContextProps {
  status: ChatReasoningStatus | `${ChatReasoningStatus}`;
  duration?: ReactNode;
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  contentId: string;
}
export const ChatReasoningContext =
  createContext<ChatReasoningContextProps | null>(null);
