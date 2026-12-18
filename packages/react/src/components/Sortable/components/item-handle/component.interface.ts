import type { HTMLAttributes, Ref } from 'react';

type SortableItemHandleOwnProps = {
  ref?: Ref<HTMLDivElement>;
  isCursor?: boolean;
};

export type SortableItemHandleProps = SortableItemHandleOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'ref'>;
