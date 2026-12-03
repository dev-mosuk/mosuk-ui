import classNames from 'classnames';
import React from 'react';

import type { KanbanColumnHeaderCountProps } from '@/components/kanban/.partials/components/column-header-count/component.interface';
import styles from '@/components/kanban/.partials/styles/styles.module.css';

export function KanbanColumnHeaderCount({
  ref,
  className,
  children,
  ...rest
}: KanbanColumnHeaderCountProps) {
  return (
    <span
      {...rest}
      ref={ref}
      className={classNames(
        'mosuk-kanban-column-count',
        styles.columnHeaderCount,
        className,
      )}
    >
      {children}
    </span>
  );
}
