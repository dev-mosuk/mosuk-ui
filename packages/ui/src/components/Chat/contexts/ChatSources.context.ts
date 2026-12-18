import { createContext } from 'react';
import type { ChatSourceItem } from '@/components/Chat/components/ChatSource';

export interface ChatSourcesContextProps {
  sources: ChatSourceItem[];
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  maxVisible: number;
  isExpanded: boolean;
  setExpanded: (isExpanded: boolean) => void;
  contentId: string;
}
export const ChatSourcesContext = createContext<ChatSourcesContextProps | null>(
  null,
);
