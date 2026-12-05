import type {
  ChatMessageStatus,
  ChatMessageVariant,
} from '@/components/chat/.partials/components/message/component.enums';
import type { HTMLAttributes, ReactNode } from 'react';

export type ChatMessageSide = 'start' | 'end';

export interface ChatMessageProps extends HTMLAttributes<HTMLDivElement> {
  variant?: ChatMessageVariant | `${ChatMessageVariant}`;
  side?: ChatMessageSide;
  time?: ReactNode;
  status?: ChatMessageStatus | `${ChatMessageStatus}` | null;
}
