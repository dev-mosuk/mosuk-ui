import type { TableHeaderProps as RacTableHeaderProps } from 'react-aria-components/Table';

type TableHeaderOwnProps = {
  isSticky?: boolean;
};

export type TableHeaderProps<T extends object = object> = TableHeaderOwnProps &
  RacTableHeaderProps<T>;
