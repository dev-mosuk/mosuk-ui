import classNames from 'classnames';
import React from 'react';

import type { KanbanColumnHeaderProps } from '@/components/kanban/.partials/components/column-header/component.interface';
import styles from '@/components/kanban/.partials/styles/styles.module.css';

export function KanbanColumnHeader({
  ref,
  className,
  children,
  ...rest
}: KanbanColumnHeaderProps) {
  return (
    <header
      {...rest}
      ref={ref}
      className={classNames(
        'mosuk-kanban-column-header',
        styles.columnHeader,
        className,
      )}
    >
      {children}
    </header>
  );
}
