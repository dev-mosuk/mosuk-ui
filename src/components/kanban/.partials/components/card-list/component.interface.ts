import type { HTMLAttributes, ReactNode, Ref } from 'react';

type KanbanCardListOwnProps = {
  ref?: Ref<HTMLDivElement>;
  columnId: string;
  items: string[];
  children?: ReactNode;
};

export type KanbanCardListProps = KanbanCardListOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'ref' | 'children'>;
