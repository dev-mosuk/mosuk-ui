import type { ChatReasoningStepStatus } from '@/components/chat/.partials/components/message-reasoning-step/component.enums';
import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatMessageReasoningStepProps extends Omit<
  HTMLAttributes<HTMLLIElement>,
  'title'
> {
  status?: ChatReasoningStepStatus | `${ChatReasoningStepStatus}`;
  title: ReactNode;
  description?: ReactNode;
}
