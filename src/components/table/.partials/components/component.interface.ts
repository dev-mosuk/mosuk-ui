import type { TableVariant } from '@/components/table/.partials/enums/component.enums';
import type { CSSProperties, ReactNode, Ref } from 'react';
import type {
  TableProps as RacTableProps,
  ResizableTableContainerProps,
} from 'react-aria-components/Table';

type TableOwnProps = {
  ref?: Ref<HTMLDivElement>;
  variant?: TableVariant | `${TableVariant}`;
  isResizable?: boolean;
  style?: CSSProperties;
  className?: string;
  onResizeStart?: ResizableTableContainerProps['onResizeStart'];
  onResize?: ResizableTableContainerProps['onResize'];
  onResizeEnd?: ResizableTableContainerProps['onResizeEnd'];
  children?: ReactNode;
};

export type TableProps = TableOwnProps &
  Omit<RacTableProps, 'className' | 'style' | 'children'>;
