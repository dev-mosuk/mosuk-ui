import type { CSSProperties, ReactNode, Ref } from 'react';
import type { ResizableTableContainerProps } from 'react-aria-components/Table';

type TableScrollOwnProps = {
  ref?: Ref<HTMLDivElement>;
  isResizable?: boolean;
  style?: CSSProperties;
  className?: string;
  onResizeStart?: ResizableTableContainerProps['onResizeStart'];
  onResize?: ResizableTableContainerProps['onResize'];
  onResizeEnd?: ResizableTableContainerProps['onResizeEnd'];
  children?: ReactNode;
};

export type TableScrollProps = TableScrollOwnProps;
