'use client';

import { CONTEXT_MENU_OVERVIEW_DEFAULT_SIDE_OFFSET } from '@/components/ContextMenu/constants/ContextMenu.constant';
import { useContextMenu } from '@/components/ContextMenu/hooks/useContextMenu.hook';
import styles from '@/components/ContextMenu/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import { ContextMenu as BaseUIContextMenu } from '@base-ui/react/context-menu';
import classNames from 'classnames';
import React, { type CSSProperties, type ElementType, type ReactNode, type Ref } from 'react';

type ContextMenuOverviewBaseUIProps = Omit<
  BaseUIContextMenu.Positioner.Props,
  'render' | 'className' | 'style' | 'children' | 'ref'
>;

export type ContextMenuOverviewProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & ContextMenuOverviewBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof ContextMenuOverviewBaseUIProps
  >;

export function ContextMenuOverview<C = 'div'>({
  as,
  ref,
  className,
  children,
  sideOffset,
  ...rest
}: ContextMenuOverviewProps<C>) {
  const { keepMounted, container } = useContextMenu();
  const Component = (as ?? 'div') as ElementType;

  return (
    <BaseUIContextMenu.Portal
      keepMounted={keepMounted}
      container={container}
      className={classNames(
        'mosuk-context-menu',
        'group/context-menu',
        styles.portal,
      )}
    >
      <BaseUIContextMenu.Positioner
        {...rest}
        sideOffset={sideOffset ?? CONTEXT_MENU_OVERVIEW_DEFAULT_SIDE_OFFSET}
        className={classNames(
          'mosuk-context-menu-overview',
          styles.overview,
          className,
        )}
        render={<Component ref={ref} />}
      >
        {children}
      </BaseUIContextMenu.Positioner>
    </BaseUIContextMenu.Portal>
  );
}