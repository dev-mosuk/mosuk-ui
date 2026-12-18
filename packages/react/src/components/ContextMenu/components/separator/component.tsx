'use client';

import { ContextMenuSeparatorProps } from '@/components/ContextMenu/components/separator/component.interface';
import styles from '@/components/ContextMenu/styles/styles.module.css';
import { ContextMenu as BaseUIContextMenu } from '@base-ui/react/context-menu';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

export function ContextMenuSeparator<C = 'div'>({
  as,
  ref,
  className,
  children,
  ...rest
}: ContextMenuSeparatorProps<C>) {
  const Component = (as ?? 'div') as ElementType;

  return (
    <BaseUIContextMenu.Separator
      {...rest}
      className={classNames(
        'mosuk-context-menu-separator',
        styles.separator,
        className,
      )}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUIContextMenu.Separator>
  );
}
