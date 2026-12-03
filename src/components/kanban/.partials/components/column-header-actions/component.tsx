import classNames from 'classnames';
import React from 'react';

import type { KanbanColumnHeaderActionsProps } from '@/components/kanban/.partials/components/column-header-actions/component.interface';
import styles from '@/components/kanban/.partials/styles/styles.module.css';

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
