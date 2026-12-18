import type { HTMLAttributes, Ref } from 'react';
import classNames from 'classnames';
import React from 'react';
import styles from '@/components/Kanban/styles/styles.module.css';

type KanbanColumnHeaderOwnProps = {
  ref?: Ref<HTMLElement>;
};

export type KanbanColumnHeaderProps = KanbanColumnHeaderOwnProps &
  Omit<HTMLAttributes<HTMLElement>, 'ref'>;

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
