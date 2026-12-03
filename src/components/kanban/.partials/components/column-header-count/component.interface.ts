import type { HTMLAttributes, Ref } from 'react';

type KanbanColumnHeaderCountOwnProps = {
  ref?: Ref<HTMLSpanElement>;
};

export type KanbanColumnHeaderCountProps = KanbanColumnHeaderCountOwnProps &
  Omit<HTMLAttributes<HTMLSpanElement>, 'ref'>;
