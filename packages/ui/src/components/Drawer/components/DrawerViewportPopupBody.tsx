import styles from '@/components/Drawer/styles/styles.module.css';
import { Drawer as BaseUiDrawer } from '@base-ui/react';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

import type { CSSProperties, ReactNode, Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

type DrawerBodyBaseUIProps = Omit<
  BaseUiDrawer.Content.Props,
  'render' | 'color' | 'className' | 'style' | 'children' | 'ref'
>;

export type DrawerViewportPopupBodyProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & DrawerBodyBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof DrawerBodyBaseUIProps
  >;

export function DrawerViewportPopupBody<C = 'div'>({
  as,
  ref,
  className,
  children,
  ...rest
}: DrawerViewportPopupBodyProps<C>) {
  const Component = (as ?? 'div') as ElementType;

  return (
    <BaseUiDrawer.Content
      {...rest}
      className={classNames(
        'mosuk-drawer-viewport-popup-body',
        styles.body,
        className,
      )}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUiDrawer.Content>
  );
}
