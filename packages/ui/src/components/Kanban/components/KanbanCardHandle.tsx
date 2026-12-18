'use client';
import type { HTMLAttributes, Ref } from 'react';
import classNames from 'classnames';
import React, { useContext, useEffect } from 'react';
import { KANBAN_CARD_HANDLE_DEFAULT_IS_CURSOR } from '@/components/Kanban/constants/Kanban.constant';
import { KanbanCardContext } from '@/components/Kanban/contexts/Kanban.context';
import styles from '@/components/Kanban/styles/styles.module.css';

type KanbanCardHandleOwnProps = {
  ref?: Ref<HTMLDivElement>;
  isCursor?: boolean;
};

export type KanbanCardHandleProps = KanbanCardHandleOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'ref'>;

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
