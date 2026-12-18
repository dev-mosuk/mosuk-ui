import type { HTMLAttributes, Ref } from 'react';
import classNames from 'classnames';
import React from 'react';
import styles from '@/components/Kanban/styles/styles.module.css';

type KanbanDropIndicatorOwnProps = {
  ref?: Ref<HTMLDivElement>;
  isActive?: boolean;
};

export type KanbanDropIndicatorProps = KanbanDropIndicatorOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'ref'>;

export function KanbanDropIndicator({
  ref,
  isActive = false,
  className,
  ...rest
}: KanbanDropIndicatorProps) {
  return (
    <div
      {...rest}
      ref={ref}
      data-active={isActive || undefined}
      aria-hidden={true}
      className={classNames(
        'mosuk-kanban-drop-indicator',
        styles.dropIndicator,
        className,
      )}
    />
  );
}
