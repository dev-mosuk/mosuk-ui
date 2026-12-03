import type { HTMLAttributes, Ref } from 'react';

type KanbanDropIndicatorOwnProps = {
  ref?: Ref<HTMLDivElement>;
  isActive?: boolean;
};

export type KanbanDropIndicatorProps = KanbanDropIndicatorOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'ref'>;
