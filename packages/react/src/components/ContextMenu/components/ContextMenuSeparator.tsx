'use client';

import styles from '@/components/ContextMenu/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import { ContextMenu as BaseUIContextMenu } from '@base-ui/react/context-menu';
import classNames from 'classnames';
import React, { type CSSProperties, type ElementType, type ReactNode, type Ref } from 'react';

type ContextMenuSeparatorBaseUIProps = Omit<
  BaseUIContextMenu.Separator.Props,
  'render' | 'className' | 'style' | 'children' | 'ref'
>;

export type ContextMenuSeparatorProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & ContextMenuSeparatorBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof ContextMenuSeparatorBaseUIProps
  >;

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