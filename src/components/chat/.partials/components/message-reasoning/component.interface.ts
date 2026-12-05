import type { ChatReasoningStatus } from '@/components/chat/.partials/components/message-reasoning/component.enums';
import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatMessageReasoningProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  status?: ChatReasoningStatus | `${ChatReasoningStatus}`;
  duration?: ReactNode;
  text?: ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  children?: ReactNode;
}
