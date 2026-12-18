import type { HTMLAttributes, Ref } from 'react';
import classNames from 'classnames';
import React from 'react';
import styles from '@/components/Kanban/styles/styles.module.css';

type KanbanColumnHeaderActionsOwnProps = {
  ref?: Ref<HTMLDivElement>;
};

export type KanbanColumnHeaderActionsProps =
  KanbanColumnHeaderActionsOwnProps &
    Omit<HTMLAttributes<HTMLDivElement>, 'ref'>;

export function KanbanColumnHeaderActions({
  ref,
  className,
  children,
  ...rest
}: KanbanColumnHeaderActionsProps) {
  return (
    <div
      {...rest}
      ref={ref}
      className={classNames(
        'mosuk-kanban-column-actions',
        styles.columnHeaderActions,
        className,
      )}
    >
      {children}
    </div>
  );
}
