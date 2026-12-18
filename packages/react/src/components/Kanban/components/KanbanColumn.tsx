import type { HTMLAttributes, Ref } from 'react';
import classNames from 'classnames';
import React from 'react';
import styles from '@/components/Kanban/styles/styles.module.css';

type KanbanColumnOwnProps = {
  ref?: Ref<HTMLElement>;
};

export type KanbanColumnProps = KanbanColumnOwnProps &
  Omit<HTMLAttributes<HTMLElement>, 'ref'>;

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
