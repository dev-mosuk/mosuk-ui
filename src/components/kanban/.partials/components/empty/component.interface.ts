import type { HTMLAttributes, Ref } from 'react';

type KanbanEmptyOwnProps = {
  ref?: Ref<HTMLDivElement>;
};

export type KanbanEmptyProps = KanbanEmptyOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'ref'>;
