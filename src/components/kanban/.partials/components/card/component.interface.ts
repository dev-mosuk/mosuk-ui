import type { HTMLAttributes, Ref } from 'react';

type KanbanCardOwnProps = {
  ref?: Ref<HTMLDivElement>;
  value: string;
  isDisabled?: boolean;
};

export type KanbanCardProps = KanbanCardOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'ref'>;
