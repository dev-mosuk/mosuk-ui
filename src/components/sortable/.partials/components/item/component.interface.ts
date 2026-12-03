import type { HTMLAttributes, Ref } from 'react';

type SortableItemOwnProps = {
  ref?: Ref<HTMLDivElement>;
  value: string;
  isDisabled?: boolean;
};

export type SortableItemProps = SortableItemOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'ref'>;
