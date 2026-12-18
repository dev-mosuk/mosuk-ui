import type { HTMLAttributes, Ref } from 'react';
import classNames from 'classnames';
import React from 'react';
import styles from '@/components/Kanban/styles/styles.module.css';

type KanbanEmptyOwnProps = {
  ref?: Ref<HTMLDivElement>;
};

export type KanbanEmptyProps = KanbanEmptyOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'ref'>;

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
