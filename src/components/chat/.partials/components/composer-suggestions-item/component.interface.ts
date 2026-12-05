import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface ChatComposerSuggestionsItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'disabled'
> {
  prompt?: string;
  isDisabled?: boolean;
  children?: ReactNode;
}
