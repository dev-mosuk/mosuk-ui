import type { ChatReasoningStatus } from '@/components/chat/.partials/components/message-reasoning/component.enums';
import type { ReactNode } from 'react';

export interface ChatReasoningContextProps {
  status: ChatReasoningStatus | `${ChatReasoningStatus}`;
  duration?: ReactNode;
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  contentId: string;
}
