'use client';

import classNames from 'classnames';
import React, { useContext, useEffect } from 'react';

import type { KanbanCardHandleProps } from '@/components/kanban/.partials/components/card-handle/component.interface';
import { KANBAN_CARD_HANDLE_DEFAULT_IS_CURSOR } from '@/components/kanban/.partials/constants/component.constants';
import { KanbanCardContext } from '@/components/kanban/.partials/providers/context/context';
import styles from '@/components/kanban/.partials/styles/styles.module.css';

export function KanbanCardHandle({
  ref,
  isCursor = KANBAN_CARD_HANDLE_DEFAULT_IS_CURSOR,
  className,
  children,
  ...rest
}: KanbanCardHandleProps) {
  const context = useContext(KanbanCardContext);

  if (!context) {
    throw new Error('Kanban.Card.Handle must be used within Kanban.Card');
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
        'mosuk-kanban-card-handle',
        styles.cardHandle,
        className,
      )}
    >
      {children}
    </div>
  );
}
