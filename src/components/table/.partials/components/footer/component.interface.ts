import type { ReactNode } from 'react';
import type { TableFooterProps as RacTableFooterProps } from 'react-aria-components/Table';

export type TableFooterProps = Omit<RacTableFooterProps<object>, 'children'> & {
  children?: ReactNode;
};
