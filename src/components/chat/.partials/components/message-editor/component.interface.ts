import type { HTMLAttributes } from 'react';

export interface ChatMessageEditorProps extends Omit<
  HTMLAttributes<HTMLFormElement>,
  'onSubmit'
> {
  value: string;
  onValueChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  onCancel?: () => void;
}
