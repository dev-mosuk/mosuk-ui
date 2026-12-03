import type { HTMLAttributes, Ref } from 'react';

type KanbanColumnBodyOwnProps = {
  ref?: Ref<HTMLDivElement>;
};

export type KanbanColumnBodyProps = KanbanColumnBodyOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'ref'>;
