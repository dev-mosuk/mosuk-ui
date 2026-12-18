import type { ButtonHTMLAttributes } from 'react';

export interface ChatApprovalOptionProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value'
> {
  value: string;
}
