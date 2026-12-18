import {
  BUTTON_ACTIONS_DEFAULT_ALIGN,
  BUTTON_ACTIONS_DEFAULT_AS,
  BUTTON_ACTIONS_DEFAULT_IS_DISABLED,
  BUTTON_ACTIONS_DEFAULT_ORIENTATION,
} from '@/components/ButtonActions/constants/ButtonActions.constant';
import type {
  ButtonActionsAlign,
  ButtonActionsOrientation,
} from '@/components/ButtonActions/enums/ButtonActions.enums';
import styles from '@/components/ButtonActions/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, {
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type Ref,
} from 'react';

export type ButtonActionsProps<C = 'nav'> = {
  as?: C;
  ref?: Ref<any>;
  orientation?: ButtonActionsOrientation | `${ButtonActionsOrientation}`;
  align?: ButtonActionsAlign | `${ButtonActionsAlign}`;
  isDisabled?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & Omit<
  PropsOf<C>,
  'as' | 'ref' | 'className' | 'style' | 'children' | 'align'
>;

export function ButtonActions<C = 'nav'>({
  as,
  orientation = BUTTON_ACTIONS_DEFAULT_ORIENTATION,
  align = BUTTON_ACTIONS_DEFAULT_ALIGN,
  isDisabled = BUTTON_ACTIONS_DEFAULT_IS_DISABLED,
  ...rest
}: ButtonActionsProps<C>) {
  const Component = (as ?? BUTTON_ACTIONS_DEFAULT_AS) as ElementType;

  return (
    <Component
      {...rest}
      data-orientation={orientation}
      data-align={align}
      data-disabled={isDisabled || undefined}
      aria-disabled={isDisabled || undefined}
      className={classNames(
        'mosuk-button-actions',
        'group/button-actions',
        styles.buttonActions,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}