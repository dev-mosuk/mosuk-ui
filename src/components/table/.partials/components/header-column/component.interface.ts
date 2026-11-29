import type { ColumnProps as RacColumnProps } from 'react-aria-components/Table';

type TableHeaderColumnOwnProps = {
  isSortable?: boolean;
  isArrowNavigation?: boolean;
};

export type TableHeaderColumnProps = TableHeaderColumnOwnProps &
  Omit<RacColumnProps, 'allowsSorting' | 'allowsArrowNavigation'>;
