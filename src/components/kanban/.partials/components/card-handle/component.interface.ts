import type { HTMLAttributes, Ref } from 'react';

type KanbanCardHandleOwnProps = {
  ref?: Ref<HTMLDivElement>;
  isCursor?: boolean;
};

export type KanbanCardHandleProps = KanbanCardHandleOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'ref'>;
