import { NavigationMenu as BaseUINavigationMenu } from '@base-ui/react/navigation-menu';
import type {
  CSSProperties,
  ReactNode,
  Ref,
} from 'react';
import type { PropsOf } from '@/types/props-of';
import { NAVIGATION_MENU_OPEN_DEFAULT_IS_DISABLED } from '@/components/NavigationMenu/constants/NavigationMenu.constant';
import styles from '@/components/NavigationMenu/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

type NavigationMenuOpenBaseUIProps = Omit<
  BaseUINavigationMenu.Trigger.Props,
  'render' | 'className' | 'style' | 'children' | 'ref' | 'disabled'
>;

export type NavigationMenuOpenProps<C = 'button'> = {
  as?: C;
  ref?: Ref<any>;
  isDisabled?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & NavigationMenuOpenBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'disabled'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof NavigationMenuOpenBaseUIProps
  >;

export function NavigationMenuOpen<C = 'button'>({
  as,
  ref,
  isDisabled = NAVIGATION_MENU_OPEN_DEFAULT_IS_DISABLED,
  className,
  children,
  ...rest
}: NavigationMenuOpenProps<C>) {
  const Component = (as ?? 'button') as ElementType;
  const nativeButton = as == null || as === 'button' || typeof as !== 'string';

  return (
    <BaseUINavigationMenu.Trigger
      {...rest}
      disabled={isDisabled}
      nativeButton={nativeButton}
      className={classNames(
        'mosuk-navigation-menu-open',
        styles.open,
        className,
      )}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUINavigationMenu.Trigger>
  );
}
