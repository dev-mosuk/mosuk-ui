import type { HTMLAttributes, Ref } from 'react';

type KanbanColumnOwnProps = {
  ref?: Ref<HTMLElement>;
};

export type KanbanColumnProps = KanbanColumnOwnProps &
  Omit<HTMLAttributes<HTMLElement>, 'ref'>;
