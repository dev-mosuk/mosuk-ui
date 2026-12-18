import classNames from 'classnames';
import React from 'react';

import type { KanbanColumnHeaderProps } from '@/components/Kanban/components/column-header/component.interface';
import styles from '@/components/Kanban/styles/styles.module.css';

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
