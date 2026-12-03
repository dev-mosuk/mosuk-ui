import classNames from 'classnames';
import React from 'react';

import type { KanbanEmptyProps } from '@/components/kanban/.partials/components/empty/component.interface';
import styles from '@/components/kanban/.partials/styles/styles.module.css';

export function KanbanEmpty({
  ref,
  className,
  children,
  ...rest
}: KanbanEmptyProps) {
  return (
    <div
      {...rest}
      ref={ref}
      className={classNames(
        'mosuk-kanban-empty',
        styles.empty,
        className,
      )}
    >
      {children}
    </div>
  );
}
