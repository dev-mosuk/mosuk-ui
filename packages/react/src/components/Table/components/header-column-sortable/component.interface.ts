import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { SortDirection } from 'react-aria-components/Table';

type TableHeaderColumnSortableOwnProps = {
  ref?: Ref<HTMLSpanElement>;
  sortDirection?: SortDirection;
  showIndicator?: boolean;
  className?: string;
  indicator?: ReactNode;
  children?: ReactNode;
};

export type TableHeaderColumnSortableProps = TableHeaderColumnSortableOwnProps &
  Omit<HTMLAttributes<HTMLSpanElement>, 'className' | 'children' | 'color'>;
