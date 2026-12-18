'use client';

import { ContextMenuOpenProps } from '@/components/ContextMenu/components/open/component.interface';
import styles from '@/components/ContextMenu/styles/styles.module.css';
import { ContextMenu as BaseUIContextMenu } from '@base-ui/react/context-menu';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

export function ContextMenuOpen<C = 'div'>({
  as,
  ref,
  className,
  children,
  ...rest
}: ContextMenuOpenProps<C>) {
  const Component = (as ?? 'div') as ElementType;

  return (
    <BaseUIContextMenu.Trigger
      {...rest}
      className={classNames(
        'mosuk-context-menu-open',
        styles.trigger,
        className,
      )}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUIContextMenu.Trigger>
  );
}
