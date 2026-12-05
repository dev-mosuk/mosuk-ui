import type { HTMLAttributes } from 'react';

export interface ChatMessageBranchesProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange'
> {
  value: number;
  count: number;
  onChange?: (value: number) => void;
}
