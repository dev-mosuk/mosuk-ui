'use client';

import { CONTEXT_MENU_DEFAULT_VARIANT } from '@/components/ContextMenu/constants/ContextMenu.constant';
import type { ContextMenuVariant } from '@/components/ContextMenu/enums/ContextMenu.enums';
import styles from '@/components/ContextMenu/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import { ContextMenu as BaseUIContextMenu } from '@base-ui/react/context-menu';
import classNames from 'classnames';
import React, { type CSSProperties, type ElementType, type ReactNode, type Ref } from 'react';

type ContextMenuOverviewPopupBaseUIProps = Omit<
  BaseUIContextMenu.Popup.Props,
  'render' | 'color' | 'className' | 'style' | 'children' | 'ref'
>;

export type ContextMenuOverviewPopupProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  variant?: ContextMenuVariant | `${ContextMenuVariant}`;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & ContextMenuOverviewPopupBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof ContextMenuOverviewPopupBaseUIProps
  >;

export function ContextMenuOverviewPopup<C = 'div'>({
  as,
  ref,
  variant = CONTEXT_MENU_DEFAULT_VARIANT,
  className,
  children,
  ...rest
}: ContextMenuOverviewPopupProps<C>) {
  const Component = (as ?? 'div') as ElementType;

  return (
    <BaseUIContextMenu.Popup
      {...rest}
      data-variant={variant}
      className={classNames(
        'mosuk-context-menu-content',
        styles.content,
        className,
      )}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUIContextMenu.Popup>
  );
}