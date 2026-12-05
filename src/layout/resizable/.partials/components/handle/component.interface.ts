import type { SeparatorProps } from 'react-resizable-panels';

export interface ResizableHandleProps extends Omit<SeparatorProps, 'disabled'> {
  isDisabled?: boolean;
}
