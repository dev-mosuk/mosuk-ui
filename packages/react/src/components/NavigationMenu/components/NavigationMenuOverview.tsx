import { NavigationMenu as BaseUINavigationMenu } from '@base-ui/react/navigation-menu';
import type {
  CSSProperties,
  ReactNode,
  Ref,
} from 'react';
import type { PropsOf } from '@/types/props-of';
import {
  NAVIGATION_MENU_OVERVIEW_DEFAULT_ALIGN,
  NAVIGATION_MENU_OVERVIEW_DEFAULT_SIDE_OFFSET,
} from '@/components/NavigationMenu/constants/NavigationMenu.constant';
import { useNavigationMenu } from '@/components/NavigationMenu/hooks/useNavigationMenu.hook';
import styles from '@/components/NavigationMenu/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

type NavigationMenuOverviewBaseUIProps = Omit<
  BaseUINavigationMenu.Positioner.Props,
  'render' | 'className' | 'style' | 'children' | 'ref'
>;

export type NavigationMenuOverviewProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & NavigationMenuOverviewBaseUIProps &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'color'
    | 'className'
    | 'style'
    | 'children'
    | keyof NavigationMenuOverviewBaseUIProps
  >;

export function NavigationMenuOverview<C = 'div'>({
  as,
  ref,
  className,
  children,
  align,
  sideOffset,
  ...rest
}: NavigationMenuOverviewProps<C>) {
  const { keepMounted, container } = useNavigationMenu();
  const Component = (as ?? 'div') as ElementType;

  return (
    <BaseUINavigationMenu.Portal
      keepMounted={keepMounted}
      container={container}
      className={classNames(
        'mosuk-navigation-menu',
        'group/navigation-menu',
        styles.portal,
      )}
    >
      <BaseUINavigationMenu.Positioner
        {...rest}
        align={align ?? NAVIGATION_MENU_OVERVIEW_DEFAULT_ALIGN}
        sideOffset={sideOffset ?? NAVIGATION_MENU_OVERVIEW_DEFAULT_SIDE_OFFSET}
        className={classNames(
          'mosuk-navigation-menu-overview',
          styles.overview,
          className,
        )}
        render={<Component ref={ref} />}
      >
        {children}
      </BaseUINavigationMenu.Positioner>
    </BaseUINavigationMenu.Portal>
  );
}
