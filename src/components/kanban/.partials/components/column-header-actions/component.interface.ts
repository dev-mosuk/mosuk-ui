import type { HTMLAttributes, Ref } from 'react';

type KanbanColumnHeaderActionsOwnProps = {
  ref?: Ref<HTMLDivElement>;
};

export type KanbanColumnHeaderActionsProps =
  KanbanColumnHeaderActionsOwnProps &
    Omit<HTMLAttributes<HTMLDivElement>, 'ref'>;
