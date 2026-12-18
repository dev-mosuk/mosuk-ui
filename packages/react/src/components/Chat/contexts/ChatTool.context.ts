import { createContext } from 'react';
import type { ChatToolState } from '@/components/Chat/enums/ChatTool.enums';

export interface ChatToolContextProps {
  name: string;
  state: ChatToolState | `${ChatToolState}`;
  input?: unknown;
  output?: unknown;
  argsText?: string;
  errorText?: string;
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  onApprove?: () => void;
  onReject?: () => void;
  contentId: string;
}
export const ChatToolContext = createContext<ChatToolContextProps | null>(null);
