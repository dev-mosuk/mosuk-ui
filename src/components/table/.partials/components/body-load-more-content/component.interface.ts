import type { HTMLAttributes, ReactNode, Ref } from 'react';

type TableBodyLoadMoreContentOwnProps = {
  ref?: Ref<HTMLDivElement>;
  className?: string;
  children?: ReactNode;
};

export type TableBodyLoadMoreContentProps = TableBodyLoadMoreContentOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'children'>;
