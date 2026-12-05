import type { ButtonHTMLAttributes } from 'react';

export interface ChatMessageActionsCopyProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  text: string;
}
