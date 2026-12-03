import classNames from 'classnames';
import React from 'react';

import type { KanbanColumnBodyProps } from '@/components/kanban/.partials/components/column-body/component.interface';
import styles from '@/components/kanban/.partials/styles/styles.module.css';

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
