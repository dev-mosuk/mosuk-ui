import classNames from 'classnames';
import React from 'react';

import type { KanbanColumnHeaderActionsProps } from '@/components/Kanban/components/column-header-actions/component.interface';
import styles from '@/components/Kanban/styles/styles.module.css';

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
