import type { ButtonHTMLAttributes } from 'react';

export interface ChatMessageActionsRetryProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  onRetry?: () => void;
}
