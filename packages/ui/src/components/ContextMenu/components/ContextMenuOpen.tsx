'use client';

import styles from '@/components/ContextMenu/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import { ContextMenu as BaseUIContextMenu } from '@base-ui/react/context-menu';
import classNames from 'classnames';
import React, { type CSSProperties, type ElementType, type ReactNode, type Ref } from 'react';

type ContextMenuOpenBaseUIProps = Omit<
  BaseUIContextMenu.Trigger.Props,
  'render' | 'className' | 'style' | 'children' | 'ref'
>;

export type ContextMenuOpenProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & ContextMenuOpenBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof ContextMenuOpenBaseUIProps
  >;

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