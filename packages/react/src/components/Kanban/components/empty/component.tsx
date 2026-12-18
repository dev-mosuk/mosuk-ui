import classNames from 'classnames';
import React from 'react';

import type { KanbanEmptyProps } from '@/components/Kanban/components/empty/component.interface';
import styles from '@/components/Kanban/styles/styles.module.css';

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
