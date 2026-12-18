'use client';

import classNames from 'classnames';
import React, { useContext, useEffect } from 'react';

import { SORTABLE_ITEM_HANDLE_DEFAULT_IS_CURSOR } from '@/components/Sortable/constants/Sortable.constant';
import { SortableItemContext } from '@/components/Sortable/contexts/Sortable.context';
import type { HTMLAttributes, Ref } from 'react';
import styles from '@/components/Sortable/styles/styles.module.css';

type SortableItemHandleOwnProps = {
  ref?: Ref<HTMLDivElement>;
  isCursor?: boolean;
};

export type SortableItemHandleProps = SortableItemHandleOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'ref'>;

export function SortableItemHandle({
  ref,
  isCursor = SORTABLE_ITEM_HANDLE_DEFAULT_IS_CURSOR,
  className,
  children,
  ...rest
}: SortableItemHandleProps) {
  const context = useContext(SortableItemContext);

  if (!context) {
    throw new Error(
      'Sortable.Item.Handle must be used within Sortable.Item',
    );
  }

  const { listeners, isDragging, isDisabled, registerHandle } = context;

  useEffect(() => registerHandle(), [registerHandle]);

  return (
    <div
      {...rest}
      {...listeners}
      ref={ref}
      data-dragging={isDragging || undefined}
      data-disabled={isDisabled || undefined}
      data-cursor={isCursor || undefined}
      className={classNames(
        'mosuk-sortable-item-handle',
        styles.handle,
        className,
      )}
    >
      {children}
    </div>
  );
}
