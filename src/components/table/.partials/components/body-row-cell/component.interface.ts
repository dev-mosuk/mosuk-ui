import type { TableStickyEdge } from '@/components/table/.partials/enums/component.enums';
import type { CellProps as RacCellProps } from 'react-aria-components/Table';

type TableBodyRowCellOwnProps = {
  sticky?: TableStickyEdge | `${TableStickyEdge}`;
  isArrowNavigation?: boolean;
};

export type TableBodyRowCellProps = TableBodyRowCellOwnProps &
  Omit<RacCellProps, 'allowsArrowNavigation'>;
