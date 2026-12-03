import classNames from 'classnames';
import React from 'react';

import type { KanbanColumnProps } from '@/components/kanban/.partials/components/column/component.interface';
import styles from '@/components/kanban/.partials/styles/styles.module.css';

export function KanbanColumn({
  ref,
  className,
  children,
  ...rest
}: KanbanColumnProps) {
  return (
    <section
      {...rest}
      ref={ref}
      className={classNames(
        'mosuk-kanban-column',
        styles.column,
        className,
      )}
    >
      {children}
    </section>
  );
}
