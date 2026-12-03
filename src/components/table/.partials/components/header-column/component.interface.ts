import type { TableStickyEdge } from '@/components/table/.partials/enums/component.enums';
import type { ColumnProps as RacColumnProps } from 'react-aria-components/Table';

type TableHeaderColumnOwnProps = {
  sticky?: TableStickyEdge | `${TableStickyEdge}`;
  isSortable?: boolean;
  isArrowNavigation?: boolean;
};

export type TableHeaderColumnProps = TableHeaderColumnOwnProps &
  Omit<RacColumnProps, 'allowsSorting' | 'allowsArrowNavigation'>;
