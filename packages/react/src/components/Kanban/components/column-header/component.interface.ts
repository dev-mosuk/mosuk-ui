import type { HTMLAttributes, Ref } from 'react';

type KanbanColumnHeaderOwnProps = {
  ref?: Ref<HTMLElement>;
};

export type KanbanColumnHeaderProps = KanbanColumnHeaderOwnProps &
  Omit<HTMLAttributes<HTMLElement>, 'ref'>;
