import type { HTMLAttributes, Ref } from 'react';
import classNames from 'classnames';
import React from 'react';
import styles from '@/components/Kanban/styles/styles.module.css';

type KanbanColumnHeaderCountOwnProps = {
  ref?: Ref<HTMLSpanElement>;
};

export type KanbanColumnHeaderCountProps = KanbanColumnHeaderCountOwnProps &
  Omit<HTMLAttributes<HTMLSpanElement>, 'ref'>;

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
