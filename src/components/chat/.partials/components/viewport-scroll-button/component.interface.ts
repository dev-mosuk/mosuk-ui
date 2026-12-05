import type { ButtonHTMLAttributes } from 'react';

export type ChatViewportScrollButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
>;
