import type { GroupProps } from 'react-resizable-panels';

export interface ResizableProps extends Omit<GroupProps, 'disabled'> {
  isDisabled?: boolean;
}
