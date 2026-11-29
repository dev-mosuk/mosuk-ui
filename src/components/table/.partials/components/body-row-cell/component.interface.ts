import type { CellProps as RacCellProps } from 'react-aria-components/Table';

type TableBodyRowCellOwnProps = {
  isArrowNavigation?: boolean;
};

export type TableBodyRowCellProps = TableBodyRowCellOwnProps &
  Omit<RacCellProps, 'allowsArrowNavigation'>;
