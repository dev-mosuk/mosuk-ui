import classNames from 'classnames';
import React from 'react';

import type { KanbanDropIndicatorProps } from '@/components/Kanban/components/drop-indicator/component.interface';
import styles from '@/components/Kanban/styles/styles.module.css';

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
