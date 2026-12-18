import type { HTMLAttributes, Ref } from 'react';
import classNames from 'classnames';
import React from 'react';
import styles from '@/components/Kanban/styles/styles.module.css';

type KanbanColumnBodyOwnProps = {
  ref?: Ref<HTMLDivElement>;
};

export type KanbanColumnBodyProps = KanbanColumnBodyOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'ref'>;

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
