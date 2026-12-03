'use client';

import classNames from 'classnames';
import React, { useContext, useEffect } from 'react';

import type { SortableItemHandleProps } from '@/components/sortable/.partials/components/item-handle/component.interface';
import { SORTABLE_ITEM_HANDLE_DEFAULT_IS_CURSOR } from '@/components/sortable/.partials/constants/component.constants';
import { SortableItemContext } from '@/components/sortable/.partials/providers/context/context';
import styles from '@/components/sortable/.partials/styles/styles.module.css';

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
