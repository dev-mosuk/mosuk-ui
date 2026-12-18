import classNames from 'classnames';
import React from 'react';

import type { KanbanColumnBodyProps } from '@/components/Kanban/components/column-body/component.interface';
import styles from '@/components/Kanban/styles/styles.module.css';

export function KanbanColumnBody({
  ref,
  className,
  children,
  ...rest
}: KanbanColumnBodyProps) {
  return (
    <div
      {...rest}
      ref={ref}
      className={classNames(
        'mosuk-kanban-column-body',
        styles.columnBody,
        className,
      )}
    >
      {children}
    </div>
  );
}
