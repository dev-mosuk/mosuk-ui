import type { PanelProps } from 'react-resizable-panels';

export interface ResizablePanelProps extends Omit<PanelProps, 'disabled'> {
  isDisabled?: boolean;
}
