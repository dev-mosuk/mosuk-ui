import type { NavigationMenuVariant } from '@/components/NavigationMenu/enums/NavigationMenu.enums';
import { NavigationMenu as BaseUINavigationMenu } from '@base-ui/react/navigation-menu';
import type {
  CSSProperties,
  ReactNode,
  Ref,
} from 'react';
import type { PropsOf } from '@/types/props-of';
import { NAVIGATION_MENU_DEFAULT_VARIANT } from '@/components/NavigationMenu/constants/NavigationMenu.constant';
import styles from '@/components/NavigationMenu/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

type NavigationMenuOverviewPopupBaseUIProps = Omit<
  BaseUINavigationMenu.Popup.Props,
  'render' | 'color' | 'className' | 'style' | 'children' | 'ref'
>;

export type NavigationMenuOverviewPopupProps<C = 'nav'> = {
  as?: C;
  ref?: Ref<any>;
  variant?: NavigationMenuVariant | `${NavigationMenuVariant}`;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & NavigationMenuOverviewPopupBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof NavigationMenuOverviewPopupBaseUIProps
  >;

export function NavigationMenuOverviewPopup<C = 'nav'>({
  as,
  ref,
  variant = NAVIGATION_MENU_DEFAULT_VARIANT,
  className,
  children,
  ...rest
}: NavigationMenuOverviewPopupProps<C>) {
  const Component = (as ?? 'nav') as ElementType;

  return (
    <BaseUINavigationMenu.Popup
      {...rest}
      data-variant={variant}
      className={classNames(
        'mosuk-navigation-menu-popup',
        styles.popup,
        className,
      )}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUINavigationMenu.Popup>
  );
}
